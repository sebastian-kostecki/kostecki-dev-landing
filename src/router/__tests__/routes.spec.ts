import { describe, expect, it } from 'vitest'
import { routes, staticPaths, staticRoutes } from '@/router/routes'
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
    expect(staticRoutes).toContainEqual({ path: '/workflow', name: 'workflow' })
    expect(staticPaths).toContain('/workflow')
  })
})
