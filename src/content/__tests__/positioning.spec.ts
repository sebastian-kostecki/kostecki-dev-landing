import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import { pageMeta } from '@/seo/page-meta'
import type { SiteContent } from '@/types/content'

const dictionaries: Record<string, SiteContent> = {
  pl: pl as unknown as SiteContent,
  en: en as unknown as SiteContent,
}

// The niche the site leads with: hosting control panels, WHMCS billing and PowerDNS on Laravel.
const NICHE_TERMS = ['cPanel', 'Plesk', 'DirectAdmin', 'WHMCS', 'PowerDNS', 'Laravel']

describe.each(Object.keys(dictionaries))('positioning (%s)', (locale) => {
  const content = dictionaries[locale]!

  it('puts the niche into home title, description and Open Graph copy', () => {
    const meta = pageMeta('home', content, '/')
    for (const term of ['WHMCS', 'PowerDNS', 'Laravel']) {
      expect(meta.title).toContain(term)
    }
    for (const term of NICHE_TERMS) {
      expect(meta.description).toContain(term)
      expect(content.meta.description).toContain(term)
    }
  })

  // 2026-11-30: Sebastian presents himself as a PHP backend developer; frontend is a supporting
  // skill. The PanelAlpha job title in the experience card stays as it is on LinkedIn.
  it('presents the role as a PHP backend developer', () => {
    expect(content.hero.label).toMatch(/^Backend Developer \/ PHP/)
    const role = content.summary.items[0]!
    expect(role.value).toMatch(/^Backend Developer \(PHP/)
    for (const description of [content.meta.description, content.routes.home.description]) {
      expect(description).toMatch(/^Backend Developer \(PHP/)
    }
  })

  it('does not call the role full-stack outside the PanelAlpha job title', () => {
    const { featured, ...rest } = content.projects
    const { context, ...featuredRest } = featured
    const { role: _jobTitle, ...contextRest } = context
    const copy = JSON.stringify({
      ...content,
      projects: { ...rest, featured: { ...featuredRest, context: contextRest } },
    })
    expect(copy).not.toMatch(/full[- ]?stack/i)
    expect(copy).not.toContain('Laravel + Vue')
  })
})
