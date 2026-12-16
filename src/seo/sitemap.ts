import type { StaticRoute } from '@/router/routes'
import { canonicalUrl, pageAlternates } from '@/seo/page-meta'

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeAttr(value: string): string {
  return escapeXml(value).replace(/"/g, '&quot;')
}

// Every page is listed in both languages, and each <url> names the whole pair (including
// itself), as Google's localized-versions format requires.
export function buildSitemap(routes: StaticRoute[]): string {
  const urls = routes
    .map(({ path, name }) => {
      const links = pageAlternates(name)
        .map(
          ({ hreflang, href }) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeAttr(hreflang)}" href="${escapeAttr(href)}"/>`,
        )
        .join('\n')
      return `  <url>\n    <loc>${escapeXml(canonicalUrl(path))}</loc>\n${links}\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}
