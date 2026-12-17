import { describe, expect, it } from 'vitest'
import pl from '@/content/pl.json'
import en from '@/content/en.json'
import { staticPaths, staticRoutes } from '@/router/routes'
import { pageMeta } from '@/seo/page-meta'
import { buildSitemap } from '@/seo/sitemap'
import type { SiteContent } from '@/types/content'

const dictionaries: Record<'pl' | 'en', SiteContent> = {
  pl: pl as unknown as SiteContent,
  en: en as unknown as SiteContent,
}
const xml = buildSitemap(staticRoutes)
const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1])

describe('buildSitemap', () => {
  it('has one <loc> per static path', () => {
    expect(locs).toHaveLength(staticPaths.length)
  })

  it('uses the canonical URL from pageMeta for every path', () => {
    const expected = staticRoutes.map(({ path, name, locale }) =>
      pageMeta(name, dictionaries[locale], path).canonical,
    )
    expect(new Set(locs)).toEqual(new Set(expected))
  })

  it('lists the Polish and the English address of every page', () => {
    expect(locs).toContain('https://kostecki.dev/projects')
    expect(locs).toContain('https://kostecki.dev/en/projects')
    expect(locs).toContain('https://kostecki.dev/en/')
  })

  it('declares the xhtml namespace', () => {
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"')
  })

  it('gives every <url> an xhtml:link for both languages, the same pair on both versions', () => {
    const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) ?? []
    expect(blocks).toHaveLength(staticRoutes.length)
    for (const block of blocks) {
      expect(block).toContain(
        '<xhtml:link rel="alternate" hreflang="pl" href="https://kostecki.dev/',
      )
      expect(block).toContain(
        '<xhtml:link rel="alternate" hreflang="en" href="https://kostecki.dev/en/',
      )
    }
    const projectsPl = blocks.find((block) => block.includes('<loc>https://kostecki.dev/projects</loc>'))!
    const projectsEn = blocks.find((block) => block.includes('<loc>https://kostecki.dev/en/projects</loc>'))!
    const links = (block: string) => block.match(/<xhtml:link[^>]*>/g)
    expect(links(projectsPl)).toEqual(links(projectsEn))
  })

  it('escapes XML special characters in <loc>', () => {
    const xmlWithAmp = buildSitemap([{ path: '/a&b', name: 'projects', locale: 'pl' }])
    expect(xmlWithAmp).toContain('<loc>https://kostecki.dev/a&amp;b</loc>')
  })

  it.each(['lastmod', 'changefreq', 'priority'])('has no %s', (field) => {
    expect(xml).not.toContain(field)
  })
})
