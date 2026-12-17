<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Poprawki po audycie wizualnym kostecki.dev

- **Plan**: context/changes/after-audit/plan.md
- **Scope**: Full plan (only phases with all Progress boxes ticked, plus phase 8)
- **Reviewed phases**: 1, 2, 3, 4, 6, 8, 9
- **Date**: 2026-12-17
- **Verdict**: NEEDS ATTENTION
- **Findings**: 0 critical, 4 warnings, 6 observations (all 10 fixed in triage, 2026-12-17)

Not reviewed: phases 5 and 7 (open manual steps 5.4, 7.2, 7.4–7.7). Phase 8 was reviewed although 8.7 (Google Search Console, after deploy) is still open.

Automated verification run on the reviewed HEAD (8c12325):
`pnpm test` 28 files / 353 tests pass; `pnpm type-check` OK; `pnpm lint` OK; `pnpm build` OK (10 prerendered pages + 404, sitemap, llms.txt); `pnpm test:e2e` 88 passed, 48 skipped (project-specific `test.skip` by viewport, plus CV button tests while `cv.pdf` is empty); `! grep -rnE 'grid-lines|corner-frame|duotone-scan|text-gradient|rule-accent' src` clean; `dist/workflow/index.html`, `dist/en/index.html`, `dist/en/projects/index.html` exist and `dist/sitemap.xml` has `hreflang="en"`.
(`pnpm build` rewrote the tracked `src/generated/icons.json` with new `lastModified` timestamps; reverted after the run.)

## Verdicts

| Dimension | Verdict |
|-----------|---------|
| Plan Adherence | WARNING |
| Scope Discipline | PASS |
| Safety & Quality | WARNING |
| Architecture | PASS |
| Pattern Consistency | WARNING |
| Success Criteria | WARNING |

## Findings

### F1 — E2E tests that can pass without testing anything

- **Severity**: ⚠️ WARNING
- **Impact**: 🔎 MEDIUM — real tradeoff; pause to reason through it
- **Dimension**: Success Criteria
- **Location**: e2e/cv.spec.ts:23, e2e/ui-smells.spec.ts:25-51, e2e/accent-budget.spec.ts:36-110
- **Detail**: Three "red-first" tests can stay green while the thing they guard is broken. (a) `cv.spec.ts:23` asserts `a[href="/cv"]` has count 0, but the test runs on `/en/` where the link would be `/en/cv`, so the selector never matches. (b) The hover-affordance test loops over `.panel:visible` with no `count > 0` guard; `/skills` and `/workflow` have 0 panels, so those two cases run zero iterations. (c) In the red-budget test, if no token resolves in `:root` the `isRed` check is always false; `result.total` is returned but never asserted.
- **Fix**: Use `a[href$="/cv"]`; add `expect(count).toBeGreaterThan(0)` (or drop the panel-less pages from `PAGES`); assert `reds.length === TOKENS.length` and `result.total > 0`.
- **Decision**: FIXED (Fix now). cv.spec uses `a[href$="/cv"]`; the hover loop skips /skills and /workflow and asserts `count > 0`; the red-budget test asserts all tokens resolve and, on desktop, `total > 0` (on mobile the nav is in the closed menu, so zero hits is legitimate).

### F2 — CI never checks the prerendered pages or nginx routing

- **Severity**: ⚠️ WARNING
- **Impact**: 🔎 MEDIUM — real tradeoff; pause to reason through it
- **Dimension**: Safety & Quality
- **Location**: playwright.config.ts (webServer `pnpm preview`), .github/workflows/build-site.yml:73-74, e2e/locales.spec.ts:116-118
- **Detail**: E2E runs on `vite preview`, which falls back to `dist/index.html` for every path. `goto('/en/projects')` therefore loads the home shell and the client renders the rest; a prerender or nginx regression on the other pages would not turn CI red. Only one `request.get('/en/projects/')` reads real prerendered HTML. `scripts/check-nginx.sh` (extended in phase 8) is not part of the workflow. `prerender.mjs:74-97` verifies title, `lang`, `#app` and JSON-LD, but not canonical, the three hreflang tags or og:locale (and for 404: noindex).
- **Fix A ⭐ Recommended**: Add a `request.get` per route (PL and EN) to `locales.spec.ts` asserting `lang`, canonical and 3×hreflang in the raw HTML, and extend the checks in `prerender.mjs`.
  - Strength: Fast, no Docker, catches the SEO contract where it is produced.
  - Tradeoff: Does not exercise nginx `try_files`.
  - Confidence: HIGH — the pattern already exists at `locales.spec.ts:113`.
  - Blind spot: nginx behaviour stays covered only by the manual `check:nginx`.
- **Fix B**: Run `bash scripts/check-nginx.sh` as a CI step.
  - Strength: Tests the real serving path.
  - Tradeoff: Slower; depends on Docker on the runner; 15-minute limit.
  - Confidence: MEDIUM — not run in CI before.
  - Blind spot: Script's coverage gaps (no `/workflow`, no 404 for hidden `/cv`).
- **Decision**: FIXED via Fix A. `locales.spec.ts` reads the raw prerendered HTML of all 10 routes (lang, canonical, 3× hreflang, og:locale, no noindex); `prerender.mjs` now fails the build on wrong canonical, hreflang, og:locale or noindex (404 must have noindex and no canonical).

### F3 — Playwright traces and screenshots are lost in CI

- **Severity**: ⚠️ WARNING
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Safety & Quality
- **Location**: .github/workflows/build-site.yml:73-74, playwright.config.ts:13-17
- **Detail**: Config keeps `trace: 'retain-on-failure'`, screenshots and an HTML report, but the workflow uploads none of it. A failing E2E on the runner leaves only the text from the reporter, so the evidence for the failure is discarded.
- **Fix**: Add an `actions/upload-artifact` step (`if: ${{ !cancelled() }}`, SHA-pinned like the others) for `playwright-report/` and `test-results/`.
- **Decision**: FIXED (Fix now). Added a SHA-pinned `actions/upload-artifact` step (`if: ${{ !cancelled() }}`, 14 days) for `playwright-report/` and `test-results/`. Not exercised on a real runner yet.

### F4 — site-focus.md and positioning.spec still describe a "Full-stack Developer" job title that no longer exists in the data

- **Severity**: ⚠️ WARNING
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Plan Adherence
- **Location**: context/foundation/site-focus.md:64, src/content/__tests__/positioning.spec.ts:40, src/content/pl.json:356 / en.json
- **Detail**: Plan 2.4 says: until Sebastian supplies the contract title, keep the current value ("Full-stack Developer") and leave the step open. Commit a204e43 set `projects.featured.context.role` to "Backend Developer" and Progress 2.5 ("Stanowisko z umowy wpisane") is ticked, but nowhere is it recorded that this is the contract title. `site-focus.md:64` still says the card title stays "Full-stack Developer … do czasu wpisania nazwy z umowy", and the "full-stack" exception test is now stale.
- **Fix**: Record the decision (the title, and that it comes from the contract) in change.md and site-focus.md:64; drop or tighten the "full-stack" exception in `positioning.spec.ts`. If it was not the contract title, reopen 2.5.
- **Decision**: FIXED (Fix now). Confirmed by Sebastian: "Backend Developer" is the title from the contract. Recorded in change.md and site-focus.md; the "full-stack" exception in `positioning.spec.ts` is removed.

### F5 — No `<h1>` on /projects, /skills, /workflow, /contact

- **Severity**: 💡 OBSERVATION
- **Impact**: 🔎 MEDIUM — real tradeoff; pause to reason through it
- **Dimension**: Safety & Quality
- **Location**: src/components/ui/SectionHeading.vue:19
- **Detail**: `SectionHeading` always renders `<h2>`; `<h1>` exists only in the hero, CV and 404 views. `locales.spec.ts:7` already notes it. Pre-existing, but phase 8 now makes the subpages indexable in two languages, so the missing page-level heading matters more for outline and SEO.
- **Fix A ⭐ Recommended**: Add a `level`/`as` prop to `SectionHeading` and render `h1` for the first heading on each subpage.
  - Strength: One component change, no visual change.
  - Tradeoff: Touches 4 views and one prop.
  - Confidence: HIGH — straightforward.
  - Blind spot: Existing e2e/selectors that look for `h2`.
- **Fix B**: Leave as is and record it as a known gap.
  - Strength: No change.
  - Tradeoff: Weaker a11y/SEO on all subpages.
  - Confidence: HIGH.
  - Blind spot: None significant.
- **Decision**: FIXED via Fix A. `SectionHeading` has an `as` prop (default `h2`); /projects, /skills, /workflow and /contact render their first heading as `h1`. New e2e: exactly one h1 per subpage, in PL and EN.

### F6 — App mounts before the router has resolved the initial route

- **Severity**: 💡 OBSERVATION
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Safety & Quality
- **Location**: src/main.ts:11, src/composables/useLocale.ts:21
- **Detail**: Language now comes from the route in `beforeEach`, so on a first load of `/en/…` the app mounts with `locale='pl'` and an empty route until the navigation promise chain finishes. It corrects itself within a microtask, but it depends on timing; before phase 8 the language was read synchronously. Same family: `entry-server.ts` relies on renders running one after another because the locale is a module singleton (no comment says so).
- **Fix**: `router.isReady().then(() => app.mount('#app'))`; add a one-line comment in `entry-server.ts` that `render()` must not run concurrently.
- **Decision**: FIXED (Fix now). `main.ts` mounts after `router.isReady()`; `entry-server.ts` comment says `render()` must not run concurrently.

### F7 — Small deviations from plan wording, not recorded

- **Severity**: 💡 OBSERVATION
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Plan Adherence
- **Location**: src/content/{pl,en}.json (`skills.categories[].description`), e2e/accent-budget.spec.ts:~74, src/views/CvView.vue, scripts/check-nginx.sh
- **Detail**: (a) Plan 9.6 removes `description` from 4 skill categories; all 7 lost it (the test checks only the 4). Defensible per the UI-smells audit, but not written down. (b) The red-budget test also exempts `[data-hero-accent]` (plan lists only button, photo, focus, selection); its header comment says `--color-primary-strong-hover` is counted but `TOKENS` omits it. (c) `CvView` (unpublished) keeps red `text-primary` labels and a red `.cv-heading` instead of `.eyebrow` (print colour is deliberate). (d) EXTRA, beneficial: `scripts/check-nginx.sh` gained `/en/…` and Polish-404 checks although the plan says server config is untouched (config itself is unchanged).
- **Fix**: Add a short addendum to plan.md/change.md covering (a), (b) and (d); align the test comment with `TOKENS`.
- **Decision**: FIXED (Fix now). Addendum written in change.md (a, b, d; c recorded as deliberate); the accent-budget header comment now matches `TOKENS`.

### F8 — Dead keys, props and a leftover `text-[10px]`

- **Severity**: 💡 OBSERVATION
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Pattern Consistency
- **Location**: src/content/{pl,en}.json + src/types/content.ts (`ui.expand`, `ui.collapse`, `ui.projectCardLabel`, `skills.coreDescription`, `footer.servicesTitle`, `footer.services`, `footer.mediaTitle`), src/components/hero/DuotonePhoto.vue:5-47, src/components/ui/BrandMark.vue:6
- **Detail**: Nothing reads the keys above (`ui.expand` was orphaned by phase 2; the rest predate the change). `DuotonePhoto` has a placeholder branch (and `shape` prop) that is never used because `src` is always passed; it still contains `text-[10px] tracking-[0.15em]`, which plan 3.5 told to remove. `BrandMark` prop `accent` is never `true` in the app. `useContent` casts JSON `as SiteContent`, so type/JSON drift is not caught. Unused `@theme` tokens (`--color-bg`, `--color-muted`, `--color-secondary-foreground`, `--font-body`, `--radius`) predate the change.
- **Fix**: Delete the dead keys/types, the placeholder branch and `shape`, and decide on the `accent` prop; keep token cleanup separate.
- **Decision**: FIXED (Fix now). Removed dead keys (`ui.expand`, `ui.collapse`, `ui.projectCardLabel`, `ui.photoPlaceholder`, `skills.coreDescription`, `footer.servicesTitle`, `footer.services`, `footer.mediaTitle`) from both dictionaries and `content.ts`; `DuotonePhoto` lost its placeholder branch and `shape`; `BrandMark` lost the `accent` prop. Token cleanup left separate.

### F9 — SK mark source is parsed with regexes; OG tagline is hard-coded

- **Severity**: 💡 OBSERVATION
- **Impact**: 🔎 MEDIUM — real tradeoff; pause to reason through it
- **Dimension**: Pattern Consistency
- **Location**: scripts/lib/brand-mark.mjs:10-36, src/__tests__/brand-mark.spec.ts:52-55, scripts/generate-og-image.mjs:19
- **Detail**: `brand-mark.mjs` reads `src/brand/mark.ts` with regexes, so reformatting the literal (quotes, `satisfies`) would break favicon/OG generation. The spec compares only `d` of `favicon.svg`, while the comment in `mark.ts:3` promises all copies stay equal (tile and accent are not compared). `generate-og-image.mjs:19` hard-codes "Backend Developer · PHP · Laravel" while `hero.label` is "Backend Developer / PHP · Laravel", so the OG image can drift from the dictionary.
- **Fix A ⭐ Recommended**: Move the geometry to `src/brand/mark.json` (imported by TS and Node), compare the whole generated `favicon.svg` fragment in the spec, and read the OG role from `pl.json`.
  - Strength: Removes the parser and the drift in one move.
  - Tradeoff: Changes a file layout the plan named (`mark.ts`).
  - Confidence: MEDIUM — repo already uses `src/generated/*.json` for build data.
  - Blind spot: Whether the favicon script wants a TS export for the type.
- **Fix B**: Keep `mark.ts`, add a test that runs the parser on the real file and asserts the whole SVG.
  - Strength: No layout change.
  - Tradeoff: Parser stays brittle.
  - Confidence: HIGH.
  - Blind spot: OG tagline drift remains.
- **Decision**: FIXED via Fix A. Geometry is in `src/brand/mark.json` (`mark.ts` is its typed view); `readBrandMark` reads JSON, `faviconSvg()` builds the whole file, the spec compares the entire `favicon.svg`; the OG role line comes from `pl.json` `hero.label` (so it now reads "Backend Developer / PHP · Laravel"; `public/og-image.png` regenerated).

### F10 — Hard timeouts and `networkidle` in the E2E suite

- **Severity**: 💡 OBSERVATION
- **Impact**: 🏃 LOW — quick decision; fix is obvious and narrowly scoped
- **Dimension**: Safety & Quality
- **Location**: e2e/ui-smells.spec.ts:23,42,45, e2e/consistency.spec.ts:64-76,131, e2e/accent-budget.spec.ts:27, playwright.config.ts
- **Detail**: `waitForTimeout(350)` twice per panel (about 10 s on `/projects`), `waitForLoadState('networkidle')` (discouraged by Playwright), `edges.find(...)!` throws a bare TypeError if the header mark is missing, `retries: 1` hides flakes, and the config does not pin `locale`, while `locales.spec.ts` relies on an English default. A flaky run also blocks the 04:15 cron rebuild that refreshes the counters.
- **Fix**: Use `reducedMotion: 'reduce'` in the Playwright `use` block (CSS already zeroes transitions) and drop the timeouts; replace `networkidle` with a visible-element wait; assert instead of `!`; set `locale: 'en-US'` explicitly.
- **Decision**: FIXED (Fix now). `reducedMotion: 'reduce'` and `locale: 'en-US'` in the Playwright config; `waitForTimeout` and `networkidle` removed; the settle loop waits on `requestAnimationFrame`; the header-mark lookup is asserted. `retries` left unchanged.
