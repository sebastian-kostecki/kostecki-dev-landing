import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// Phase 6 of after-audit: one source of geometry for the SK mark. The header, the favicon and the
// OG image must not drift apart, and none of them may still carry the old "</>" mark.

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(`../../${relative}`, import.meta.url)), 'utf8')

const PATH_DATA = /\bd="([^"]+)"/

function markPath(): string {
  // Written as a string so the test fails with a clear message while mark.ts does not exist yet.
  const file = 'src/brand/mark.ts'
  expect(existsSync(fileURLToPath(new URL(`../../${file}`, import.meta.url))), `${file} exists`).toBe(
    true,
  )
  const match = /export const d =\s*'([^']+)'/.exec(read(file))
  expect(match, 'mark.ts exports d as a string literal').not.toBeNull()
  return match![1]!
}

describe('SK brand mark', () => {
  it('uses the same path data in mark.ts, favicon.svg and the OG generator', () => {
    const d = markPath()
    expect(d.length).toBeGreaterThan(20)
    expect(PATH_DATA.exec(read('public/favicon.svg'))?.[1]).toBe(d)
    const og = read('scripts/generate-og-image.mjs')
    expect(og).toContain('readBrandMark')
    // The generator takes the geometry from mark.ts through the shared reader, never a copy.
    expect(og).not.toContain(d)
    const reader = read('scripts/lib/brand-mark.mjs')
    expect(reader).toContain('src/brand/mark.ts')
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
