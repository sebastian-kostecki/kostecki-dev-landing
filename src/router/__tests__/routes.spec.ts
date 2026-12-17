import { describe, expect, it } from 'vitest'
import { routes, staticPaths, staticRoutes } from '@/router/routes'
import { localizeHref, localizedPath, pages } from '@/router/localized'
import { dictionaries } from '@/composables/useContent'

// `cv.href` is the single switch for the CV page: empty hides every CV link
// and the /cv route itself (no prerender, sitemap or llms.txt entry).
describe('CV page switch', () => {
  const published = dictionaries.pl.cv.href.length > 0

  it('keeps both locales on the same switch position', () => {
    expect(dictionaries.en.cv.href.length > 0).toBe(published)
  })

  it('registers and prerenders /cv only when cv.href is set', () => {
    const hasRoute = routes.some((route) => 'path' in route && route.path === '/cv')
    expect(hasRoute).toBe(published)
    expect(staticPaths.includes('/cv')).toBe(published)
  })

  it('keeps the CV hidden for now', () => {
    expect(published).toBe(false)
  })
})

describe('workflow page', () => {
  it('registers /workflow as a named route', () => {
    expect(routes.some((route) => 'path' in route && route.path === '/workflow')).toBe(true)
    expect(routes.some((route) => route.name === 'workflow')).toBe(true)
  })

  it('prerenders /workflow through staticRoutes', () => {
    expect(staticRoutes).toContainEqual({ path: '/workflow', name: 'workflow', locale: 'pl' })
    expect(staticRoutes).toContainEqual({ path: '/en/workflow', name: 'workflow', locale: 'en' })
    expect(staticPaths).toContain('/workflow')
  })
})

describe('PL and EN pages', () => {
  it('lists every page twice: the current path in Polish and /en + path in English', () => {
    for (const { name, path } of pages) {
      const en = path === '/' ? '/en/' : `/en${path}`
      expect(staticRoutes).toContainEqual({ path, name, locale: 'pl' })
      expect(staticRoutes).toContainEqual({ path: en, name, locale: 'en' })
    }
    expect(staticRoutes).toHaveLength(pages.length * 2)
  })

  it('registers a route per locale with meta.locale and meta.page', () => {
    const en = routes.find((route) => 'path' in route && route.path === '/en/projects')
    expect(en?.meta).toEqual({ locale: 'en', page: 'projects' })
    const pl = routes.find((route) => 'path' in route && route.path === '/projects')
    expect(pl?.meta).toEqual({ locale: 'pl', page: 'projects' })
  })

  it('keeps one Polish catch-all for unknown paths, including under /en/', () => {
    const catchAll = routes.filter((route) => route.name === 'not-found')
    expect(catchAll).toHaveLength(1)
    expect(catchAll[0]?.meta?.locale).toBe('pl')
  })
})

describe('localizedPath', () => {
  it.each([
    ['home', 'pl', '/'],
    ['home', 'en', '/en/'],
    ['projects', 'pl', '/projects'],
    ['projects', 'en', '/en/projects'],
    ['workflow', 'en', '/en/workflow'],
    ['contact', 'en', '/en/contact'],
    ['not-found', 'pl', '/'],
    ['not-found', 'en', '/en/'],
  ] as const)('%s in %s is %s', (name, locale, expected) => {
    expect(localizedPath(name, locale)).toBe(expected)
  })
})

describe('localizeHref', () => {
  it.each([
    ['/contact', 'en', '/en/contact'],
    ['/contact', 'pl', '/contact'],
    ['/', 'en', '/en/'],
    ['/#wspolpraca', 'en', '/en/#wspolpraca'],
    ['/#wspolpraca', 'pl', '/#wspolpraca'],
    ['mailto:kontakt@kostecki.dev', 'en', 'mailto:kontakt@kostecki.dev'],
    ['https://github.com/x', 'en', 'https://github.com/x'],
  ] as const)('%s in %s becomes %s', (href, locale, expected) => {
    expect(localizeHref(href, locale)).toBe(expected)
  })

  it('throws for an internal path that is no page, instead of linking nowhere', () => {
    expect(() => localizeHref('/nie-ma', 'en')).toThrow(/nie-ma/)
  })
})
