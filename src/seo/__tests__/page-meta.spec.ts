import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import { routes, staticRoutes } from '@/router/routes'
import { canonicalUrl, pageAlternates, pageMeta, SITE_URL } from '@/seo/page-meta'
import type { SiteContent } from '@/types/content'

const dictionaries: Record<string, { content: SiteContent; ogLocale: string; ogLocaleAlternate: string }> = {
  pl: { content: pl as unknown as SiteContent, ogLocale: 'pl_PL', ogLocaleAlternate: 'en_US' },
  en: { content: en as unknown as SiteContent, ogLocale: 'en_US', ogLocaleAlternate: 'pl_PL' },
}

const copyKey: Record<string, keyof SiteContent['routes']> = {
  home: 'home',
  projects: 'projects',
  skills: 'skills',
  contact: 'contact',
  workflow: 'workflow',
  cv: 'cv',
  'not-found': 'notFound',
}

describe.each(Object.keys(dictionaries))('pageMeta (%s)', (locale) => {
  const { content, ogLocale, ogLocaleAlternate } = dictionaries[locale]!

  // Both language variants of a page share `meta.page`, which names the content entry.
  it.each([...new Set(routes.map((route) => String(route.meta?.page)))])(
    'maps route %s to its content.routes entry',
    (name) => {
      const entry = content.routes[copyKey[name]!]
      const meta = pageMeta(name, content, '/')
      expect(meta.title).toBe(entry.title)
      expect(meta.description).toBe(entry.description)
    },
  )

  it('builds the canonical from the page address in its own language', () => {
    for (const { path, name, locale: pageLocale } of staticRoutes.filter(
      (route) => route.locale === locale,
    )) {
      const expected = `${SITE_URL}${path}`
      expect(pageMeta(name, content, path).canonical).toBe(expected)
      expect(pageLocale).toBe(locale)
    }
  })

  it('returns null canonical for not-found', () => {
    expect(pageMeta('not-found', content, '/nie-ma-takiej').canonical).toBeNull()
  })

  it('throws for a route name without a content.routes entry', () => {
    expect(() => pageMeta('whatever', content, '/')).toThrow(/whatever/)
  })

  it('sets ogLocale and lang', () => {
    const meta = pageMeta('home', content, '/')
    expect(meta.ogLocale).toBe(ogLocale)
    expect(meta.lang).toBe(locale)
  })

  it('sets ogLocaleAlternate opposite to ogLocale', () => {
    const meta = pageMeta('home', content, '/')
    expect(meta.ogLocaleAlternate).toBe(ogLocaleAlternate)
    expect(meta.ogLocaleAlternate).not.toBe(meta.ogLocale)
  })
})

describe('pageAlternates', () => {
  it('lists pl, en and x-default (pointing at pl) with each language own address', () => {
    expect(pageAlternates('projects')).toEqual([
      { hreflang: 'pl', href: 'https://kostecki.dev/projects' },
      { hreflang: 'en', href: 'https://kostecki.dev/en/projects' },
      { hreflang: 'x-default', href: 'https://kostecki.dev/projects' },
    ])
    expect(pageAlternates('home')).toEqual([
      { hreflang: 'pl', href: 'https://kostecki.dev/' },
      { hreflang: 'en', href: 'https://kostecki.dev/en/' },
      { hreflang: 'x-default', href: 'https://kostecki.dev/' },
    ])
  })

  it('has none for not-found', () => {
    expect(pageAlternates('not-found')).toEqual([])
  })
})

describe('canonicalUrl', () => {
  it('keeps the slash for home and strips trailing slashes elsewhere', () => {
    expect(canonicalUrl('/')).toBe('https://kostecki.dev/')
    expect(canonicalUrl('/projects')).toBe('https://kostecki.dev/projects')
    expect(canonicalUrl('/projects/')).toBe('https://kostecki.dev/projects')
    expect(canonicalUrl('/en/')).toBe('https://kostecki.dev/en/')
    expect(canonicalUrl('/en')).toBe('https://kostecki.dev/en/')
    expect(canonicalUrl('/en/projects')).toBe('https://kostecki.dev/en/projects')
  })
})
