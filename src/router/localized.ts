import pl from '@/content/pl.json'
import { useLocale, type Locale } from '@/composables/useLocale'

export type RouteName = 'home' | 'projects' | 'skills' | 'workflow' | 'contact' | 'cv' | 'not-found'
export type PageName = Exclude<RouteName, 'not-found'>

export const locales: Locale[] = ['pl', 'en']
export const EN_PREFIX = '/en'

// `cv.href` in the content files is the single switch for the CV page: empty hides
// the CV links and, here, the /cv page (so no route, prerender, sitemap or llms.txt entry).
const cvPublished = pl.cv.href.length > 0

// The single list of pages. Every page exists twice: at `path` (pl) and at `/en` + path (en).
export const pages: { name: PageName; path: string }[] = [
  { name: 'home', path: '/' },
  { name: 'projects', path: '/projects' },
  { name: 'skills', path: '/skills' },
  { name: 'workflow', path: '/workflow' },
  { name: 'contact', path: '/contact' },
  ...(cvPublished ? [{ name: 'cv', path: '/cv' } as const] : []),
]

function pathIn(path: string, locale: Locale): string {
  if (locale === 'pl') return path
  return path === '/' ? `${EN_PREFIX}/` : `${EN_PREFIX}${path}`
}

/** Path of a page in the given language. Unknown addresses (not-found) lead to that language's home. */
export function localizedPath(name: RouteName, locale: Locale): string {
  if (name === 'not-found') return pathIn('/', locale)
  const page = pages.find((candidate) => candidate.name === name)
  if (!page) throw new Error(`localizedPath: no page named "${name}"`)
  return pathIn(page.path, locale)
}

/**
 * Turns an internal Polish-form href from the content (`/contact`, `/#wspolpraca`) into the
 * address in the given language, keeping the hash and query. Anything that is not an internal
 * path (`mailto:`, `https://…`) is returned as is. An internal path that is no page throws:
 * it would link to a page that does not exist.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const rest = /[?#]/.exec(href)
  const base = rest ? href.slice(0, rest.index) : href
  const suffix = rest ? href.slice(rest.index) : ''
  const page = pages.find((candidate) => candidate.path === base)
  if (!page) throw new Error(`localizeHref: "${href}" is not a page of this site`)
  return `${pathIn(page.path, locale)}${suffix}`
}

/** Link helpers bound to the language of the page being rendered. */
export function useLocalePaths() {
  const { locale } = useLocale()
  return {
    path: (name: RouteName) => localizedPath(name, locale.value),
    href: (href: string) => localizeHref(href, locale.value),
  }
}
