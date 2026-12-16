import { describe, expect, it } from 'vitest'
import { dictionaries } from '@/composables/useContent'
import type { Locale } from '@/composables/useLocale'

// Facts a recruiter looks for in the first minute: where, when and what the products are.
// Role wording is pinned in positioning.spec.ts; here the role only has to stay first.
const POLISH_NAMED_PRODUCTS = ['Domowy Skarbnik', 'Nawigator dnia', 'Rozgadana Jana']

describe.each(['pl', 'en'] as Locale[])('recruiter facts (%s)', (locale) => {
  const content = dictionaries[locale]

  it('keeps the role first in "At a glance" and adds a location row', () => {
    const items = content.summary.items
    expect(items[0]!.value).toMatch(/^Backend Developer \(PHP \/ Laravel\)/)
    const expected =
      locale === 'pl'
        ? { label: 'Lokalizacja', value: 'Lublin, Polska · zdalnie / hybrydowo' }
        : { label: 'Location', value: 'Lublin, Poland · remote / hybrid' }
    expect(items).toContainEqual(expect.objectContaining(expected))
  })

  it('shows the PanelAlpha period as a range from the start date to the present', () => {
    const present = locale === 'pl' ? 'obecnie' : 'present'
    expect(content.projects.featured.context.period).toBe(`11.2022 – ${present}`)
  })

  it('gives the ModulesGarden group its employment period', () => {
    expect(content.projects.commercialGroup.context.period).toBe('07–11.2022')
  })
})

describe('product name glosses', () => {
  it('gives every Polish-named product a non-empty English gloss', () => {
    for (const title of POLISH_NAMED_PRODUCTS) {
      const product = dictionaries.en.projects.personal.items.find((item) => item.title === title)
      expect(product, title).toBeDefined()
      expect(product!.nameGloss?.trim(), title).toBeTruthy()
    }
  })

  it('leaves the Polish glosses empty, since the names are already Polish', () => {
    for (const item of dictionaries.pl.projects.personal.items) {
      expect(item.nameGloss ?? '', item.title).toBe('')
    }
  })
})
