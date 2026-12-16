import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import { scaleLiterals } from '@/content/content-rules'
import type { SiteContent } from '@/types/content'

const dictionaries: Record<string, SiteContent> = {
  pl: pl as unknown as SiteContent,
  en: en as unknown as SiteContent,
}

// Services that compete with the current employer are never offered as freelance work.
const EMPLOYER_NICHE = /WHMCS|cPanel|Plesk|DirectAdmin|PowerDNS|hosting/i

// Requirement changed (after-audit, phase 5): the section is one sentence plus a link to
// /contact, not two services. The rule about the employer's niche stays.
describe.each(Object.keys(dictionaries))('collaboration (%s)', (locale) => {
  const collaboration = dictionaries[locale]!.collaboration

  it('is one sentence', () => {
    expect(collaboration.sentence.trim()).not.toBe('')
    expect(collaboration.sentence.trim().split(/(?<=[.!?])\s+/)).toHaveLength(1)
  })

  it('no longer carries a subtitle or a list of services', () => {
    expect(collaboration).not.toHaveProperty('subtitle')
    expect(collaboration).not.toHaveProperty('services')
  })

  it('does not offer WHMCS or hosting integration work', () => {
    const copy = JSON.stringify(collaboration)
    expect(copy).not.toMatch(EMPLOYER_NICHE)
  })

  it('does not say "after hours" or promise a production claim', () => {
    expect(collaboration.sentence).not.toMatch(/po godzinach|after hours/i)
    expect(collaboration.sentence).not.toMatch(/działa na produkcji|run in production/i)
  })

  it('has no scale literals', () => {
    expect(scaleLiterals(collaboration.sentence)).toEqual([])
  })

  it('links to the contact page', () => {
    expect(collaboration.cta.href).toBe('/contact')
  })
})
