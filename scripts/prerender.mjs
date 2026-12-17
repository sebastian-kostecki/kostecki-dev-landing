import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const NOT_FOUND_PATH = '/__not-found__'
const APP_PLACEHOLDER = '<div id="app"></div>'

function targetFile(routePath) {
  return routePath === '/'
    ? path.join(distDir, 'index.html')
    : path.join(distDir, ...routePath.split('/').filter(Boolean), 'index.html')
}

async function run() {
  const {
    render,
    escapeText,
    injectPage,
    staticRoutes,
    pageAlternates,
    dictionaries,
    buildSitemap,
    buildJsonLd,
    buildLlmsTxt,
  } = await import(
    pathToFileURL(ssrEntry).href
  )

  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
  const placeholderCount = template.split(APP_PLACEHOLDER).length - 1
  if (placeholderCount !== 1) {
    throw new Error(
      `dist/index.html must contain the ${APP_PLACEHOLDER} placeholder exactly once, found ${placeholderCount} (already prerendered? run the client build first)`,
    )
  }

  async function renderRoute(routePath) {
    try {
      return await render(routePath)
    } catch (error) {
      throw new Error(`render ${routePath} failed`, { cause: error })
    }
  }

  const pl = dictionaries.pl
  const written = []

  for (const { path: routePath, name, locale } of staticRoutes) {
    const dictionary = dictionaries[locale]
    const { html, meta } = await renderRoute(routePath)
    const alternates = pageAlternates(name)
    const file = targetFile(routePath)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(
      file,
      injectPage(template, {
        appHtml: html,
        meta,
        jsonLd: buildJsonLd(dictionary),
        alternates,
      }),
    )
    written.push({
      file,
      expectedTitle: dictionary.routes[name].title,
      expectedLang: locale,
      routePath,
      expectJsonLd: true,
      expectedCanonical: meta.canonical,
      expectedAlternates: alternates,
      expectedOgLocale: meta.ogLocale,
      expectNoindex: false,
    })
  }

  const notFound = await renderRoute(NOT_FOUND_PATH)
  const notFoundFile = path.join(distDir, '404.html')
  await writeFile(
    notFoundFile,
    injectPage(template, { appHtml: notFound.html, meta: notFound.meta, noindex: true }),
  )
  written.push({
    file: notFoundFile,
    expectedTitle: pl.routes.notFound.title,
    routePath: '404',
    expectedLang: 'pl',
    expectJsonLd: false,
    expectedCanonical: null,
    expectedAlternates: [],
    expectedOgLocale: notFound.meta.ogLocale,
    expectNoindex: true,
  })

  const sitemapFile = path.join(distDir, 'sitemap.xml')
  const llmsFile = path.join(distDir, 'llms.txt')
  await writeFile(sitemapFile, buildSitemap(staticRoutes))
  await writeFile(llmsFile, buildLlmsTxt(dictionaries.en, staticRoutes))

  for (const {
    file,
    expectedTitle,
    expectedLang,
    routePath,
    expectJsonLd,
    expectedCanonical,
    expectedAlternates,
    expectedOgLocale,
    expectNoindex,
  } of written) {
    const content = await readFile(file, 'utf8')
    if (!content.includes(`<title>${escapeText(expectedTitle)}</title>`)) {
      throw new Error(`${routePath}: ${path.relative(root, file)} lacks <title>${expectedTitle}</title>`)
    }
    if (!content.includes(`<html lang="${expectedLang}">`)) {
      throw new Error(`${routePath}: ${path.relative(root, file)} lacks <html lang="${expectedLang}">`)
    }
    if (content.includes(APP_PLACEHOLDER) || !/<div id="app">\s*\S/.test(content)) {
      throw new Error(`${routePath}: ${path.relative(root, file)} has an empty #app`)
    }
    const hasJsonLd = content.includes('<script type="application/ld+json">')
    if (hasJsonLd !== expectJsonLd) {
      throw new Error(
        `${routePath}: ${path.relative(root, file)} ${expectJsonLd ? 'lacks' : 'must not contain'} an application/ld+json block`,
      )
    }
    // The SEO contract of the page, as a crawler reads it from the raw HTML.
    const rel = path.relative(root, file)
    const canonicalTags = content.match(/<link rel="canonical" href="[^"]*">/g) ?? []
    const wantedCanonical =
      expectedCanonical === null ? [] : [`<link rel="canonical" href="${expectedCanonical}">`]
    if (JSON.stringify(canonicalTags) !== JSON.stringify(wantedCanonical)) {
      throw new Error(
        `${routePath}: ${rel} has canonical ${JSON.stringify(canonicalTags)}, expected ${JSON.stringify(wantedCanonical)}`,
      )
    }
    const alternateTags = content.match(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g) ?? []
    const wantedAlternates = expectedAlternates.map(
      ({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${href}">`,
    )
    if (JSON.stringify(alternateTags) !== JSON.stringify(wantedAlternates)) {
      throw new Error(
        `${routePath}: ${rel} has hreflang ${JSON.stringify(alternateTags)}, expected ${JSON.stringify(wantedAlternates)}`,
      )
    }
    if (!content.includes(`<meta property="og:locale" content="${expectedOgLocale}">`)) {
      throw new Error(`${routePath}: ${rel} lacks og:locale ${expectedOgLocale}`)
    }
    if (content.includes('<meta name="robots" content="noindex">') !== expectNoindex) {
      throw new Error(`${routePath}: ${rel} ${expectNoindex ? 'lacks' : 'must not contain'} noindex`)
    }
  }

  for (const file of [sitemapFile, llmsFile]) {
    if ((await readFile(file, 'utf8')).trim() === '') {
      throw new Error(`${path.relative(root, file)} is empty`)
    }
  }

  console.log('[prerender] wrote:')
  for (const { file } of written) console.log(`  ${path.relative(root, file)}`)
  for (const file of [sitemapFile, llmsFile]) console.log(`  ${path.relative(root, file)}`)
}

try {
  await run()
} catch (error) {
  console.error(`[prerender] failed: ${error instanceof Error ? error.message : String(error)}`)
  if (error instanceof Error && error.stack) console.error(error.stack)
  if (error instanceof Error && error.cause) console.error('Caused by:', error.cause)
  process.exit(1)
}
