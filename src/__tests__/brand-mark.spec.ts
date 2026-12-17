import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import * as mark from '@/brand/mark'
import { faviconSvg, type BrandMark } from '../../scripts/lib/brand-mark.mjs'

// Phase 6 of after-audit: one source of geometry for the SK mark. The header, the favicon and the
// OG image must not drift apart, and none of them may still carry the old "</>" mark.

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(`../../${relative}`, import.meta.url)), 'utf8')

const markJson = JSON.parse(read('src/brand/mark.json')) as BrandMark

describe('SK brand mark', () => {
  it('has one source: mark.json, read by mark.ts, the favicon script and the OG script', () => {
    expect(markJson.d.length).toBeGreaterThan(20)
    expect(mark.d).toBe(markJson.d)
    expect(mark.tile).toEqual(markJson.tile)
    expect(mark.tileBorder).toEqual(markJson.tileBorder)
    expect(mark.accent).toEqual(markJson.accent)
    const og = read('scripts/generate-og-image.mjs')
    expect(og).toContain('readBrandMark')
    // The generator takes the geometry from the shared reader, never a copy.
    expect(og).not.toContain(markJson.d)
    expect(read('scripts/lib/brand-mark.mjs')).toContain('mark.json')
  })

  it('keeps public/favicon.svg equal to what the generator writes from mark.json', () => {
    // The whole file, not only the path: tile, border and the red accent must not drift either.
    expect(read('public/favicon.svg')).toBe(faviconSvg(markJson))
  })

  it('writes the OG role line from the hero label of the Polish dictionary', () => {
    const og = read('scripts/generate-og-image.mjs')
    expect(og).toContain('pl.hero.label')
    expect(og).not.toContain('PHP · Laravel')
  })

  it('has no "</>" mark in the header, favicon or OG generator', () => {
    for (const file of [
      'src/components/layout/SiteHeader.vue',
      'public/favicon.svg',
      'scripts/generate-og-image.mjs',
    ]) {
      const source = read(file)
      expect(source, file).not.toContain('</>')
      expect(source, file).not.toContain('&lt;/&gt;')
      expect(source, file).not.toContain('M11 9 L5 16 L11 23')
    }
  })

  it('is rendered by BrandMark.vue as a decorative inline svg', () => {
    const component = read('src/components/ui/BrandMark.vue')
    expect(component).toContain('aria-hidden="true"')
    expect(component).toContain('@/brand/mark')
    expect(read('src/components/layout/SiteHeader.vue')).toContain('BrandMark')
    expect(read('src/components/layout/SiteFooter.vue')).toContain('BrandMark')
  })
})
