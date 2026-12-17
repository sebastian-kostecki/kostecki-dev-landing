import { expect, test } from '@playwright/test'

// Bug 2026-12-17 (plan after-audit, check 7.7 "/contact readable on a phone"): at 375 px the
// contact method panels were 3 px wider than the page, because the implicit grid track grew
// to the min-content width of the longest mono value (github.com/sebastian-kostecki) and the
// value could not truncate. The page scrolled sideways in both languages.

for (const path of ['/contact', '/en/contact']) {
  test(`${path} does not scroll sideways at 375 px`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'the 375 px viewport is the mobile project')

    await page.goto(path)
    await expect(page.locator('main h1')).toBeVisible()

    const { scrollWidth, innerWidth, wide } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      wide: [...document.querySelectorAll('main *')]
        .filter((element) => element.getBoundingClientRect().right > window.innerWidth + 0.5)
        .map((element) => (element.textContent ?? '').trim().slice(0, 40)),
    }))

    expect(wide).toEqual([])
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth)
  })
}
