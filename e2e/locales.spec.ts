import { expect, test, type Page } from '@playwright/test'

// Phase 8 of after-audit: PL under the current addresses, EN under /en/…, the language comes
// from the address. Runs against the built dist/ (see playwright.config.ts). The test browser
// locale is English on purpose: the address must win over it.

// /projects has no <h1> (its page title is the first <h2>), so "the page heading" is the first
// h1 or h2 of <main>.
// The mobile project keeps the switcher and the nav inside the menu.
async function openMenuOnMobile(page: Page, projectName: string) {
  if (projectName === 'mobile') await page.locator('header button[aria-expanded]').click()
}

const switcher = (page: Page) => page.locator('header [role="group"]:visible')

const pageHeading = (page: Page) => page.locator('main h1, main h2').first()

test('/en/projects has an English heading and html[lang=en]', async ({ page }) => {
  await page.goto('/en/projects')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(pageHeading(page)).toHaveText(/Selected projects/)
})

test('/projects stays Polish even in an English browser', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl')
  await expect(pageHeading(page)).toHaveText(/Wybrane projekty/)
})

test('a stored old locale does not change the page', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('kostecki-locale', 'en'))
  await page.goto('/projects')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl')
  await expect(pageHeading(page)).toHaveText(/Wybrane projekty/)
})

test('the switcher on /en/projects leads to /projects and back', async ({ page }, info) => {
  await page.goto('/en/projects')
  await openMenuOnMobile(page, info.project.name)
  await expect(switcher(page).locator('a[aria-current="true"]')).toHaveText('en')
  await switcher(page).locator('a', { hasText: /^pl$/i }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl')
  await expect(pageHeading(page)).toHaveText(/Wybrane projekty/)

  await openMenuOnMobile(page, info.project.name)
  await switcher(page).locator('a', { hasText: /^en$/i }).click()
  await expect(page).toHaveURL(/\/en\/projects$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(pageHeading(page)).toHaveText(/Selected projects/)
})

test('client-side navigation updates lang, canonical and hreflang with the title', async ({
  page,
}, info) => {
  await page.goto('/')
  await openMenuOnMobile(page, info.project.name)
  await switcher(page).locator('a', { hasText: /^en$/i }).click()
  await expect(page).toHaveURL(/\/en\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://kostecki.dev/en/',
  )
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3)
  await openMenuOnMobile(page, info.project.name)
  await page.locator('header nav a:visible', { hasText: 'Projects' }).click()
  await expect(page).toHaveURL(/\/en\/projects$/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://kostecki.dev/en/projects',
  )
  await expect(page.locator('link[rel="alternate"][hreflang="pl"]')).toHaveAttribute(
    'href',
    'https://kostecki.dev/projects',
  )
})

const EN_PAGES = ['/en/', '/en/projects', '/en/skills', '/en/workflow', '/en/contact']

for (const path of EN_PAGES) {
  test(`every internal link on ${path} stays under /en`, async ({ page }, testInfo) => {
    await page.goto(path)
    // Open the mobile menu so its links are in the DOM too.
    await openMenuOnMobile(page, testInfo.project.name)
    const hrefs = await page.evaluate(() =>
      // The language switcher is the one place that must link out of the current language.
      [...document.querySelectorAll('a[href]:not([hreflang])')]
        .map((a) => a.getAttribute('href') ?? '')
        .filter((href) => href.startsWith('/') && !href.startsWith('//')),
    )
    const internal = hrefs.filter(
      (href) => !/\.(pdf|png|svg|ico|txt|xml)$/.test(href) && !href.startsWith('/#main-content'),
    )
    expect(internal.length).toBeGreaterThan(0)
    const outside = internal.filter((href) => !/^\/en(\/|$|#)/.test(href))
    expect(outside).toEqual([])
  })
}

test('/ carries exactly three hreflang tags: pl, en and x-default', async ({ page }) => {
  await page.goto('/')
  const tags = await page
    .locator('link[rel="alternate"][hreflang]')
    .evaluateAll((links) => links.map((l) => [l.getAttribute('hreflang'), l.getAttribute('href')]))
  expect(tags).toEqual([
    ['pl', 'https://kostecki.dev/'],
    ['en', 'https://kostecki.dev/en/'],
    ['x-default', 'https://kostecki.dev/'],
  ])
})

test('the prerendered HTML already has lang, canonical and hreflang (no JavaScript)', async ({
  request,
}) => {
  // With a trailing slash: `vite preview` falls back to the SPA shell for `/en/projects`,
  // nginx serves the same prerendered file for both.
  const html = await (await request.get('/en/projects/')).text()
  expect(html).toContain('<html lang="en">')
  expect(html).toContain('<link rel="canonical" href="https://kostecki.dev/en/projects">')
  expect(html).toContain('hreflang="x-default" href="https://kostecki.dev/projects"')
})
