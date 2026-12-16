import { expect, test } from '@playwright/test'

// Phase 5 of after-audit: order of the home sections, the shortened AI section, /workflow,
// the photo staying in the About section (not in the "At a glance" card, decision 2026-12-16)
// and the contact button in the mobile menu.
// The tests run against the built dist/ (see playwright.config.ts). The prerendered pages
// render the dictionary that matches the test browser locale, so labels accept PL and EN.

const SECTION_ORDER = [
  /^(Kim jestem|Who I am)$/,
  /^(Doświadczenie|Experience)$/,
  /^(Własne produkty|Own products)/,
  /^(Praca z agentami AI|Working with AI agents)$/,
  /^(Współpraca|Work with me)$/,
]

const ARCHIVE_FOLDER_HREF = /\/context\/archive\/\d{4}-\d{2}-\d{2}-[^/]+$/

test('home sections follow the order about, experience, products, AI, collaboration', async ({
  page,
}) => {
  await page.goto('/')

  const headings = (await page.locator('h2:not(#summary-heading)').allTextContents()).map((text) =>
    text.trim(),
  )
  const positions = SECTION_ORDER.map((pattern) =>
    headings.findIndex((heading) => pattern.test(heading)),
  )

  expect(positions.every((position) => position >= 0), `headings: ${headings.join(' | ')}`).toBe(
    true,
  )
  expect(positions).toEqual([...positions].sort((a, b) => a - b))
})

test('the home AI section has no list of change folders and links to /workflow', async ({
  page,
}) => {
  await page.goto('/')
  const ai = page.locator('section[aria-labelledby="ai-workflow-heading"]')

  // The case study links to one folder; the list of five lives on /workflow.
  const folderLinks = await ai.locator('a').evaluateAll(
    (anchors, source) =>
      anchors.filter((anchor) => new RegExp(source).test(anchor.getAttribute('href') ?? '')).length,
    ARCHIVE_FOLDER_HREF.source,
  )
  expect(folderLinks).toBeLessThanOrEqual(1)
  await expect(ai.locator('a[href="/workflow"]')).toHaveCount(1)
})

test('/workflow lists 5 change folders, the archive counter and the archive links', async ({
  page,
}) => {
  await page.goto('/workflow')

  const folderLinks = await page.locator('main a, #app a').evaluateAll(
    (anchors, source) =>
      anchors.filter((anchor) => new RegExp(source).test(anchor.getAttribute('href') ?? '')).length,
    ARCHIVE_FOLDER_HREF.source,
  )
  expect(folderLinks).toBe(5)

  await expect(
    page.getByText(/Zarchiwizowane zmiany w trzech|Archived changes across three/),
  ).toBeVisible()
  await expect(page.locator('a[href$="/context/archive"]')).toHaveCount(3)
})

test('the About section has the photo and the "At a glance" card does not', async ({ page }) => {
  await page.goto('/')

  const card = page.locator('section[aria-labelledby="summary-heading"]')
  await expect(card).toHaveCount(1)
  await expect(card.locator('img')).toHaveCount(0)

  const about = page.locator('section', {
    has: page.locator('h2', { hasText: /^(Kim jestem|Who I am)$/ }),
  })
  await expect(about).toHaveCount(1)
  await expect(about.locator('img')).toHaveCount(1)
  await expect(about.locator('img')).toBeVisible()
})

test('the mobile menu has a contact button', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'the 375 px viewport is the mobile project')

  await page.goto('/')
  await page.locator('header button[aria-expanded]').click()

  const button = page.locator('header a.btn-primary[href="/contact"]')
  await expect(button).toBeVisible()
  const box = await button.boundingBox()
  expect(box!.height).toBeGreaterThanOrEqual(24)
})
