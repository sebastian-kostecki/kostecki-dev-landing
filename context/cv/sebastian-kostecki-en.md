# Sebastian Kostecki

**Backend Developer (PHP / Laravel)**
Lublin, Poland · remote / hybrid · kontakt@kostecki.dev · [kostecki.dev](https://kostecki.dev) · [linkedin.com/in/kostecki-sebastian](https://www.linkedin.com/in/kostecki-sebastian) · [github.com/sebastian-kostecki](https://github.com/sebastian-kostecki)

> Source: kostecki.dev content and `context/foundation/site-focus.md`; dates match `src/content/career.ts`. Earlier experience, education, certificates and languages: LinkedIn profile (2026-12) and the author.

## Profile

I have been writing backend code in PHP and Laravel commercially since 2022, currently at PanelAlpha: the platform API, hosting control panel and DNS integrations, WHMCS billing. I'm also responsible for the frontend in Vue 3 and TypeScript.

After hours I build three apps of my own, running on my VPS. I write code with AI agents, and the change documentation and tests are in public repositories.

## Experience

### PanelAlpha — Backend Developer
**11.2022 – present**

A platform for hosting WordPress and apps from Git on your own servers.

- Platform backend and API in Laravel.
- Integrations with hosting control panels (cPanel, Plesk, DirectAdmin), WP Cloud, DNS (PowerDNS, Cloudflare, Bunny DNS) and e-mail, SSL, backup and storage services.
- Lifecycle of WordPress and Git app instances.
- WHMCS integration and billing logic.
- Frontend of the platform and Single Server Edition in Vue 3 and TypeScript, including the migration from Vue 2.
- Contributions to the open-source **PanelAlpha Engine** (Apache 2.0), a self-hosting platform that AI agents use through MCP.
- Backend and frontend of PanelAlpha Single Server Edition, a hosting panel for your own VPS built on the Engine API.

### ModulesGarden — PHP Developer
**07–11.2022**

Five WHMCS modules (billing and automation), each written on my own: Domain Data From Plesk, Invoice Sub Status, Automated Refunds, Auto Upgrade For Early Payments, BulkUpdater. PHP, Smarty, jQuery, WHMCS SDK.

### Earlier experience
- **Teacher of religion**, Bolesław Chrobry Primary School, Lublin, 09.2016 – 08.2022
- **Teacher of philosophy and religion**, Jan III Sobieski High School, Lublin, 09.2016 – 08.2022
- **Teacher of religion**, Middle School in Żmudź, 09.2015 – 08.2016

## Apps of my own in production

**Domowy Skarbnik** · [budget.kostecki.dev](https://budget.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/household-treasurer)
A yearly household budget: plan vs actual, liquidity across accounts and term deposits, CSV/XLSX statement import from mBank and BNP Paribas. Laravel 13, PHP 8.5, PostgreSQL, Vue 3, TypeScript, Inertia. Amounts in minor units, ADRs, a CHANGELOG, Pest tests in CI.

**Root Keeper** · [genealogy.kostecki.dev](https://genealogy.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/root-keeper)
A family tree where every date has a source in a scanned record. Partial dates, relationship rules validated on the server, passkey sign-in. Laravel 13, PostgreSQL, React 19, TypeScript, Inertia. CI: lint, Larastan 7, Pest, Playwright.

**Menu Maker** · [menu.kostecki.dev](https://menu.kostecki.dev) · [GitHub](https://github.com/sebastian-kostecki/menu-maker)
A weekly meal plan from your own recipes. AI scales ingredients to the household size, and the app generates a PDF with the plan and the shopping list. Laravel 13, PostgreSQL, Vue 3, Inertia. CI: Larastan, Pest, Playwright visual tests.

All three run on my VPS: Traefik, Docker Compose, restic, systemd, Cloudflare.

## Working with AI agents

- Documentation for the agent in the repo: a domain glossary, PRD and ADRs in `context/`, rules in `CLAUDE.md`. The agent reaches the app through Laravel Boost (MCP).
- Every change has a documentation folder in the repo: usually a plan, and for larger ones also research and an implementation review.
- CI: lint, Larastan 7, Pest, Playwright.

## Skills

| | |
| --- | --- |
| **Backend** | PHP 8.x, Laravel (up to 13), REST API, MySQL, PostgreSQL, Docker |
| **Hosting integrations** | cPanel, Plesk, DirectAdmin, PowerDNS, Cloudflare, Bunny DNS, Let's Encrypt, mailcow, Fastly |
| **WordPress and billing** | WP Cloud, backups, themes and plugins; WHMCS, Stripe |
| **Frontend** | Vue 3, React 19, TypeScript, Inertia.js, Vuetify, Tailwind CSS, shadcn-vue |
| **Quality** | Pest, PHPUnit, Larastan / PHPStan, Playwright, GitHub Actions |
| **Infrastructure** | Linux VPS, Traefik, Docker Compose, restic, systemd |
| **Tools** | Git, Claude Code, Claude Design, PhpStorm, Laravel Boost (MCP) |

## Education

John Paul II Catholic University of Lublin, Theology, Master's degree, 2010 – 2015.

## Courses and certificates

- 10xDevs, Przeprogramowani: certificate 09.2025, currently in the next edition.
- AI Devs (pair programming with AI), BRAVE.courses: certificate 05.2023.

## Languages

Polish (native), English (B1).

---

I consent to the processing of my personal data for the purpose of the recruitment for the position I am applying for.
