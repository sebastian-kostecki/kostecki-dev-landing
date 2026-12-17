import { expect, test } from '@playwright/test'

// Phase 4 of after-audit: red is only for buttons, the photo and 1-2 highlights per screen.
// The tests run against the built dist/ (see playwright.config.ts).
//
// Counting rule (documented so the budget cannot be read two ways):
// - The page is cut into bands the height of the viewport, by the element's document Y.
// - An element counts once when its OWN computed `color`, `background-color` or a visible
//   `border-*-color` resolves to a red token (`primary`, `primary-glow`, `primary-strong`) with
//   alpha >= 0.2. Fainter tints (bg-primary/10 glows) are atmosphere, not a highlight, and are not counted.
// - `color` is inherited, so it counts only on an element with its own text node, or on an
//   svg icon whose parent does not already carry the same red.
// - Skipped: `.btn-primary` (and its children), anything inside the photo (`.duotone`), focus
//   and outline, ::selection and pseudo-elements, and the hero accent (`[data-hero-accent]`).
//   The accent used to be a gradient and was never measured; since phase 9 it is flat
//   `text-primary`. Phase 4 keeps it red by decision, so it is exempt explicitly instead of
//   taking one of the two slots that the active nav underline and language button already use.
// - Colors are resolved through a canvas, so rgb / oklch / color-mix forms compare equal.

const MAX_PER_BAND = 2
const TOKENS = ['--color-primary', '--color-primary-glow', '--color-primary-strong']

for (const path of ['/', '/projects', '/skills', '/contact']) {
  test(`red highlights stay within ${MAX_PER_BAND} per screen on ${path}`, async ({
    page,
  }, testInfo) => {
    await page.goto(path)
    await expect(page.locator('main h1, main h2').first()).toBeVisible()

    const result = await page.evaluate(
      ({ tokens, max }) => {
        const canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!
        const resolve = (css: string) => {
          ctx.clearRect(0, 0, 1, 1)
          ctx.fillStyle = '#000'
          ctx.fillStyle = css
          ctx.fillRect(0, 0, 1, 1)
          const d = ctx.getImageData(0, 0, 1, 1).data
          return { rgb: [d[0], d[1], d[2]], alpha: d[3] / 255 }
        }
        const root = getComputedStyle(document.documentElement)
        const reds = tokens
          .map((name) => root.getPropertyValue(name).trim())
          .filter(Boolean)
          .map((css) => resolve(css).rgb)
        const isRed = (css: string) => {
          // Transparent colors resolve to alpha 0 and never match; no need to special-case.
          const { rgb, alpha } = resolve(css)
          if (alpha < 0.2) return false
          return reds.some((red) => red.every((c, i) => Math.abs(c - rgb[i]) <= 3))
        }

        const height = window.innerHeight
        const hits: { band: number; desc: string; kind: string }[] = []
        for (const element of document.body.querySelectorAll('*')) {
          if (
            element.closest(
              '.btn-primary, .duotone, [data-hero-accent], [aria-hidden="true"].sr-only',
            )
          )
            continue
          const rect = element.getBoundingClientRect()
          const style = getComputedStyle(element)
          if (
            rect.width === 0 ||
            rect.height === 0 ||
            style.visibility === 'hidden' ||
            style.display === 'none' ||
            style.opacity === '0'
          )
            continue
          const band = Math.floor((rect.top + window.scrollY) / height)
          const desc = `${element.tagName.toLowerCase()}.${String(
            element.getAttribute('class') ?? '',
          )
            .split(/\s+/)
            .slice(0, 4)
            .join('.')} "${(element.textContent ?? '').trim().slice(0, 30)}"`

          const kinds: string[] = []
          const ownText = [...element.childNodes].some(
            (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '',
          )
          const parentStyle = element.parentElement ? getComputedStyle(element.parentElement) : null
          const isIcon = element.tagName.toLowerCase() === 'svg'
          if ((ownText || (isIcon && parentStyle?.color !== style.color)) && isRed(style.color)) {
            kinds.push('color')
          }
          if (isRed(style.backgroundColor)) kinds.push('background')
          for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
            const visible =
              parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== 'none'
            if (visible && isRed(style[`border${side}Color`])) {
              kinds.push('border')
              break
            }
          }
          if (kinds.length) hits.push({ band, desc, kind: kinds.join('+') })
        }

        const perBand = new Map<number, string[]>()
        for (const hit of hits) {
          perBand.set(hit.band, [...(perBand.get(hit.band) ?? []), `${hit.desc} [${hit.kind}]`])
        }
        const over = [...perBand.entries()]
          .filter(([, list]) => list.length > max)
          .map(([band, list]) => ({ band, count: list.length, list }))
        return { over, total: hits.length, resolvedTokens: reds.length }
      },
      { tokens: TOKENS, max: MAX_PER_BAND },
    )

    // Guards against a vacuous pass: with no resolved token `isRed` is always false.
    expect(result.resolvedTokens, 'every red token must resolve on :root').toBe(TOKENS.length)
    // At 1440 px the active nav underline and the language button are red, so zero hits means the
    // measurement is blind. At 375 px the nav sits in the closed menu and zero hits is legitimate.
    if (testInfo.project.name === 'desktop') {
      expect(
        result.total,
        `no red element found on ${path}: the measurement is blind`,
      ).toBeGreaterThan(0)
    }
    expect(
      result.over,
      `Bands over the red budget (${MAX_PER_BAND}): ${JSON.stringify(result.over, null, 2)}`,
    ).toEqual([])
  })
}
