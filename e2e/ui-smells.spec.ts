import { expect, test, type Page } from '@playwright/test'

// Phase 9 of after-audit: every decoration removed by the UI smells audit
// (context/audit-ui-smells-2026-12-15.md) has an assertion that keeps it from coming back.
// The tests run against the built dist/ (see playwright.config.ts). `/` is always Polish.

const DESKTOP = 'desktop'
const MOBILE = 'mobile'
const PAGES = ['/', '/projects', '/skills', '/contact', '/workflow']

function onlyOn(projectName: string, actual: string) {
  test.skip(actual !== projectName, `runs in the ${projectName} project only`)
}

// ---------- affordance: hover only where something can be clicked ----------

// /skills and /workflow have no panel at all (asserted below), so the loop would run zero times.
for (const path of PAGES.filter((page) => page !== '/skills' && page !== '/workflow')) {
  test(`a panel that reacts to hover is a link or a button on ${path} at 1440 px`, async ({
    page,
  }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)

    const panels = page.locator('.panel:visible')
    await expect(panels.first()).toBeVisible()
    const count = await panels.count()
    expect(count, `no .panel on ${path}: the test would check nothing`).toBeGreaterThan(0)
    const read = (index: number) =>
      panels.nth(index).evaluate((element) => {
        const style = getComputedStyle(element)
        return {
          transform: style.transform,
          boxShadow: style.boxShadow,
          tag: element.tagName.toLowerCase(),
          label: (element.textContent ?? '').trim().slice(0, 30),
        }
      })

    const offenders: string[] = []
    for (let i = 0; i < count; i += 1) {
      await panels.nth(i).scrollIntoViewIfNeeded()
      await page.mouse.move(0, 0)
      const before = await read(i)
      await panels.nth(i).hover()
      const after = await read(i) // reduced motion: transitions finish in 0.01 ms
      const reacts = before.transform !== after.transform || before.boxShadow !== after.boxShadow
      if (reacts && before.tag !== 'a' && before.tag !== 'button') {
        offenders.push(`<${before.tag}> "${before.label}" changes on hover`)
      }
    }
    await page.mouse.move(0, 0)
    expect(offenders).toEqual([])
  })
}

// ---------- labels and navigation numbers ----------

for (const path of ['/', '/projects', '/skills']) {
  test(`no section label above the headings on ${path}`, async ({ page }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)
    await expect(page.locator('[data-section-label]')).toHaveCount(0)
  })
}

test('desktop navigation links contain no digits at 1440 px', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/')
  const links = page.locator('header nav a:visible')
  expect(await links.count()).toBeGreaterThan(0)
  const texts = (await links.allTextContents()).map((text) => text.trim())
  expect(texts.filter((text) => /\d/.test(text))).toEqual([])
})

test('mobile menu links contain no digits at 375 px', async ({ page }, testInfo) => {
  onlyOn(MOBILE, testInfo.project.name)
  await page.goto('/')
  await page.locator('header button[aria-expanded]').click()
  const links = page.locator('header nav a:visible')
  expect(await links.count()).toBeGreaterThan(0)
  const texts = (await links.allTextContents()).map((text) => text.trim())
  expect(texts.filter((text) => /\d/.test(text))).toEqual([])
})

// ---------- backgrounds and effects ----------

async function findEffects(page: Page) {
  return page.evaluate(() => {
    const found: string[] = []
    const decorations = ['grid-lines', 'corner-frame', 'duotone-scan', 'rule-accent']
    for (const name of decorations) {
      if (document.querySelector(`.${name}`)) found.push(`.${name}`)
    }
    for (const element of document.querySelectorAll('*')) {
      const style = getComputedStyle(element) as CSSStyleDeclaration & {
        webkitBackgroundClip?: string
      }
      const tag = `${element.tagName.toLowerCase()}.${String(element.getAttribute('class') ?? '').split(/\s+/)[0]}`
      // `backdrop-filter` (the header) is a different property and is not counted.
      if (style.filter.includes('blur')) found.push(`${tag} filter ${style.filter}`)
      if (style.backgroundClip === 'text' || style.webkitBackgroundClip === 'text') {
        found.push(`${tag} background-clip: text`)
      }
    }
    return found
  })
}

for (const path of PAGES) {
  test(`no grid, corner frame, scanlines, blur or gradient text on ${path}`, async ({
    page,
  }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)
    expect(await findEffects(page)).toEqual([])
  })
}

// ---------- containers: lists instead of cards ----------

test('/skills has no panel', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/skills')
  await expect(page.locator('.panel')).toHaveCount(0)
})

for (const path of PAGES) {
  test(`no panel sits inside another panel on ${path}`, async ({ page }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)
    await expect(page.locator('.panel .panel')).toHaveCount(0)
  })
}

test('/skills reads as lists: 7 core rows and 7 competency rows', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/skills')
  // One h3 for the core stack and one per competency.
  await expect(page.locator('main h3')).toHaveCount(8)
  await expect(page.locator('main ul > li').filter({ hasText: 'PanelAlpha' }).first()).toBeVisible()
  const items = await page.locator('main li').evaluateAll((list) => list.length)
  expect(items).toBeGreaterThanOrEqual(14)
})

test('WHMCS modules on /projects are list items without a panel or background', async ({
  page,
}, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/projects')
  for (const name of [
    'Domain Data From Plesk',
    'Invoice Sub Status',
    'Automated Refunds',
    'Auto Upgrade For Early Payments For WHMCS',
    'BulkUpdater',
  ]) {
    const item = page.locator('li', { hasText: name })
    await expect(item, name).toHaveCount(1)
    const traits = await item.evaluate((element) => {
      const style = getComputedStyle(element)
      return {
        panel: element.classList.contains('panel'),
        background: style.backgroundColor,
        left: style.borderLeftWidth,
        right: style.borderRightWidth,
      }
    })
    expect(traits.panel, name).toBe(false)
    expect(traits.background, name).toBe('rgba(0, 0, 0, 0)')
    expect([traits.left, traits.right], name).toEqual(['0px', '0px'])
  }
})

test('change folders on /workflow are list items, not panels', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/workflow')
  const items = page.locator('li:has(a[href*="/context/archive/"])')
  await expect(items).toHaveCount(5)
  expect(
    await items.evaluateAll((list) => list.filter((el) => el.classList.contains('panel'))),
  ).toEqual([])
})

test('the four AI steps on / are an ordered list without panels', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/')
  const steps = page.locator('section[aria-labelledby="ai-workflow-heading"] ol > li')
  await expect(steps).toHaveCount(4)
  expect(
    await steps.evaluateAll((list) => list.filter((el) => el.classList.contains('panel'))),
  ).toEqual([])
})

// ---------- tags ----------

test('tags are plain mono text separated by a dot, without frames', async ({ page }, testInfo) => {
  onlyOn(DESKTOP, testInfo.project.name)
  await page.goto('/projects')
  const tags = page.locator('.tag-list > li')
  expect(await tags.count()).toBeGreaterThan(10)
  const bad = await tags.evaluateAll((list) =>
    list.flatMap((element) => {
      const style = getComputedStyle(element)
      const hasBorder = ['Top', 'Right', 'Bottom', 'Left'].some(
        (side) => parseFloat(style[`border${side}Width` as 'borderTopWidth']) > 0,
      )
      const fill = style.backgroundColor !== 'rgba(0, 0, 0, 0)'
      const isLast = element === element.parentElement?.lastElementChild
      const separator = getComputedStyle(element, '::after').content
      const problems: string[] = []
      if (hasBorder) problems.push('border')
      if (fill) problems.push('background')
      if (!isLast && !separator.includes('·')) problems.push(`separator ${separator}`)
      return problems.map((problem) => `${(element.textContent ?? '').trim()}: ${problem}`)
    }),
  )
  expect(bad).toEqual([])
})
