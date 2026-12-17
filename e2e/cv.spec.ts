import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

// The dictionaries are the single switch: `cv.pdf` empty hides the button, non-empty shows it.
// The built dist/ bakes the dictionary in, so the test reads the same files to know which case
// the build is in. No PDF is faked: the "set" case runs once the real PDFs are in public/cv/.
type Dictionary = { cv: { pdf: string; href: string }; ui: { downloadCv: string } }
const read = (locale: string) =>
  JSON.parse(readFileSync(`src/content/${locale}.json`, 'utf8')) as Dictionary
const dictionaries: Record<string, Dictionary> = { pl: read('pl'), en: read('en') }

// The language comes from the address: the English page is /en/, `/` is Polish.
const LOCALE = 'en'
const HOME = '/en/'
const { pdf } = dictionaries[LOCALE]!.cv

test.describe('CV button while cv.pdf is empty', () => {
  test.skip(pdf !== '', 'cv.pdf is set: the visible-button tests below apply')

  test('is absent from the hero and the header, and no /cv link appears', async ({ page }) => {
    await page.goto(HOME)
    await expect(page.getByRole('link', { name: 'CV (PDF)' })).toHaveCount(0)
    // `$=` also matches the English address `/en/cv`, which is the one this page would link to.
    await expect(page.locator('a[href$="/cv"]')).toHaveCount(0)
    await expect(page.locator('a[download]')).toHaveCount(0)
  })
})

test.describe('CV button once cv.pdf is set', () => {
  test.skip(pdf === '', 'cv.pdf is empty until the PDFs are exported into public/cv/')

  test('hero button downloads the PDF in the language of the page', async ({ page, request }) => {
    await page.goto(HOME)
    const lang = await page.locator('html').getAttribute('lang')
    expect(lang).toBe(LOCALE)

    const button = page.locator('main a[download]', { hasText: 'CV (PDF)' }).first()
    await expect(button).toBeVisible()
    await expect(button).toHaveClass(/btn-secondary/)
    await expect(button).toHaveAttribute('href', pdf)
    await expect(button).toHaveAttribute('download', /.*/)

    const response = await request.get(pdf)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
  })

  test('hero button is at least 24 px tall and the page does not scroll sideways', async ({
    page,
  }) => {
    await page.goto(HOME)
    const button = page.locator('main a[download]').first()
    const box = await button.boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(24)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(overflow).toBe(false)
  })
})
