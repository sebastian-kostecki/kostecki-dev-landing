import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { UMAMI_SCRIPT_SRC, umamiScriptTag } from './scripts/lib/umami.mjs'

// Adds the Umami tracker to the built index.html (and so to every prerendered page) when
// UMAMI_WEBSITE_ID is set. Never in dev: /u/script.js exists only behind Traefik in production.
function umami(): Plugin {
  return {
    name: 'kostecki:umami',
    apply: 'build',
    transformIndexHtml() {
      const tag = umamiScriptTag(process.env.UMAMI_WEBSITE_ID)
      if (!tag) {
        console.warn('umami: UMAMI_WEBSITE_ID is not set, this build has no analytics tracker')
        return []
      }
      return [tag]
    },
  }
}

// `vite preview` (and so the E2E run in CI, where UMAMI_WEBSITE_ID is set) serves the built
// page with the tracker tag, but /u/script.js lives behind Traefik only. Without this stand-in
// the browser logs a 404 that production never shows. An empty script is enough: the tracker
// only reports on kostecki.dev (data-domains), never on the preview host.
function umamiPreviewRoute(): Plugin {
  return {
    name: 'kostecki:umami-preview-route',
    configurePreviewServer(server) {
      server.middlewares.use(UMAMI_SCRIPT_SRC, (_request, response) => {
        response.setHeader('Content-Type', 'application/javascript')
        response.end('')
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    vue(),
    umami(),
    umamiPreviewRoute(),
    ...(command === 'serve' ? [vueDevTools()] : []),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
