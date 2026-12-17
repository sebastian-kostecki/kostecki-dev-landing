import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import type { SiteContent } from '@/types/content'

// Phase 9 of after-audit: copy removed or rewritten by the UI smells audit
// (context/audit-ui-smells-2026-12-15.md) stays that way, in both languages.

const dictionaries: Record<string, SiteContent> = {
  pl: pl as unknown as SiteContent,
  en: en as unknown as SiteContent,
}

function hasPath(root: unknown, path: string): boolean {
  let node: unknown = root
  for (const key of path.split('.')) {
    if (!node || typeof node !== 'object' || !(key in node)) return false
    node = (node as Record<string, unknown>)[key]
  }
  return true
}

/** Dotted paths of every property called `key`, at any depth (array positions are skipped). */
function pathsOfKey(value: unknown, key: string, prefix = ''): string[] {
  if (Array.isArray(value)) return value.flatMap((item) => pathsOfKey(item, key, `${prefix}[]`))
  if (!value || typeof value !== 'object') return []
  return Object.entries(value).flatMap(([name, item]) => {
    const path = prefix ? `${prefix}.${name}` : name
    return [...(name === key ? [path] : []), ...pathsOfKey(item, key, path)]
  })
}

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/)
}

function allStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(allStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(allStrings)
  return []
}

const REMOVED_KEYS = [
  'ui.provesLabel',
  'ui.footerStack',
  'ui.featuredProjectLabel',
  'aiWorkflow.closing',
  'aiWorkflow.example.eyebrow',
  'projects.featured.eyebrow',
  'projects.commercialGroup.eyebrow',
  'projects.commercialGroup.compactLabel',
  'cv.intro',
  'cv.printHint',
]

// "X, not Y" in the AI section and the thought "I answer for what reaches production".
const NOT_FORMULA = { pl: ', nie ', en: ', not ' } as const
const OWNERSHIP = { pl: /co trafia na produkcję/i, en: /what reaches production/i } as const

describe.each(Object.keys(dictionaries))('removed ornaments (%s)', (locale) => {
  const content = dictionaries[locale]!

  it.each(REMOVED_KEYS)('has no key %s', (path) => {
    expect(hasPath(content, path)).toBe(false)
  })

  it('has no nav[].index and no skills.core[].level', () => {
    for (const link of content.nav) expect(link).not.toHaveProperty('index')
    for (const skill of content.skills.core) expect(skill).not.toHaveProperty('level')
  })

  it('keeps a section `index` only in contact', () => {
    expect(pathsOfKey(content, 'index')).toEqual(['contact.index'])
  })
})

describe.each(Object.keys(dictionaries))('copy without leaks and repeats (%s)', (locale) => {
  const content = dictionaries[locale]!
  const key = locale as 'pl' | 'en'

  it('hero.subtitle does not announce proof', () => {
    expect(content.hero.subtitle ?? '').not.toMatch(locale === 'pl' ? /dowod/i : /proof/i)
  })

  it('uses "X, not Y" at most once in the whole AI section', () => {
    const hits = allStrings(content.aiWorkflow).flatMap((text) =>
      sentences(text).filter((sentence) => sentence.includes(NOT_FORMULA[key])),
    )
    expect(hits.length, hits.join(' | ')).toBeLessThanOrEqual(1)
  })

  it('says "I answer for what reaches production" exactly once, in aiWorkflow.subtitle', () => {
    const hits = allStrings(content).filter((text) => OWNERSHIP[key].test(text))
    expect(hits).toEqual([content.aiWorkflow.subtitle])
  })

  it('has no description on skill categories that repeat their tags', () => {
    const repeating = content.skills.categories.filter((category) =>
      category.tags.some((tag) => ['cPanel', 'WordPress', 'WHMCS', 'Pest'].includes(tag)),
    )
    expect(repeating.length).toBeGreaterThan(0)
    for (const category of repeating) {
      expect(category, category.name).not.toHaveProperty('description')
    }
  })

  it('keeps every skill category rendering without a description', () => {
    for (const category of content.skills.categories) {
      expect(category.tags.length, category.name).toBeGreaterThan(0)
    }
  })

  it('does not refer to other cards in the product lines', () => {
    const products = content.projects.personal.items.filter((project) => project.featured)
    for (const product of products) {
      expect(product.proves ?? '').not.toMatch(/ten sam|the same/i)
    }
  })
})

describe('contact tone', () => {
  it('does not address the reader as a man in Polish', () => {
    expect(dictionaries.pl!.contact.subtitle).not.toMatch(/^Zainteresowany/)
    expect(dictionaries.pl!.routes.contact.description).not.toMatch(/^Zainteresowany/)
  })
})
