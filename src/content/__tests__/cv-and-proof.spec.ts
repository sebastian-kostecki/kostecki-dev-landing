import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import type { SiteContent } from '@/types/content'

const dictionaries: Record<string, SiteContent> = {
  pl: pl as unknown as SiteContent,
  en: en as unknown as SiteContent,
}

describe('CV download switch (cv.pdf)', () => {
  it('is set in both languages or in neither', () => {
    // A button in one language only would point recruiters at a missing file in the other.
    expect(dictionaries.pl!.cv.pdf === '').toBe(dictionaries.en!.cv.pdf === '')
  })

  describe.each(Object.keys(dictionaries))('(%s)', (locale) => {
    const { pdf } = dictionaries[locale]!.cv

    it('is a string', () => {
      expect(typeof pdf).toBe('string')
    })

    it('when set, is a /cv/ path to a .pdf in the language of the page', () => {
      if (pdf === '') return
      expect(pdf).toBe(`/cv/sebastian-kostecki-${locale}.pdf`)
    })

    it('when set, points to an existing file in public/ (no 404 behind the button)', () => {
      if (pdf === '') return
      expect(existsSync(resolve(process.cwd(), 'public', pdf.replace(/^\//, '')))).toBe(true)
    })
  })

  it('keeps cv.href empty: the /cv print page stays hidden', () => {
    expect(dictionaries.pl!.cv.href).toBe('')
    expect(dictionaries.en!.cv.href).toBe('')
  })

  it('labels the button "CV (PDF)"', () => {
    expect(dictionaries.pl!.ui.downloadCv).toBe('CV (PDF)')
    expect(dictionaries.en!.ui.downloadCv).toBe('CV (PDF)')
  })
})

describe.each(Object.keys(dictionaries))('recommendation (%s)', (locale) => {
  const { recommendation } = dictionaries[locale]!

  it('has all four fields as strings', () => {
    expect(Object.keys(recommendation).sort()).toEqual(['author', 'quote', 'role', 'url'])
    for (const value of Object.values(recommendation)) expect(typeof value).toBe('string')
  })

  it('with a quote needs an author, a role and a URL', () => {
    if (recommendation.quote.trim() === '') return
    expect(recommendation.author.trim()).not.toBe('')
    expect(recommendation.role.trim()).not.toBe('')
    expect(recommendation.url.trim()).not.toBe('')
  })

  it('with a quote links to LinkedIn over https', () => {
    if (recommendation.quote.trim() === '') return
    expect(recommendation.url).toMatch(/^https:\/\/(www\.)?linkedin\.com\//)
  })
})

describe('recommendation across locales', () => {
  it('is published in both languages or in neither', () => {
    const published = (content: SiteContent) => content.recommendation.quote.trim() !== ''
    expect(published(dictionaries.pl!)).toBe(published(dictionaries.en!))
  })
})

describe.each(Object.keys(dictionaries))('contact brief (%s)', (locale) => {
  const { brief } = dictionaries[locale]!.contact

  it('has a title', () => {
    expect(brief.title.trim()).not.toBe('')
  })

  it('lists 3 to 5 non-empty items', () => {
    expect(brief.items.length).toBeGreaterThanOrEqual(3)
    expect(brief.items.length).toBeLessThanOrEqual(5)
    for (const item of brief.items) expect(item.trim()).not.toBe('')
  })
})
