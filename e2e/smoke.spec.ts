import { expect, test } from '@playwright/test'

test('home renders the name in h1 and logs no console errors', async ({ page }) => {
  const problems: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`))

  await page.goto('/')

  await expect(page.locator('h1')).toContainText('Sebastian')
  expect(problems).toEqual([])
})
