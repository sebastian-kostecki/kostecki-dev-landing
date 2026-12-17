import { localizedPath, type RouteName } from '@/router/localized'
import type { SiteContent } from '@/types/content'

export const SITE_URL = 'https://kostecki.dev'
export const SITE_REPO_URL = 'https://github.com/sebastian-kostecki/kostecki-dev-landing'

export interface PageMeta {
  title: string
  description: string
  lang: string
  ogLocale: string
  ogLocaleAlternate: string
  canonical: string | null
}

export interface Alternate {
  hreflang: string
  href: string
}

// Single place for the canonical URL rule: the two home pages (`/` and `/en/`) keep their
// trailing slash, every other path is SITE_URL + path without a trailing slash.
export function canonicalUrl(path: string): string {
  const trimmed = path.replace(/\/+$/, '')
  if (trimmed === '' || trimmed === '/en') return `${SITE_URL}${trimmed}/`
  return `${SITE_URL}${trimmed}`
}

// The pair of a page, as hreflang links: pl, en and x-default (the Polish page, the default
// version of the site). Not-found has no pair.
export function pageAlternates(routeName: string): Alternate[] {
  if (routeName === 'not-found') return []
  const name = routeName as RouteName
  const pl = canonicalUrl(localizedPath(name, 'pl'))
  return [
    { hreflang: 'pl', href: pl },
    { hreflang: 'en', href: canonicalUrl(localizedPath(name, 'en')) },
    { hreflang: 'x-default', href: pl },
  ]
}

// One mapping from route name to its `content.routes` entry; Record<RouteName, …>
// makes the compiler demand an entry for every new route.
const routeCopyKey: Record<RouteName, keyof SiteContent['routes']> = {
  home: 'home',
  projects: 'projects',
  skills: 'skills',
  workflow: 'workflow',
  contact: 'contact',
  cv: 'cv',
  'not-found': 'notFound',
}

export function routeCopy(routeName: string, content: SiteContent) {
  if (!Object.hasOwn(routeCopyKey, routeName)) {
    throw new Error(`pageMeta: no content.routes entry for route "${routeName}"`)
  }
  return content.routes[routeCopyKey[routeName as RouteName]]
}

export function pageMeta(routeName: string, content: SiteContent, path: string): PageMeta {
  const { title, description } = routeCopy(routeName, content)
  const lang = content.meta.lang
  return {
    title,
    description,
    lang,
    ogLocale: lang === 'pl' ? 'pl_PL' : 'en_US',
    ogLocaleAlternate: lang === 'pl' ? 'en_US' : 'pl_PL',
    canonical: routeName === 'not-found' ? null : canonicalUrl(path),
  }
}
