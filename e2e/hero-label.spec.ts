import { expect, test } from '@playwright/test'

test('hero role label fits on one line at 375 px', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'the 375 px viewport is the mobile project')

  await page.goto('/')
  const label = page.locator('p', { hasText: 'Backend Developer (PHP / Laravel)' }).first()
  await expect(label).toBeVisible()

  const { height, lineHeight, overflows } = await label.evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    lineHeight: parseFloat(getComputedStyle(element).lineHeight),
    overflows: element.scrollWidth > element.clientWidth,
  }))

  expect(height).toBeLessThan(lineHeight * 1.5)
  expect(overflows).toBe(false)
})
