import { expect, test, type Locator, type Page } from '@playwright/test'

// Phase 3 of after-audit: every measurement from the audit is an assertion.
// The tests run against the built dist/ (see playwright.config.ts).

const DESKTOP = 'desktop'
const MOBILE = 'mobile'

function onlyOn(projectName: string, actual: string) {
  test.skip(actual !== projectName, `runs in the ${projectName} project only`)
}

// ---------- contrast (WCAG 2.x) ----------

type Rgba = [number, number, number, number]

/**
 * Resolves the element's text and effective background colors to sRGB by painting them on a
 * canvas, so every CSS color syntax Chrome may return (rgb, oklch, color-mix) is handled.
 */
async function readColors(target: Locator) {
  return target.evaluate((element) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!
    const resolve = (css: string): Rgba => {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = '#000'
      ctx.fillStyle = css
      ctx.fillRect(0, 0, 1, 1)
      const data = ctx.getImageData(0, 0, 1, 1).data
      return [data[0], data[1], data[2], data[3] / 255]
    }
    const layers: Rgba[] = []
    for (let node: Element | null = element; node; node = node.parentElement) {
      const color = resolve(getComputedStyle(node).backgroundColor)
      if (color[3] > 0) layers.push(color)
      if (color[3] === 1) break
    }
    let [r, g, b] = [12, 12, 14] // body background fallback (#0c0c0e)
    for (const [lr, lg, lb, la] of layers.reverse()) {
      r = lr * la + r * (1 - la)
      g = lg * la + g * (1 - la)
      b = lb * la + b * (1 - la)
    }
    const text = resolve(getComputedStyle(element).color)
    return { text: text.slice(0, 3) as number[], background: [r, g, b] }
  })
}

function luminance([r, g, b]: number[]) {
  const channel = (value: number) => {
    const s = value / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

function contrast(a: number[], b: number[]) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

async function settledContrast(target: Locator) {
  // Wait until a color transition has finished before measuring.
  let previous = ''
  for (let i = 0; i < 20; i += 1) {
    const { text, background } = await readColors(target)
    const key = JSON.stringify([text, background.map(Math.round)])
    if (key === previous) return contrast(text, background)
    previous = key
    await target.page().evaluate(() => new Promise((done) => requestAnimationFrame(done)))
  }
  const { text, background } = await readColors(target)
  return contrast(text, background)
}

for (const path of ['/', '/projects', '/contact']) {
  test(`primary buttons and the active language button have AA contrast on ${path}`, async ({
    page,
  }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)

    const targets = page.locator(
      '.btn-primary:visible, [role="group"] a[aria-current="true"]:visible',
    )
    const count = await targets.count()
    expect(count).toBeGreaterThan(0)

    const failures: string[] = []
    for (let i = 0; i < count; i += 1) {
      const target = targets.nth(i)
      const name = ((await target.textContent()) ?? '').trim().slice(0, 30)
      const rest = await settledContrast(target)
      await target.hover()
      const hover = await settledContrast(target)
      await page.mouse.move(0, 0)
      if (rest < 4.5) failures.push(`"${name}" rest ${rest.toFixed(2)}:1`)
      if (hover < 4.5) failures.push(`"${name}" hover ${hover.toFixed(2)}:1`)
    }
    expect(failures).toEqual([])
  })
}

// ---------- alignment ----------

async function leftEdges(page: Page) {
  return page.evaluate(() => {
    const left = (element: Element | null) => element?.getBoundingClientRect().left ?? null
    const edges: Record<string, number | null> = {
      'header mark': left(document.querySelector('header a')),
      h1: left(document.querySelector('main h1')),
      footer: left(document.querySelector('footer p')),
    }
    document.querySelectorAll('main h2').forEach((heading, i) => {
      if (heading.closest('.panel')) return // card titles, not section headings
      edges[`section heading ${i} "${(heading.textContent ?? '').trim().slice(0, 20)}"`] =
        left(heading)
    })
    return edges
  })
}

for (const path of ['/', '/projects', '/skills']) {
  test(`content starts at the same left edge on ${path} at 1440 px`, async ({ page }, info) => {
    onlyOn(DESKTOP, info.project.name)
    await page.goto(path)
    const edges = Object.entries(await leftEdges(page)).filter(([, value]) => value !== null)
    expect(edges.length).toBeGreaterThan(2)
    const headerMark = edges.find(([name]) => name === 'header mark')
    expect(headerMark, 'the header mark must exist to anchor the left edge').toBeDefined()
    const reference = headerMark![1] as number
    const off = edges
      .filter(([, value]) => Math.abs((value as number) - reference) > 1)
      .map(([name, value]) => `${name}: ${value} (header ${reference})`)
    expect(off).toEqual([])
  })
}

// ---------- touch targets and text size at 375 px ----------

const MOBILE_PAGES = ['/', '/projects', '/skills', '/contact']

for (const path of MOBILE_PAGES) {
  test(`links and buttons are at least 24 px tall on ${path} at 375 px`, async ({
    page,
  }, testInfo) => {
    onlyOn(MOBILE, testInfo.project.name)
    await page.goto(path)
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('a, button')]
        .filter((element) => !element.closest('.skip-link') && !element.matches('.skip-link'))
        .map((element) => ({ element, rect: element.getBoundingClientRect() }))
        .filter(({ rect }) => rect.width > 1 && rect.height > 1)
        .filter(({ rect }) => rect.height < 24)
        .map(
          ({ element, rect }) =>
            `${element.tagName.toLowerCase()} "${(element.textContent ?? '').trim().slice(0, 30)}" ${rect.height.toFixed(1)}px`,
        ),
    )
    expect(small).toEqual([])
  })

  test(`no visible text is below 12 px on ${path} at 375 px`, async ({ page }, testInfo) => {
    onlyOn(MOBILE, testInfo.project.name)
    await page.goto(path)
    const tiny = await page.evaluate(() => {
      const found: string[] = []
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = (node.textContent ?? '').trim()
        const element = node.parentElement
        if (!text || !element || element.closest('.skip-link')) continue
        const rect = element.getBoundingClientRect()
        if (rect.width <= 1 || rect.height <= 1) continue
        const size = parseFloat(getComputedStyle(element).fontSize)
        if (size < 12) found.push(`"${text.slice(0, 30)}" ${size}px`)
      }
      return found
    })
    expect(tiny).toEqual([])
  })
}

// ---------- section labels ----------

// Changed requirement (phase 9, UI smells audit): labels that repeated the H2 are gone from /, /projects and
// /skills (see e2e/ui-smells.spec.ts). The only label left is "Contact" above "Let's talk",
// and it still carries no number.
for (const path of ['/contact']) {
  test(`section labels carry no numbers on ${path}`, async ({ page }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.goto(path)
    const labels = page.locator('[data-section-label]')
    expect(await labels.count()).toBeGreaterThan(0)
    const texts = (await labels.allTextContents()).map((text) => text.trim())
    expect(texts.filter((text) => /^\d/.test(text))).toEqual([])
  })
}

// ---------- grids without orphaned cards ----------

// Changed requirement (phase 9): /skills and the WHMCS modules are lists now, not grids, so only
// the personal projects grid on /projects is checked.
const GRIDS: { path: string; width: number; label: string; selector: string }[] = [
  {
    path: '/projects',
    width: 700,
    label: 'personal projects sm',
    selector: 'section[aria-labelledby="personal-projects-heading"] > div.grid',
  },
]

for (const grid of GRIDS) {
  test(`last card fills the row: ${grid.label}`, async ({ page }, testInfo) => {
    onlyOn(DESKTOP, testInfo.project.name)
    await page.setViewportSize({ width: grid.width, height: 900 })
    await page.goto(grid.path)
    const grids = page.locator(grid.selector)
    expect(await grids.count()).toBeGreaterThan(0)
    const gaps = await grids.evaluateAll((containers) =>
      containers.map((container) => {
        const rect = container.getBoundingClientRect()
        const last = container.lastElementChild!.getBoundingClientRect()
        return {
          children: container.children.length,
          missing: Math.round(rect.right - last.right),
        }
      }),
    )
    for (const { children, missing } of gaps) {
      expect(Math.abs(missing), `${children} cards, last ends ${missing}px short`).toBeLessThanOrEqual(1)
    }
  })
}
