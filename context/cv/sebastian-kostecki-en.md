# Sebastian Kostecki

**Backend Developer (PHP / Laravel)**
Lublin, Poland · remote / hybrid · kontakt@kostecki.dev · [kostecki.dev](https://kostecki.dev) · [linkedin.com/in/kostecki-sebastian](https://www.linkedin.com/in/kostecki-sebastian) · [github.com/sebastian-kostecki](https://github.com/sebastian-kostecki)

> Source: kostecki.dev content and `context/foundation/site-focus.md`; dates match `src/content/career.ts`. Fields marked `[FILL IN]` need data from LinkedIn.

## Profile

Since July 2022 I have been building backends in PHP and Laravel. Since November 2022 I work on PanelAlpha, a platform for hosting projects on your own servers, from WordPress to any app from Git: hosting control panel integrations, DNS, SSL, e-mail and backup, WHMCS billing. I own a feature from the data model through to working business logic, and when needed I step into the frontend (Vue, React). I take responsibility for a task and see it through to the end.

Outside of work I build three products of my own in production, on my own VPS. I write code with AI agents in a process with context, a plan, tests and review — I am the one accountable for what reaches production. The evidence of that process is in public repositories.

## Experience

### PanelAlpha — Backend Developer
**11.2022 – present**

A platform for hosting and managing projects on your own servers, from WordPress to any app from Git.

- Laravel backend and API development of the platform.
- Integrations with hosting control panels (cPanel, Plesk, DirectAdmin), WP Cloud and DNS (PowerDNS, Cloudflare, Bunny DNS), and with e-mail, SSL, backup and storage services.
- Hosting projects from Git and WordPress: the instance lifecycle.
- WHMCS integration and the related billing logic.
- Platform frontend in Vue.js: migration to Vue 3 and TypeScript.
- Contribution to the open-source **PanelAlpha Engine** (Apache 2.0): a self-hosting platform that AI agents also operate through MCP.

### ModulesGarden — PHP Developer
**07–11.2022**

Five modules extending WHMCS billing and automation, each implemented independently: Domain Data From Plesk, Invoice Sub Status, Automated Refunds, Auto Upgrade For Early Payments, BulkUpdater. PHP, Smarty, jQuery, WHMCS SDK.

### `[FILL IN]` Earlier experience
Positions before 07.2022 from LinkedIn: company, role, dates, 1–2 sentences of scope.

## Products of my own in production

**Domowy Skarbnik** · [budget.kostecki.dev](https://budget.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/household-treasurer)
A yearly household budget (household budget app): plan vs actual, liquidity across accounts and term deposits, CSV/XLSX statement import from mBank and BNP Paribas. Laravel 13, PHP 8.5, PostgreSQL, Vue 3, TypeScript, Inertia. Amounts as integer minor units, architecture decision records (ADR), a domain glossary, a CHANGELOG, Pest tests in CI.

**Root Keeper** · [genealogy.kostecki.dev](https://genealogy.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/root-keeper)
A family tree where every date has a source in a scanned record. Laravel 13, PostgreSQL, React 19, TypeScript, Inertia. Partial dates the way records have them, relationship rules enforced on the server, passkey sign-in. CI: lint, Larastan 7, Pest, Playwright e2e.

**Menu Maker** · [menu.kostecki.dev](https://menu.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/menu-maker)
A family's weekly meal plan from your own recipes: ingredients scaled to the household with AI and one PDF with the plan and the shopping list. Laravel 13, PostgreSQL, Vue 3, Inertia. Larastan, Pest tests and a Playwright visual gate in CI.

All three run on my own VPS: Traefik, Docker Compose, restic, systemd, Cloudflare.

## Working with AI agents

- Context before code: a domain glossary, PRD and ADRs in a `context/` folder, rules for agents in `CLAUDE.md`, agent access to the app through Laravel Boost (MCP).
- Every change has a folder with research, a plan and an implementation review, in public repositories.
- Quality gates in CI: lint, Larastan 7, Pest, Playwright. A red test is a signal, not an obstacle to route around.
- Tools: Claude Code, Cursor, Laravel Boost (MCP), PhpStorm. I refine the process in the 10xDevs course (2026).

## Skills

| | |
| --- | --- |
| **Backend** | PHP 8.x, Laravel (up to 13), REST API, MySQL, PostgreSQL, Docker |
| **Hosting integrations** | cPanel, Plesk, DirectAdmin, PowerDNS, Cloudflare, Bunny DNS, Let's Encrypt, mailcow, Fastly |
| **WordPress and billing** | WP Cloud, backups, themes and plugins; WHMCS, Stripe |
| **Frontend** | Vue 3, React 19, TypeScript, Inertia.js, Vuetify, Tailwind CSS, shadcn-vue |
| **Quality** | Pest, PHPUnit, Larastan / PHPStan, Playwright, GitHub Actions |
| **Infrastructure** | Linux VPS, Traefik, Docker Compose, restic, systemd |
| **Tools** | Git, Claude Code, Cursor, PhpStorm, Laravel Boost (MCP) |

## Education `[FILL IN]`

University, field, degree, years from LinkedIn.

## Courses

- 10xDevs — AI-assisted software development (2026, in progress).
- `[FILL IN]` certificates from LinkedIn, if any.

## Languages `[FILL IN]`

Polish (native), English (level from LinkedIn).

---

I consent to the processing of my personal data for the purpose of the recruitment for the position I am applying for.
