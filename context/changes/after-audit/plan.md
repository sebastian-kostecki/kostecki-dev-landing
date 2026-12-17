# Poprawki po audycie wizualnym kostecki.dev — plan implementacji

## Overview

Wdrażamy cały audyt `context/audit-kostecki-dev.md` (4.12.2026): szybkie poprawki, średnie i „później”.
Wyjątek od „Decyzji”: rola zostaje „Backend Developer (PHP / Laravel)” (decyzja z 16.12.2026), a nie „PHP / Laravel Developer”.
Faza 9 dokłada audyt `context/audit-ui-smells-2026-12-15.md` (ozdobniki bez funkcji, przecieki z briefu w tekstach).
Sekcja „Decyzje” audytu ma pierwszeństwo przed rekomendacjami w jego dalszych sekcjach. Główny
odbiorca strony to rekruter, a klient dostaje krótką furtkę do kontaktu. Pracujemy dalej na gałęzi
`feat/backend-role`, w 9 fazach. Każda faza ma własne testy i kończy się przeglądem ręcznym.

## Current State Analysis

- **Rola.** `hero.label` = „Backend Developer / PHP · Laravel” (`src/content/en.json:84`, `pl.json:84`).
  Tę wartość czytają też: JSON-LD `jobTitle` (`src/seo/structured-data.ts:19`), nagłówek `llms.txt`
  (`src/seo/llms.ts:27`) i `/cv`.
  - „Backend Developer (PHP / Laravel)” jest w:
    - `summary.items[0]` (`:99`)
    - `meta.description` (`:4`)
    - `routes.home.description` (`:10`)
    - `routes.cv.description` (`:30`)
    - `ui.footerTagline` (`:53`)
    - `index.html:10,15,23`
    - `scripts/generate-og-image.mjs:22`
  - Karta PanelAlpha ma `projects.featured.context.role` = „Full-stack Developer” (`:375`).
  - `positioning.spec.ts:32-36` wymaga „Backend Developer”.
  - `index-html.spec.ts:41-45` wymaga, żeby meta w `index.html` były równe `pl.meta.description`.
- **Daty.** Daty startu są w `src/content/career.ts:3-6` (`modulesGarden: '2022-07'`, `panelAlpha: '2022-11'`).
  - Tokeny `{years:…}` i `{since:…}` rozwija `src/composables/useDuration.ts:31-49`.
  - Karta PanelAlpha pokazuje sam staż „4 lata” (`:376`).
  - ModulesGarden na stronie głównej nie ma dat, bo tryb `compact` ukrywa okres (`src/components/ui/CommercialProjectGroup.vue:32-39`, `HomeView.vue:63`).
- **„At a glance”.** Wiersze są w `summary.items` (`:96-122`), renderuje je `SummaryPanel.vue`.
  - Rola musi zostać na indeksie 0 (`positioning.spec.ts:33`).
  - Lublin pojawia się tylko w ostatnim akapicie „O mnie” (`:143`).
- **CV.** Strona `/cv` do druku istnieje, ale jest wyłączona (`cv.href` = `""` w `:125`; `src/router/routes.ts:16,23`).
  - Test `routes.spec.ts:20-21` pilnuje, żeby była ukryta.
  - Szkic `context/cv/sebastian-kostecki-pl.md` jest nieaktualny: ModulesGarden od 11.2022, PanelAlpha od 05.2023, „dwa produkty”, pola `[UZUPEŁNIJ]`.
  - Wersji EN nie ma. W `public/` nie ma żadnego PDF-a.
- **System wizualny.** Tokeny są w `src/assets/main.css:3-24` (`--color-primary: #e63946`, `--color-primary-glow: #ff6b75`; `--color-accent*` są nieużywane).
  - Przyciski mają wspólne `.btn-primary` i `.btn-secondary` (`main.css:137-143`).
  - Aktywny język ma własne `bg-primary` (`LanguageSwitcher.vue:22`).
  - Linki tekstowe i etykiety to powtarzane klasy inline. Czerwień występuje około 76 razy w 18 komponentach, a wspólnej klasy linku nie ma.
- **Siatka.** Są dwa wzorce kontenera.
  - Header, hero, stopka, `/projects` i `/skills`: padding wewnątrz `max-w-6xl` (`SiteHeader.vue:71`, `HomeView.vue:29`, `SiteFooter.vue:12`).
  - Sekcje strony głównej od „O mnie”: padding na zewnętrznym `<section>` (`HomeView.vue:36,54,70`, `AiWorkflowSection.vue:31`, `CollaborationSection.vue:13`).
  - Stąd różnica 32 px przy `lg`. Utility `.container` (`main.css:133`) jest nieużywana.
- **Numeracja.** Etykiety sekcji to ciągi `index` w JSON:
  - „01 / About”, „02 / Experience”, „AI / Workflow”, „03 / Own products”, „04 / Work with me”
  - na podstronach: „01 / Projects”, „02 / Personal projects”, „03 / Skills”, „04 / Contact” (dwa razy „04”)
  - Numery kart są liczone w kodzie: `ProjectsView.vue:19-21,60` (karty od 04) i `CommercialProjectGroup.vue:15-17`.
- **Mały tekst.** `text-[10px]`, `text-[11px]` i `text-xs` z rozstrzeleniem 0,15–0,3 em występują w około 25 miejscach, m.in.:
  - `HeroIntro.vue:12`, `SectionHeading.vue:19`
  - tagi w `ProductTeaser.vue:46`, `ProjectCard.vue:57`, `SkillCompetencyCard.vue:21`
- **Obszary klikania.** Linki `font-mono text-xs` bez paddingu mają 16–18 px wysokości: `AiWorkflowSection.vue:62,85,105,129`, `ProductTeaser.vue:57,67`, `ProjectCard.vue:72,82`, `PanelAlphaFeature.vue:98`.
- **Siatki z osieroconymi kartami:**
  - `AiWorkflowSection.vue:75` (5 kart w 2 kolumnach)
  - `SkillsView.vue:31` (7 kafli w 3 i 2 kolumnach)
  - `SkillsView.vue:45` (7 grup w 2 kolumnach)
  - `CommercialProjectGroup.vue:63` (5 modułów w 2 kolumnach)
  - `ProjectsView.vue:55` (3 karty w 2 kolumnach przy `sm`)
- **Kolejność na stronie głównej** (`HomeView.vue`): Hero, O mnie (ze zdjęciem), Doświadczenie, sekcja AI, Własne produkty, Współpraca.
  - Sekcja AI ma studium przypadku, listę 5 change folderów, licznik i 4 kroki.
  - Lista change folderów jest pod kluczem `aiWorkflow.proof`. Czytają go `ai-proof.spec.ts` i `scripts/lib/archive-count.mjs:35-36`.
- **Współpraca.** Dwie usługi plus CTA.
  - `collaboration.spec.ts:18-25` wymaga 2–3 usług.
  - Menu mobilne (`SiteHeader.vue:127-157`) nie ma przycisku kontaktu.
- **Logo.** Tekst `</>` w `SiteHeader.vue:73-77`, ścieżka `</>` w `public/favicon.svg` i w `scripts/generate-og-image.mjs:12-20`.
  - Specyfikacja `docs/superpowers/specs/2026-05-31-brand-mark-design.md` (chevrony) nigdy nie została wdrożona.
- **Język.** `useLocale.ts` wybiera język z localStorage, a jeśli go tam nie ma, z języka przeglądarki.
  - Prerender (`scripts/prerender.mjs`) renderuje każdą trasę raz, po polsku. `llms.txt` powstaje ze słownika EN.
  - Nie ma `hreflang` ani adresów `/en/`.
  - Klient startuje przez `createApp` (`src/main.ts:11`), bez hydracji.
  - nginx serwuje `$uri/index.html` (`docker/nginx.conf:27`).
- **Testy.** Vitest działa w środowisku `node` i sprawdza treść, SEO i routing. Playwright nie jest zainstalowany.
  - CI (`.github/workflows/build-site.yml`) uruchamia build, a potem `pnpm test`.

## Desired End State

Strona w PL (`/…`) i EN (`/en/…`) wygląda tak:

- Wszędzie rola „Backend Developer (PHP / Laravel)” (etykieta hero: „Backend Developer / PHP · Laravel”) z hasłem „backends that run in production”.
- Przy obu pracodawcach są daty.
- „At a glance” ma lokalizację, tryb pracy i zdjęcie.
- Obok „Porozmawiajmy” jest przycisk „CV (PDF)”, który pobiera PDF w języku strony.
- Przyciski mają kontrast co najmniej 4,5:1. Header, sekcje i stopka zaczynają się w tej samej kolumnie.
- Etykiety są bez numerów, tekst ma minimum 12 px, a każdy link i przycisk ma co najmniej 24 px wysokości.
- Czerwień jest tylko na przyciskach, zdjęciu i 1–2 wyróżnieniach na ekran.
- Kolejność na stronie głównej: Hero, O mnie, Doświadczenie (z miejscem na rekomendację), Własne produkty, skrócona sekcja AI z linkiem do `/workflow`, jednozdaniowa „Współpraca”.
- W headerze, favicon i obrazie OG jest znak SK.
- `/contact` podpowiada, co napisać.
- Każda strona ma `hreflang` pl/en/x-default i kanoniczny adres we własnym języku, a sitemap wymienia obie wersje.
- Bez ozdobników bez funkcji: hover tylko na linkach, bez etykiet powtarzających H2, bez numerów w menu, bez siatki, poświat i skanlinii; `/skills` i listy bez kart (faza 9).

Weryfikacja: `pnpm test`, `pnpm lint`, `pnpm type-check`, `pnpm build` i `pnpm test:e2e` są zielone. Testy Playwright mierzą wyrównanie, kontrast, obszary klikania, rozmiar tekstu, czerwień na ekran i adresy PL/EN.

### Key Discoveries:

- Etykieta hero zasila JSON-LD, `llms.txt` i `/cv`, więc zmiana roli w JSON przechodzi do SEO bez dodatkowego kodu (`structured-data.ts:19`, `llms.ts:27`).
- Hover `.btn-primary` to `#ff6b75` z białym tekstem (`main.css:138`). Kontrast wynosi około 2,8:1, czyli też za mało. Audyt mierzył tylko stan spoczynkowy.
- Lista change folderów może zostać pod `aiWorkflow.proof` i renderować się na `/workflow`. Wtedy `fetch-archive-count.mjs`, `archive-count.spec.ts` i `ai-proof.spec.ts` zostają bez zmian (`scripts/lib/archive-count.mjs:33-36`; brak klucza dałby po cichu `[]`).
- Trasy prerenderu, sitemapa i `llms.txt` pochodzą z `staticRoutes` (`src/router/routes.ts:30-34`). Nowa trasa `/workflow` i trasy `/en/…` trafią tam automatycznie, jeśli będą w `namedRoutes`.
- nginx obsłuży `/en/projects` przez `try_files $uri/index.html`, więc konfiguracji serwera nie zmieniamy.
- Język jest singletonem modułu (`useLocale.ts:16`), a prerender renderuje trasy po kolei. Ustawienie języka przed `renderToString` wystarczy, żeby każda strona miała właściwy słownik.
- W tokenach `{years:…}` i `{since:…}` nie ma formatu zakresu dat. „11.2022 – obecnie” wymaga nowego tokenu, żeby data nie była literałem w dwóch JSON-ach.

## What We're NOT Doing

- Nie zmieniamy roli. „Backend Developer (PHP / Laravel)” zostaje na stronie, w meta i na obrazie OG (decyzja z 16.12.2026).
- Nie zmieniamy fontów nagłówków. Monospace zostaje zgodnie z decyzją audytu.
- Nie zmieniamy palety ani ciemnego motywu. Dochodzi tylko ciemniejsza czerwień dla tła przycisków.
- Nie publikujemy `/cv`. `cv.href` zostaje pusty, a CV to osobny, ręcznie utrzymywany dokument z PDF-ami.
- Nie generujemy PDF-ów przy buildzie (bez Chromium w buildzie strony).
- Nie przekierowujemy automatycznie według języka przeglądarki. `/` jest zawsze po polsku, a przełącznik prowadzi do `/en/…`.
- Nie robimy angielskiej strony 404. Nieznany adres pod `/en/` dostaje polski `404.html`, bo nginx ma jedną `error_page`.
- Nie robimy formularza kontaktowego na `/contact`, tylko listę „co warto podać”.
- Nie dodajemy opinii klientów, nazw firm ani wyników biznesowych poza jedną rekomendacją przełożonego.
- Nie wymieniamy zrzutu Domowego Skarbnika z mieszanym językiem interfejsu.
- Nie zmieniamy profilu LinkedIn ani GitHub w kodzie. To kroki ręczne Sebastiana z checklisty w fazie 7.
- Nie odświeżamy nieaktualnego `src/generated/archive.fallback.json` (121 zmian, dwa repozytoria). To osobny temat.
- Nie wdrażamy specyfikacji znaku z chevronami z 05.2026. Zastępuje ją monogram SK.

## Implementation Approach

Najpierw narzędzia (Playwright) i zapis decyzji, potem treść, bo zmienia długość tekstów, na których
mierzymy układ. Dalej system wizualny przez wspólne klasy (`.site-container`, `.eyebrow`,
`.link-inline`, `.btn-*`), bo zmiana czerwieni, rozmiaru i obszaru klikania w jednym miejscu jest
tańsza i łatwiejsza do przetestowania niż w 18 komponentach. Ograniczenie czerwieni idzie osobno, po
wprowadzeniu wspólnych klas. Struktura strony głównej i nowa podstrona wchodzą przed znakiem SK i CV,
bo nie zależą od materiałów od Sebastiana. Adresy PL/EN są ostatnie zgodnie z decyzją „po poprawkach
wizualnych”. Ta faza zmienia każdy link wewnętrzny, więc lepiej, żeby trafiła na ustabilizowane
komponenty.

Materiały od Sebastiana (stanowisko z umowy, zrzut Root Keepera, PDF-y CV, rekomendacja) to kroki
ręczne, które blokują tylko swój krok. Rekomendacja i przycisk CV mają wyłącznik w treści: puste pole
ukrywa element, tak jak dziś `cv.href`.

Tam, gdzie zmienia się wymaganie, poprawiamy asercje testów: rola, liczba usług we „Współpracy”,
wyjątek „full-stack”. Zawsze najpierw czerwony test z nowym wymaganiem, potem zmiana.

## Critical Implementation Details

**Kolejność w fazie 8.** `useLocale` ustawia język z adresu w `router.beforeEach`, przed renderem
widoku. Prerender wywołuje `render(path)` po kolei, a język jest singletonem, więc `render` musi
ustawić język przed `renderToString`. Inaczej strona `/en/…` wyrenderuje się z polskim słownikiem
z poprzedniej iteracji.

**Kontrast hovera.** Stan `hover` przycisku też musi mieć co najmniej 4,5:1 z białym. Hover nie może
już rozjaśniać do `#ff6b75`, tylko przyciemnia tło (np. około `#c02834`). Test Playwright sprawdza
oba stany.

## Faza 1: Fundament i Playwright

### Overview

Zapisujemy decyzje audytu w dokumencie fundamentowym i stawiamy Playwright, żeby kolejne fazy
mierzyły to, co audyt mierzył w przeglądarce.

### Changes Required:

#### 1. Audyt i folder zmiany w repo

**File**: `context/audit-kostecki-dev.md`, `context/changes/after-audit/*`

**Intent**: Commitujemy audyt jako źródło decyzji. Plik `context/audit-kostecki-dev.md:Zone.Identifier` (artefakt Windows) usuwamy, nie commitujemy go.

**Contract**: Audyt pod obecną ścieżką, bez zmian treści.

#### 2. Rewizja dokumentu fundamentowego

**File**: `context/foundation/site-focus.md`

**Intent**: Decyzje audytu stają się obowiązującymi zasadami treści, żeby kolejne zmiany ich nie odwróciły.

**Contract**:
- Nowe wiersze w p. 4:
  - główny odbiorca: rekruter
  - rola „Backend Developer (PHP / Laravel)” z hasłem: potwierdzenie decyzji z 2026-11-30 (16.12.2026)
  - zdjęcie w hero, w karcie „W skrócie”
  - znak SK
  - sekcja AI skrócona, a lista zmian na `/workflow`
  - „Współpraca” jako jedno zdanie
  - CV jako PDF EN/PL z osobnego dokumentu
  - etykiety sekcji bez numerów
  - czerwień ograniczona
  - adresy PL w root i EN pod `/en/`
- Odwołania w p. 4:
  - przekreślone „Zdjęcie w sekcji O mnie”
- P. 5 z nową kolejnością sekcji.
- P. 8: zasada „Design tokens bez zmian” zastąpiona zasadą „tokeny zmieniają się tylko przez decyzję zapisaną w tym dokumencie”.
- Wpis 2026-12-04 w dzienniku rewizji (p. 11).
- W `docs/superpowers/specs/2026-05-31-brand-mark-design.md` nagłówek „Superseded 2026-12-04: monogram SK, zob. site-focus.md”.

#### 3. Playwright

**File**: `package.json`, `playwright.config.ts`, `e2e/smoke.spec.ts`, `tsconfig.*`, `eslint.config.ts`, `.gitignore`

**Intent**: E2E na zbudowanej stronie, bo prerenderowany HTML jest tym, co dostaje rekruter i crawler. Jeden test startowy przed testami właściwymi. Do tego można użyć `/10x-e2e-setup`.

**Contract**:
- Zależność `@playwright/test` i skrypt `test:e2e` (`playwright test`).
- `webServer`: `pnpm preview` na `dist/`. Port i adres ustala konfiguracja.
- Dwa projekty Chromium: `desktop` (1440×900) i `mobile` (375×812).
- Testy w `e2e/`, poza `include` Vitest. Pliki `e2e/` są objęte type-check i lintem.
- `e2e/smoke.spec.ts`: `/` ma `h1` z imieniem i nie ma błędów w konsoli.
- Raporty i wyniki Playwright w `.gitignore`.

#### 4. Krok w CI

**File**: `.github/workflows/build-site.yml`

**Intent**: Testy E2E chronią przed regresją na każdym PR i przed publikacją.

**Contract**: Po kroku „Test” są dwa kroki: instalacja przeglądarki (`pnpm exec playwright install --with-deps chromium`) i `pnpm test:e2e`. Upadek E2E blokuje upload i publikację.

### Success Criteria:

#### Automated Verification:

- Testy jednostkowe przechodzą: `pnpm test`
- Type-check i lint przechodzą: `pnpm type-check && pnpm lint`
- Build przechodzi: `pnpm build`
- Test startowy E2E przechodzi na desktop i mobile: `pnpm test:e2e`

#### Manual Verification:

- `site-focus.md` po rewizji nie zawiera sprzecznych decyzji (rola, zdjęcie, tokeny)
- Workflow CI na PR pokazuje krok E2E i jest zielony

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 2: Rola, daty i fakty dla rekrutera

### Overview

Jedna rola we wszystkich miejscach. Daty przy obu pracodawcach. Lokalizacja w „At a glance”. Angielski podpis przy polskich nazwach produktów.

### Changes Required:

#### 1. Czerwone testy z nowym wymaganiem

**File**: nowy `src/content/__tests__/recruiter-facts.spec.ts`; `src/content/__tests__/positioning.spec.ts` bez zmian

**Intent**: Nowe fakty dla rekrutera są zapisane w testach przed zmianą treści. Rola się nie zmienia, więc jej asercje zostają.

**Contract**:
- Asercje roli w `positioning.spec.ts` zostają bez zmian: rola „Backend Developer (PHP / Laravel)” (decyzja z 16.12.2026).
- Wyjątek dla „full-stack” zostaje tylko wtedy, gdy stanowisko z umowy go zawiera.
- `recruiter-facts.spec.ts`:
  - w `summary.items` jest wiersz z lokalizacją, a `items[0]` nadal jest rolą
  - karta PanelAlpha ma `period` z tokenem zakresu
  - `commercialGroup.context.period` = `07–11.2022`
  - każdy produkt z polską nazwą ma w EN niepusty `nameGloss`

#### 2. Token zakresu dat

**File**: `src/composables/useDuration.ts`, `src/composables/__tests__/useDuration.spec.ts`

**Intent**: „11.2022 – obecnie” / „11.2022 – present” liczone z `career.ts`, bez literału daty w JSON.

**Contract**: Nowa forma tokenu `{from:key}` daje `MM.YYYY – obecnie` (PL) lub `MM.YYYY – present` (EN). Regex `TOKEN` obejmuje `from`. Testy obejmują obie wersje językowe.

#### 3. Treść PL/EN

**File**: `src/content/pl.json`, `src/content/en.json`, `src/types/content.ts`

**Intent**: Daty, lokalizacja i podpisy nazw zgodne z decyzjami audytu. Rola zostaje bez zmian.

**Contract**:
- `hero.label`, `summary.items[0]`, `meta.description`, `routes.*.description` i `ui.footerTagline` bez zmian, bo już mają rolę „Backend Developer (PHP / Laravel)”.
- `projects.featured.context.period` = `{from:panelAlpha}`.
- `projects.featured.context.role` = stanowisko z umowy (krok ręczny 4).
- Nowy wiersz `summary.items` po „Doświadczenie”:
  - PL: „Lokalizacja” → „Lublin, Polska · zdalnie / hybrydowo”
  - EN: „Location” → „Lublin, Poland · remote / hybrid”
- Nowe opcjonalne pole `nameGloss?: string` w typie projektu osobistego:
  - wypełnione w EN dla Domowego Skarbnika („household budget app”), Nawigatora dnia i Rozgadanej Jany (podpis z obecnego `subtitle`)
  - w PL puste lub pominięte
  - parzystość kluczy w `locales.spec.ts` musi to dopuszczać; jeśli test wymaga identycznych kluczy, w PL zostaje `""`

#### 4. Stanowisko z umowy (krok ręczny)

**File**: `src/content/{pl,en}.json` (`projects.featured.context.role`)

**Intent**: Sebastian podaje stanowisko z umowy, a my wpisujemy je na kartę PanelAlpha.

**Contract**: Do czasu podania stanowiska zostaje obecna wartość, a krok w Progress pozostaje otwarty.

#### 5. Daty ModulesGarden na stronie głównej

**File**: `src/components/ui/CommercialProjectGroup.vue`

**Intent**: Tryb `compact` też pokazuje okres, bo rekruter czyta oś czasu na stronie głównej.

**Contract**: W trybie `compact` widoczny jest `context.period`. Pracodawca i rola mogą zostać ukryte.

#### 6. Podpis nazwy produktu

**File**: `src/components/ui/ProductTeaser.vue`, `FeaturedProjectCard.vue`, `ProjectCard.vue`

**Intent**: Angielski czytelnik wie, czym jest „Domowy Skarbnik”.

**Contract**: Jeśli `nameGloss` jest niepusty, pod tytułem pojawia się krótki podpis w kolorze `muted-foreground`.

#### 7. Meta, OG i `index.html`

**File**: `index.html`, `scripts/generate-og-image.mjs`, `public/og-image.png`

**Intent**: Podgląd linku w komunikatorach i na LinkedInie mówi to samo co strona.

**Contract**: Bez zmian w tej fazie. `index.html`, meta i obraz OG mają już rolę „Backend Developer (PHP / Laravel)” (commit `8961571`). Obraz OG odświeża faza 6 razem ze znakiem SK.

### Success Criteria:

#### Automated Verification:

- Nowe testy treści przechodzą, a `positioning.spec.ts` bez zmian nadal przechodzi: `pnpm test`
- Type-check i lint przechodzą: `pnpm type-check && pnpm lint`
- Build przechodzi: `pnpm build`
- E2E: na `/` przy 375 px etykieta hero „Backend Developer / PHP · Laravel” mieści się w jednej linii: `pnpm test:e2e`

#### Manual Verification:

- Stanowisko z umowy wpisane na karcie PanelAlpha w PL i EN
- Karta PanelAlpha pokazuje „11.2022 – obecnie”, a ModulesGarden na stronie głównej „07–11.2022”
- „At a glance” pokazuje lokalizację i tryb pracy w obu językach

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 3: Spójność i dostępność

### Overview

Kontrast przycisków, jeden kontener, etykiety bez numerów, minimum 12 px, obszar klikania minimum 24 px, jeden styl linków i siatki bez osieroconych kart. Wszystko przez wspólne klasy w `main.css`.

### Changes Required:

#### 1. Czerwone testy E2E

**File**: `e2e/consistency.spec.ts`

**Intent**: Każdy pomiar audytu staje się asercją, zanim zmienimy style.

**Contract**:
- **Kontrast.** Przy 1440 px na `/`, `/projects` i `/contact` każdy `.btn-primary` i aktywny przycisk języka ma kontrast tekstu do tła ≥ 4,5:1, w spoczynku i po `hover`. Kontrast liczony wzorem WCAG 2.x z obliczonych stylów.
- **Wyrównanie.** Przy 1440 px lewa krawędź treści w headerze (znak), H1, nagłówkach sekcji `/` i stopce jest równa z tolerancją ±1 px. To samo na `/projects` i `/skills`.
- **Obszary klikania.** Przy 375 px każdy widoczny `a` i `button` na `/`, `/projects`, `/skills` i `/contact` ma wysokość ≥ 24 px.
- **Rozmiar tekstu.** Przy 375 px żaden widoczny element tekstowy na tych stronach nie ma `font-size` < 12 px.
- **Etykiety.** Etykiety sekcji (`[data-section-label]`) nie zaczynają się od cyfry.
- **Siatki.** W siatkach z listy audytu ostatnia karta kończy się na prawej krawędzi siatki: `/skills` przy `sm` i `lg`, moduły WHMCS na `/projects` przy `md`, pozostałe projekty na `/projects` przy `sm`.

#### 2. Tokeny i przyciski

**File**: `src/assets/main.css`, `src/components/ui/LanguageSwitcher.vue`

**Intent**: Tło przycisków ma kontrast AA. Linki na ciemnym tle mogą zostać w `#e63946`, bo mają 4,69:1.

**Contract**:
- Nowy token `--color-primary-strong: #d62f3d` i ciemniejszy token hover (np. `--color-primary-strong-hover`) z kontrastem ≥ 4,5:1 z białym.
- `.btn-primary` używa obu tokenów.
- Aktywny przycisk w `LanguageSwitcher` korzysta z tego samego tła.
- Nieużywane `--color-accent` i `--color-accent-hover` usunięte.

#### 3. Jeden kontener

**File**: `src/assets/main.css`, `SiteHeader.vue`, `SiteFooter.vue`, `HomeView.vue`, `AiWorkflowSection.vue`, `CollaborationSection.vue`, `ProjectsView.vue`, `SkillsView.vue`

**Intent**: Header, hero, sekcje i stopka zaczynają się w tej samej kolumnie.

**Contract**:
- Utility `.site-container` = `mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8` zastępuje nieużywane `.container`. Nazwa nie może kolidować z wbudowanym `container` Tailwinda.
- Zewnętrzne `<section>` mają tylko padding pionowy.
- Menu mobilne (`SiteHeader.vue:129`) też używa `.site-container`.
- Węższe strony (`ContactView` `max-w-3xl`, `CvView` `max-w-4xl`) mogą zachować swoją szerokość, ale mają ten sam padding poziomy.

#### 4. Etykiety bez numerów

**File**: `src/content/{pl,en}.json`, `src/components/ui/SectionHeading.vue`, `ProjectsView.vue`, `CommercialProjectGroup.vue`

**Intent**: Numeracja nie psuje się przy zmianie kolejności sekcji.

**Contract**:
- Pola `index` sekcji to słowo bez numeru, np. „About”, „Doświadczenie”. Jeśli etykieta powtarza tytuł sekcji, wybieramy krótszą etykietę kategorii.
- `SectionHeading` dodaje `data-section-label`.
- Numery kart w `/projects` (`ProjectsView.vue:19-21,60`) i modułów WHMCS (`CommercialProjectGroup.vue:15-17`) usunięte.
- Numery kroków w sekcji AI zostają, bo to uporządkowany proces.
- Numery w nawigacji usuwa faza 9.3 (decyzja z 15.12.2026), tak samo jak etykiety powtarzające H2.

#### 5. Mały tekst i etykiety

**File**: `src/assets/main.css` oraz komponenty z `text-[10px]`, `text-[11px]` i `tracking-[0.15–0.3em]`

**Intent**: Minimum 12 px i rozstrzelenie około 0,1 em.

**Contract**:
- Utility `.eyebrow` = `font-mono text-xs tracking-[0.1em] uppercase`. Kolor ustala faza 4, tu zostaje obecny.
- `.eyebrow` zastępuje wszystkie etykiety z rozstrzeleniem: `HeroIntro`, `SectionHeading`, `SummaryPanel`, `AiWorkflowSection`, `PanelAlphaFeature`, `CommercialProjectGroup`, `CommercialProjectItem`, `FeaturedProjectCard`, `ProductTeaser`, `ProjectCard`, `CvView`, `.cv-heading`.
- Tagi i drobne napisy (`text-[10px]` i `text-[11px]`) → `text-xs`.

#### 6. Linki z obszarem klikania i jeden styl

**File**: `src/assets/main.css`, `AiWorkflowSection.vue`, `ProductTeaser.vue`, `ProjectCard.vue`, `PanelAlphaFeature.vue`, `SummaryPanel.vue`, `SiteFooter.vue`, `LanguageSwitcher.vue`, `SiteHeader.vue`

**Intent**: Jeden wzór linku wychodzącego z wysokością co najmniej 24 px.

**Contract**:
- Utility `.link-inline` = obecny wzór `inline-flex items-center gap-1.5 font-mono text-xs font-medium` z `min-h-6` (24 px) i obecnym kolorem.
- „Live demo” i „Source” na `/projects` mają ten sam styl.
- Przełącznik języka, przycisk CV w headerze i hamburger mają co najmniej 24 px (hamburger zostaje 36 px).

#### 7. Siatki bez osieroconych kart

**File**: `src/assets/main.css`, `SkillsView.vue`, `CommercialProjectGroup.vue`, `ProjectsView.vue`, `AiWorkflowSection.vue`

**Intent**: Liczba kart pasuje do siatki albo ostatnia karta zajmuje całą szerokość.

**Contract**: Reguła CSS dla siatek 2- i 3-kolumnowych, w której ostatnia karta bez pary rozciąga się na pełny wiersz przy danym breakpoincie. Implementujący wybiera mechanizm, np. utility z `:last-child:nth-child(…)` per breakpoint.

**Uwaga**: siatki `/skills` i moduły WHMCS faza 9.5 zamienia na listy. Jeśli faza 9 jest blisko, wystarczy reguła dla pozostałych siatek.

### Success Criteria:

#### Automated Verification:

- Testy spójności E2E przechodzą (wcześniej czerwone): `pnpm test:e2e`
- Testy jednostkowe, type-check i lint przechodzą: `pnpm test && pnpm type-check && pnpm lint`
- Build przechodzi: `pnpm build`

#### Manual Verification:

- Przy 1440 px, 768 px i 375 px strona wygląda spójnie, bez rozjechanych kart i ucięć
- Fokus klawiatury nadal widoczny na przyciskach i linkach

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 4: Mniej czerwieni

### Overview

Czerwień tylko dla przycisków, zdjęcia i 1–2 wyróżnień na ekran, żeby CTA się odcinały.

### Changes Required:

#### 1. Czerwony test E2E

**File**: `e2e/accent-budget.spec.ts`

**Intent**: Zasada „1–2 wyróżnienia na ekran” jest mierzalna i nie wraca po cichu.

**Contract**:
- Na `/` (1440 i 375), `/projects`, `/skills` i `/contact` widoczne elementy, których obliczony `color`, `background-color` lub `border-color` to czerwień z tokenów (`primary`, `primary-glow`, `primary-strong`), liczymy w pasach o wysokości ekranu.
- Pomijamy: `.btn-primary`, elementy w obrębie zdjęcia, fokus i zaznaczenie tekstu.
- W każdym pasie mogą być najwyżej 2 takie elementy.

#### 2. Etykiety, linki i ikony neutralne

**File**: `src/assets/main.css` (`.eyebrow`, `.link-inline`, `.panel`, `.gradient-hero`, `.rule-accent`) oraz komponenty z listy w „Current State Analysis”

**Intent**: Etykiety i linki w bieli lub szarości, przygaszona poświata, czytelne ikony umiejętności.

**Contract**:
- Kolory klas:
  - `.eyebrow` w `muted-foreground`
  - `.link-inline` w `foreground` z podkreśleniem (`decoration-foreground/30`); `hover` może przejść w czerwień
  - `.rule-accent` neutralna
- Separatory `/` w kartach neutralne.
- `SkillBadge` i `SocialLinkRow` z ikoną w `foreground` na tle `secondary`.
- `.gradient-hero` z czerwienią przygaszoną do około 1/3 obecnej intensywności, a domieszka czerwieni w `.panel` ograniczona.
- Czerwień zostaje w:
  - `.btn-primary` i fokusie
  - zdjęciu z ramką
  - akcencie w hero (`text-gradient`; w fazie 9.4 płaski `text-primary`)
  - aktywnym wskaźniku nawigacji
  - jednym wyróżnieniu na sekcję, jeśli test na to pozwala (np. licznik archiwum)

### Success Criteria:

#### Automated Verification:

- Test budżetu czerwieni przechodzi (wcześniej czerwony): `pnpm test:e2e`
- Testy spójności z fazy 3 nadal przechodzą (kontrast linków ≥ 4,5:1 po zmianie koloru): `pnpm test:e2e`
- Testy jednostkowe, type-check, lint i build przechodzą: `pnpm test && pnpm type-check && pnpm lint && pnpm build`

#### Manual Verification:

- Strona nadal wygląda „developersko” (ciemne tło, mono, czerwony akcent), a CTA wyraźnie się odcinają
- Ikony na `/skills` są czytelne

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 5: Struktura strony głównej

### Overview

Projekty przed sekcją AI, skrócona sekcja AI, nowa podstrona `/workflow`, jednozdaniowa „Współpraca”, zdjęcie w karcie „At a glance”, przycisk kontaktu w menu mobilnym i nowa miniatura Root Keepera.

### Changes Required:

#### 1. Czerwone testy

**File**: `e2e/home-structure.spec.ts`, `src/router/__tests__/routes.spec.ts`, `src/content/__tests__/collaboration.spec.ts`

**Intent**: Nowa kolejność, nowa trasa i nowe wymaganie dla „Współpracy” są zapisane w testach przed zmianą.

**Contract**:
- **E2E.** Na `/` nagłówki sekcji idą w kolejności: O mnie, Doświadczenie, Własne produkty, AI, Współpraca. Sekcja AI nie zawiera listy change folderów i linkuje do `/workflow`. Na `/workflow` jest 5 linków do folderów i licznik archiwum. Przy 375 px menu mobilne ma link do `/contact` w formie przycisku. W karcie „At a glance” jest `img` zdjęcia, a w sekcji „O mnie” go nie ma.
- **`routes.spec`.** Trasa `workflow` istnieje i jest w `staticRoutes`.
- **`collaboration.spec`.** Wymaganie się zmieniło: sekcja ma jedno zdanie (`sentence`) i `cta.href === '/contact'`. Zakaz słów hostingowych zostaje. Asercje o 2–3 usługach usunięte.

#### 2. Kolejność i skrócona sekcja AI

**File**: `src/views/HomeView.vue`, `src/components/ui/AiWorkflowSection.vue`, `src/content/{pl,en}.json`

**Intent**: Rekruter widzi działające produkty przed metodologią. W sekcji AI zostają studium przypadku, licznik i 4 filary.

**Contract**:
- Kolejność w `HomeView`: Hero, O mnie, Doświadczenie, Własne produkty, `AiWorkflowSection`, `CollaborationSection`.
- `AiWorkflowSection` renderuje studium przypadku, licznik z linkami do archiwów, 4 kroki, `closing` (usuwa go faza 9.6) i link do `/workflow`. Nowy klucz `aiWorkflow.moreLink` z etykietą.
- Lista `aiWorkflow.proof.items` nie jest renderowana na stronie głównej. Dane zostają pod tym samym kluczem.

#### 3. Podstrona `/workflow`

**File**: `src/views/WorkflowView.vue`, `src/router/routes.ts`, `src/content/{pl,en}.json`, `src/types/content.ts`

**Intent**: Pełna lista change folderów dla tech leada, który chce zajrzeć głębiej.

**Contract**:
- Trasa `{ path: '/workflow', name: 'workflow' }`. `RouteName` rozszerzony.
- `routes.workflow.{title, description}` w obu językach.
- Widok: `SectionHeading`, `aiWorkflow.proof.lead`, 5 kart z siatką bez sieroty (faza 3), licznik i `archiveLinks`.
- Trasa trafia do prerenderu, sitemapy i `llms.txt` przez `staticRoutes`. Nie ma jej w głównej nawigacji.

#### 4. „Współpraca” jako jedno zdanie

**File**: `src/components/ui/CollaborationSection.vue`, `src/content/{pl,en}.json`, `src/types/content.ts`

**Intent**: Furtka dla klienta: jedno zdanie i link do kontaktu.

**Contract**:
- `collaboration` = `{ index, title, sentence, cta }`. `subtitle` i `services` usunięte.
- Zdanie mówi, w czym można pomóc, i podaje czas odpowiedzi („zwykle odpisuję w ciągu dnia”). Bez „po godzinach” i bez słów hostingowych.
- Kotwica `COLLABORATION_ANCHOR` zostaje.

#### 5. Zdjęcie w karcie „At a glance”

**File**: `src/components/ui/SummaryPanel.vue`, `src/views/HomeView.vue`, `src/components/hero/DuotonePhoto.vue`

**Intent**: Twarz w hero. Czerwona nakładka zostaje zgodnie z decyzją.

**Contract**:
- `SummaryPanel` pokazuje małe zdjęcie (`DuotonePhoto`, kwadrat około 72–96 px) obok tytułu karty, z `alt` z `ui.photoAlt` i bez lazy loadingu, bo jest nad zgięciem.
- Sekcja „O mnie” bez zdjęcia: tekst na pełną szerokość albo w kolumnie 8/12. Układ wybiera implementujący.

#### 6. Kontakt w menu mobilnym

**File**: `src/components/layout/SiteHeader.vue`, `src/content/{pl,en}.json`

**Intent**: Krótsza droga do wiadomości na telefonie.

**Contract**: W rzędzie pod linkami menu mobilnego jest przycisk `.btn-primary` (wersja kompaktowa, wysokość ≥ 24 px) do `/contact`, z etykietą `ui.contactCta`.

#### 7. Miniatura Root Keepera (krok ręczny)

**File**: `public/assets/projects/root-keeper.webp`, `src/content/{pl,en}.json` (`imageAlt`)

**Intent**: Kadr 16:9 pokazuje drzewo z kilkoma osobami albo kartę osoby ze źródłami, a nie pusty ekran.

**Contract**:
- Sebastian dostarcza zrzut. Plik ma 16:9, WebP, szerokość ≥ 1200 px.
- `imageAlt` w obu językach opisuje nowy kadr.
- Do czasu dostarczenia zrzutu zostaje obecny plik, a krok jest otwarty.

### Success Criteria:

#### Automated Verification:

- Testy struktury E2E przechodzą (wcześniej czerwone): `pnpm test:e2e`
- Testy jednostkowe przechodzą, w tym `routes`, `collaboration` i `ai-proof` (bez zmian): `pnpm test`
- Type-check, lint i build przechodzą, a `dist/workflow/index.html` istnieje: `pnpm type-check && pnpm lint && pnpm build && test -s dist/workflow/index.html`

#### Manual Verification:

- Nowa miniatura Root Keepera wgrana i czytelna w kadrze 16:9
- Na telefonie (375 px) produkty pojawiają się wyraźnie wcześniej niż na 10. ekranie; liczba ekranów zapisana w notatce fazy
- Zdjęcie w karcie „At a glance” wygląda dobrze przy 1440, 768 i 375 px

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 6: Znak SK

### Overview

Monogram SK bez nawiasów zastępuje `</>` w headerze, favicon i obrazie OG. W stopce pojawia się ten sam znak.

### Changes Required:

#### 1. Czerwony test

**File**: `src/__tests__/brand-mark.spec.ts`

**Intent**: Jedno źródło geometrii znaku, bez rozjazdu między headerem, favicon i OG.

**Contract**:
- Dane ścieżki SVG w `src/brand/mark.ts` są równe ścieżce w `public/favicon.svg` i w znaku w `scripts/generate-og-image.mjs`.
- W `SiteHeader.vue`, `public/favicon.svg` i generatorze OG nie ma tekstu ani ścieżki `</>`.

#### 2. Znak

**File**: `src/brand/mark.ts`, `src/components/ui/BrandMark.vue`, `SiteHeader.vue`, `SiteFooter.vue`

**Intent**: Litery „SK” jako ścieżki SVG, a nie tekst z fontem, żeby favicon i OG nie zależały od fontów.

**Contract**:
- `mark.ts` eksportuje `viewBox` i `d` monogramu: „SK” w kroju zbliżonym do JetBrains Mono, na ciemnym kafelku z cienką ramką.
- Czerwień najwyżej w ramce albo w jednym akcencie, zgodnie z fazą 4.
- `BrandMark.vue` renderuje inline SVG z `aria-hidden` przy tekstowym `ui.brandName`.
- Header zastępuje `</>` (`SiteHeader.vue:73-77`), a stopka dostaje znak przy nazwie.

#### 3. Favicon i OG

**File**: `public/favicon.svg`, `scripts/generate-favicons.mjs`, `public/favicon.ico`, `public/apple-touch-icon.png`, `scripts/generate-og-image.mjs`, `public/og-image.png`

**Intent**: Wszystkie formaty mają ten sam znak.

**Contract**: `favicon.svg` używa ścieżki z `mark.ts`. `.ico`, `apple-touch-icon` i `og-image.png` generujemy ponownie przez `pnpm generate:favicons` i `pnpm generate:og-image`.

### Success Criteria:

#### Automated Verification:

- Test znaku przechodzi (wcześniej czerwony): `pnpm test`
- Testy E2E przechodzą, w tym wyrównanie znaku z fazy 3 i budżet czerwieni: `pnpm test:e2e`
- Type-check, lint i build przechodzą: `pnpm type-check && pnpm lint && pnpm build`

#### Manual Verification:

- Znak czytelny w karcie przeglądarki (16 px), na ekranie głównym iOS (180 px) i w headerze
- Obraz OG z nowym znakiem i rolą dobrze wygląda w podglądzie linku

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 7: CV, rekomendacja i `/contact`

### Overview

CV jako osobny dokument PL i EN z PDF-ami pod przyciskiem w hero. Miejsce na rekomendację przełożonego. Lista „co warto podać” na `/contact`. Checklista profili LinkedIn i GitHub.

### Changes Required:

#### 1. Czerwone testy

**File**: `src/content/__tests__/cv-and-proof.spec.ts`, `e2e/cv.spec.ts`

**Intent**: Wyłączniki działają, a link do PDF nie prowadzi do 404.

**Contract**:
- `cv.pdf` jest w obu językach pusty albo w obu niepusty.
- Niepusty `cv.pdf` wskazuje istniejący plik w `public/`.
- `recommendation.quote` niepusty wymaga niepustych `author`, `role` i `url`.
- `contact.brief.items` ma 3–5 pozycji w obu językach.
- **E2E.** Gdy `cv.pdf` jest ustawiony, przycisk „CV (PDF)” w hero ma `href` do pliku w języku strony i atrybut `download`, a odpowiedź na `href` to 200 z `application/pdf`.

#### 2. Dokument CV PL i EN

**File**: `context/cv/sebastian-kostecki-pl.md`, `context/cv/sebastian-kostecki-pl.html`, nowe `context/cv/sebastian-kostecki-en.md` i `context/cv/sebastian-kostecki-en.html`

**Intent**: CV zgodne ze stroną i z `career.ts`, gotowe do eksportu PDF.

**Contract**:
- Treść CV:
  - nagłówek „Backend Developer (PHP / Laravel)” z hasłem
  - ModulesGarden 07–11.2022 (moduły WHMCS), PanelAlpha od 11.2022, ze stanowiskiem z umowy
  - trzy produkty na produkcji
  - Lublin, Polska · zdalnie / hybrydowo
- Pola `[UZUPEŁNIJ]` (wcześniejsze stanowiska) zostają oznaczone dla Sebastiana.
- HTML ma style do druku na A4, jak obecny plik.

#### 3. PDF-y (krok ręczny)

**File**: `public/cv/sebastian-kostecki-pl.pdf`, `public/cv/sebastian-kostecki-en.pdf`

**Intent**: Sebastian uzupełnia wcześniejsze doświadczenie i eksportuje oba PDF-y.

**Contract**:
- Pliki pod tymi ścieżkami.
- Nieaktualny `context/cv/sebastian-kostecki-pl.pdf` usunięty, bo źródłem są teraz MD/HTML, a wynikiem `public/cv/`.

#### 4. Przycisk CV

**File**: `src/content/{pl,en}.json`, `src/types/content.ts`, `src/components/hero/HeroIntro.vue`, `src/components/layout/SiteHeader.vue`

**Intent**: Drugi, obramowany przycisk obok „Porozmawiajmy” pobiera PDF w języku strony.

**Contract**:
- Nowe pole `cv.pdf`: PL `/cv/sebastian-kostecki-pl.pdf`, EN `/cv/sebastian-kostecki-en.pdf`. Do czasu kroku 3 jest `""`.
- Etykieta `ui.downloadCv` = „CV (PDF)”.
- `HeroIntro` i header renderują `<a href download>` z `.btn-secondary`, gdy `cv.pdf` jest niepusty. Mają pierwszeństwo przed linkiem `/cv` (`cv.href` zostaje pusty).

#### 5. Rekomendacja

**File**: `src/content/{pl,en}.json`, `src/types/content.ts`, `src/components/ui/RecommendationQuote.vue`, `src/views/HomeView.vue`

**Intent**: Dowód od ludzi pod doświadczeniem. Ukryty, dopóki nie ma tekstu.

**Contract**:
- Nowy obiekt `recommendation = { quote, author, role, url }`. Pusty `quote` ukrywa blok.
- Blok w sekcji „Doświadczenie” pod kartą PanelAlpha, jako `blockquote` z autorem, rolą i linkiem do rekomendacji na LinkedInie.
- Tekst wpisuje Sebastian, gdy go zdobędzie. To krok ręczny i nie blokuje fazy.

#### 6. `/contact` z listą „co warto podać”

**File**: `src/views/ContactView.vue`, `src/content/{pl,en}.json`, `src/types/content.ts`

**Intent**: Klient wie, co napisać.

**Contract**:
- Nowy obiekt `contact.brief = { title, items[] }`: cel, termin, budżet orientacyjny, obecny stack.
- Lista renderowana pod podtytułem, przed metodami kontaktu.

#### 7. Profile poza repo (krok ręczny)

**File**: brak, checklista dla Sebastiana

**Intent**: Spójność z decyzją o roli.

**Contract**:
- LinkedIn: nagłówek „Backend Developer (PHP / Laravel)”.
- GitHub: bio z rolą „Backend Developer (PHP / Laravel)” i hasłem „backends that run in production”.
- Po zmianie LinkedIna w `linkedin-consistency.spec.ts` i `site-focus.md` znika uwaga „LinkedIn nadal mówi Full-stack”.

### Success Criteria:

#### Automated Verification:

- Testy treści CV, rekomendacji i kontaktu przechodzą: `pnpm test`
- E2E przycisku CV przechodzi (z ustawionym `cv.pdf`): `pnpm test:e2e`
- Type-check, lint i build przechodzą: `pnpm type-check && pnpm lint && pnpm build`

#### Manual Verification:

- PDF-y PL i EN wyeksportowane, z uzupełnionym wcześniejszym doświadczeniem i bez `[UZUPEŁNIJ]`
- Przycisk „CV (PDF)” w hero pobiera właściwy plik w PL i w EN
- Nagłówek LinkedIn i bio GitHub zmienione
- `/contact` czytelny na telefonie

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie przed kolejną fazą.

---

## Faza 8: Adresy PL/EN z hreflang

### Overview

Polska wersja zostaje pod obecnymi adresami, a angielska trafia pod `/en/…`. Język bierzemy z adresu. Przełącznik zmienia adres. Prerender renderuje obie wersje, a `hreflang`, kanoniczne adresy i sitemap opisują pary stron.

### Changes Required:

#### 1. Czerwone testy

**File**: `src/router/__tests__/routes.spec.ts`, `src/seo/__tests__/{page-meta,html-template,sitemap,llms,structured-data}.spec.ts`, `e2e/locales.spec.ts`

**Intent**: Kontrakt adresów i SEO zapisany przed zmianą routera.

**Contract**:
- **`staticRoutes`.** Każda strona występuje dwa razy: `{ path, name, locale: 'pl' }` z obecną ścieżką i `{ path: '/en' + path, … locale: 'en' }`, przy czym home EN to `/en/`.
- **`pageMeta`.** Kanoniczny adres = adres strony we własnym języku. `og:locale` to `pl_PL` lub `en_US` według strony, a `og:locale:alternate` to drugi język.
- **`injectPage`.** Wstawia `<html lang>` według strony oraz trzy `<link rel="alternate" hreflang>`: `pl`, `en` i `x-default` (na PL).
- **Sitemap.** Każdy `<url>` ma `xhtml:link` dla obu języków.
- **`llms.txt`.** Wersja EN linkuje do adresów `/en/…`.
- **JSON-LD.** Budowany ze słownika strony.
- **E2E:**
  - `/en/projects` ma angielski `h1` i `html[lang=en]`
  - przełącznik na `/en/projects` prowadzi do `/projects` i odwrotnie
  - na każdej stronie `/en/…` każdy wewnętrzny link zaczyna się od `/en`
  - na `/` są trzy tagi `hreflang`

#### 2. Język z adresu

**File**: `src/composables/useLocale.ts`, `src/router/routes.ts`, `src/router/index.ts`, `src/entry-server.ts`, nowy `src/router/localized.ts`

**Intent**: Adres jest jedynym źródłem języka, więc link wysłany rekruterowi otwiera właściwą wersję.

**Contract**:
- Trasy generowane z jednej listy stron w dwóch wariantach, z `meta.locale`. `RouteName` dalej nazywa stronę.
- `localizedPath(name, locale)` zwraca ścieżkę strony w danym języku.
- `useLocale` czyta język z `route.meta.locale`. Router ustawia go w `beforeEach`, a `render(path)` przed `renderToString`.
- Wykrywanie z localStorage i z `navigator.language` usunięte. Stary klucz w localStorage jest ignorowany.
- `staticRoutes` zawiera `locale`.

#### 3. Linki wewnętrzne i przełącznik

**File**: `src/components/ui/LanguageSwitcher.vue`, `SiteHeader.vue`, `SiteFooter.vue`, `HeroIntro.vue`, `HomeView.vue`, `AiWorkflowSection.vue`, `CollaborationSection.vue`, `NotFoundView.vue`, `ProjectsView.vue`, `ContactView.vue`

**Intent**: Na stronie EN każdy link wewnętrzny zostaje w EN.

**Contract**:
- `LanguageSwitcher` renderuje dwa `RouterLink` do `localizedPath(currentRoute.name, code)` z `aria-current` dla aktywnego języka.
- Każdy wewnętrzny `to` przechodzi przez `localizedPath`. Dotyczy to też `href` z treści (`collaboration.cta.href`, `nav[].href`).
- Kotwice (`COLLABORATION_ANCHOR`) działają na obu wersjach.

#### 4. Prerender, sitemap, `llms.txt` i meta po stronie klienta

**File**: `scripts/prerender.mjs`, `src/seo/{page-meta,html-template,sitemap,llms,structured-data}.ts`, `src/App.vue`, `index.html`

**Intent**: Crawler i parser ATS dostają statyczny HTML w obu językach z poprawnymi powiązaniami.

**Contract**:
- Prerender iteruje `staticRoutes` z `locale`. Każdą stronę zapisuje pod `dist/<path>/index.html` (EN pod `dist/en/…`) z JSON-LD ze słownika strony.
- Kontrola tytułu porównuje z `dictionaries[locale].routes[name].title`.
- `404.html` zostaje polski.
- `injectPage` przyjmuje `lang` i `alternates`.
- `App.vue` przy nawigacji po stronie klienta aktualizuje `lang`, canonical i `hreflang` razem z tytułem.

### Success Criteria:

#### Automated Verification:

- Testy routingu i SEO przechodzą (wcześniej czerwone): `pnpm test`
- E2E języków przechodzi (wcześniej czerwone), a wcześniejsze E2E nadal przechodzą: `pnpm test:e2e`
- Build daje strony EN, a sitemap ma alternatywy: `pnpm build && test -s dist/en/index.html && test -s dist/en/projects/index.html && grep -q 'hreflang="en"' dist/sitemap.xml`
- Type-check i lint przechodzą: `pnpm type-check && pnpm lint`

#### Manual Verification:

- Link `https://kostecki.dev/en/projects` (po wdrożeniu) otwiera wersję angielską w nowej przeglądarce, bez localStorage
- Przełącznik języka zachowuje bieżącą podstronę
- Google Search Console (po wdrożeniu) widzi sitemap z obiema wersjami

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie.

---

## Faza 9: Mniej ozdobników (audyt UI smells)

### Overview

Wdrażamy `context/audit-ui-smells-2026-12-15.md`. Paleta, nagłówki w mono i czerwone CTA zostają.
Znikają ozdobniki bez funkcji:
- hover na kartach, których nie da się kliknąć
- etykiety powtarzające H2 i numery w menu
- siatka, poświaty i efekty na zdjęciu
- przecieki z briefu i powtórzenia w tekstach

Karty na `/skills` i w listach zamieniamy na listy z kreskami.

**Zależności:** faza korzysta z `.eyebrow`, `.link-inline` i siatek z fazy 3, budżetu czerwieni z fazy 4 oraz `/workflow` i nowej kolejności z fazy 5. Od faz 6–8 nie zależy, więc może wejść zaraz po fazie 5.

### Changes Required:

#### 1. Czerwone testy

**File**: nowe `e2e/ui-smells.spec.ts` i `src/content/__tests__/ui-smells.spec.ts`; `e2e/consistency.spec.ts` (z fazy 3)

**Intent**: Każdy usunięty ozdobnik ma asercję, która nie pozwoli mu wrócić po cichu.

**Contract**:
- **E2E, afordancja.** Na `/`, `/projects`, `/skills`, `/contact` i `/workflow` przy 1440 px każdy `.panel`, którego obliczony `transform` albo `box-shadow` zmienia się po `hover`, jest elementem `a` lub `button`.
- **E2E, etykiety i menu.**
  - Na `/`, `/projects` i `/skills` nie ma `[data-section-label]`.
  - Linki w nawigacji headera (desktop przy 1440 px, menu mobilne przy 375 px) nie zawierają cyfr.
- **E2E, tła i efekty.** Na żadnej z tych stron nie ma:
  - elementów `.grid-lines`, `.corner-frame`, `.duotone-scan` ani `.rule-accent`
  - elementu, którego obliczony `filter` zawiera `blur` (`backdrop-filter` headera się nie liczy)
  - tekstu z `background-clip: text`
- **E2E, kontenery.**
  - Na `/skills` nie ma `.panel`.
  - Na żadnej stronie `.panel` nie ma przodka `.panel`.
  - Elementy list modułów WHMCS, dowodów na `/workflow` i kroków AI nie są `.panel`.
- **Treść (Vitest, PL i EN):**
  - Nie ma kluczy:
    - `ui.provesLabel`, `ui.footerStack`, `ui.featuredProjectLabel`
    - `aiWorkflow.closing`, `aiWorkflow.example.eyebrow`
    - `projects.featured.eyebrow`, `projects.commercialGroup.eyebrow`, `projects.commercialGroup.compactLabel`
    - `cv.intro`, `cv.printHint`
    - `nav[].index`
    - `skills.core[].level`
  - `index` sekcji istnieje tylko w `contact`.
  - `hero.subtitle` nie zawiera „dowod” (PL) ani „proof” (EN).
  - W całym `aiWorkflow` jest najwyżej jedno zdanie z „, nie ” (PL) lub „, not ” (EN).
  - Myśl o odpowiedzialności za produkcję („odpowiadam za to, co trafia na produkcję” / EN odpowiednik) występuje dokładnie raz, w `aiWorkflow.subtitle`.
  - Kategorie umiejętności z tagiem `cPanel`, `WordPress`, `WHMCS` lub `Pest` nie mają `description`.
  - `contact.subtitle` w PL nie zaczyna się od „Zainteresowany”.
- **Zmienione wymaganie.** Z testu siatek bez sierot (faza 3) usuwamy asercje dla siatek, które ta faza zamienia na listy: `/skills` i moduły WHMCS. `products.spec` (niepusty `proves`) zostaje bez zmian.

#### 2. Hover tylko tam, gdzie da się kliknąć

**File**: `src/assets/main.css`, `ProductTeaser.vue`, `FeaturedProjectCard.vue`, `PanelAlphaFeature.vue`, `ProjectCard.vue`, `SkillBadge.vue`

**Intent**: Uniesienie i czerwona poświata nie obiecują kliknięcia, którego nie ma.

**Contract**:
- `.panel-hover` zostaje tylko w `SocialLinkRow`, bo tam cała karta jest linkiem.
- `ProjectCard` traci strzałkę `ArrowUpRight` z prawego górnego rogu. Linki „Demo” i „Kod źródłowy” zostają.

#### 3. Nagłówki bez etykiet, menu bez numerów

**File**: `src/components/ui/SectionHeading.vue`, `HeroIntro.vue`, `SiteHeader.vue`, `PanelAlphaFeature.vue`, `CommercialProjectGroup.vue`, `AiWorkflowSection.vue`, `ProductTeaser.vue`, `FeaturedProjectCard.vue`, `src/content/{pl,en}.json`, `src/types/content.ts`, `src/assets/main.css`

**Intent**: H2 i tytuł karty same mówią, czym jest sekcja. Etykieta zostaje tylko tam, gdzie dodaje informację, której nie ma w H2 („Kontakt” nad „Porozmawiajmy”).

**Contract**:
- `SectionHeading` renderuje etykietę tylko przy niepustym `index` i bez kreski `rule-accent`. Klasa `.rule-accent` usunięta z `main.css`.
- Pole `index` usunięte ze wszystkich sekcji poza `contact`. Dotyczy to też `aiWorkflow` oraz `/workflow` z fazy 5.3.
- Etykiety kart usunięte (klucze, typy, komponenty):
  - `projects.featured.eyebrow`
  - `projects.commercialGroup.eyebrow`
  - `aiWorkflow.example.eyebrow`
  - `ui.featuredProjectLabel`
- `nav[].index` usunięte z JSON, typu i obu menu w `SiteHeader`. **To zmienia decyzję z fazy 3.4** (decyzja z 15.12.2026).
- Czerwona kropka przed etykietą hero (`HeroIntro.vue:11`) usunięta. Sama etykieta roli z fazy 2 zostaje.

#### 4. Tła i zdjęcie bez efektów

**File**: `src/assets/main.css`, `HomeView.vue`, `ProjectsView.vue`, `SkillsView.vue`, `ContactView.vue`, `CvView.vue`, `PanelAlphaFeature.vue`, `HeroIntro.vue`, `DuotonePhoto.vue`, `SummaryPanel.vue`

**Intent**: Tło nie udaje terminala, a zdjęcie nie udaje kineskopu. Czerwona nakładka zdjęcia zostaje zgodnie z decyzją z 4.12.

**Contract**:
- `.grid-lines` usunięta: klasa i wszystkie użycia.
- `.gradient-hero` (przygaszona w fazie 4) zostaje tylko w hero strony głównej i znika z podstron.
- Rozmyta kula `blur-3xl` w `PanelAlphaFeature` usunięta.
- `.text-gradient` usunięta, a akcent w hero to płaski `text-primary`. Element jest ten sam, więc budżet czerwieni z fazy 4 się nie zmienia.
- `.panel` to płaskie `--color-card` z ramką `--color-border`, bez gradientu i wewnętrznego highlightu.
- `.corner-frame` i `.duotone-scan` usunięte: klasy i użycia, także przy zdjęciu w karcie z fazy 5.5. `.duotone-img` i `.duotone-tint` zostają.
- `backdrop-blur` headera zostaje, bo czytelność nad przewijaną treścią to realna funkcja.

#### 5. Listy zamiast kart

**File**: `src/views/SkillsView.vue`, `SkillBadge.vue`, `SkillCompetencyCard.vue`, `CommercialProjectGroup.vue`, `CommercialProjectItem.vue`, `AiWorkflowSection.vue`, `WorkflowView.vue` (z fazy 5.3), `PanelAlphaFeature.vue`, `FeaturedProjectCard.vue`, `ProductTeaser.vue`, `ProjectCard.vue`, `src/assets/main.css`

**Intent**: Strukturę niosą odstępy, kreski i typografia, tak jak w sekcji „O mnie”, a nie 30 jednakowych ramek.

**Contract**:
- **`/skills`, stack podstawowy:** `ul` z kreską między pozycjami. Każda pozycja ma ikonę, nazwę i `usedIn`.
- **`/skills`, kompetencje:** 7 wierszy, każdy z `h3`, opcjonalnym opisem i tagami. Na stronie nie ma żadnego `.panel`.
- **Moduły WHMCS na `/projects`:** `ul` z kreskami, nazwa i opis, bez ramek i bez numerów. `CommercialProjectItem` nie ma własnej ramki ani tła.
- **Moduły WHMCS na `/` (`compact`):** zamiast dużej cyfry 5 nazw modułów w jednej linii rozdzielonych `·`. Okres z fazy 2.5 zostaje.
- **Sekcja AI:** dowody na `/workflow` to lista linków z jednym zdaniem każdy, a kroki to `ol` z kreskami. Numery 01–04 zostają. Panel ma tylko studium przypadku.
- **Tagi:** wspólna klasa `.tag-list` (`ul`/`li`). Tekst mono `text-xs text-muted-foreground`, pozycje rozdzielone `·` z CSS, bez ramek i tła. Klasa obejmuje wszystkie komponenty z tagami.
- **Punktory:** `Check` przestaje być punktorem w `PanelAlphaFeature` i `FeaturedProjectCard`. Zostaje zwykła lista z neutralnym markerem.

#### 6. Teksty bez przecieków i powtórzeń

**File**: `src/content/{pl,en}.json`, `src/types/content.ts`, `ProductTeaser.vue`, `SiteFooter.vue`, `SkillBadge.vue`, `SkillCompetencyCard.vue`, `AiWorkflowSection.vue`, `CvView.vue`

**Intent**: Tekst mówi o pracy Sebastiana, a nie o briefie, z którego powstała strona. Każdą myśl mówi raz.

**Contract**:
- **Przecieki:**
  - `ui.provesLabel` usunięte. `ProductTeaser` pokazuje `proves` jako zwykłe zdanie, bez etykiety.
  - `proves` przepisane jako opis, który nie odwołuje się do innych kart. Root Keeper bez „Ten sam backend…” / „The same backend…”.
  - `ui.footerStack` usunięte. Link „Źródło” w stopce zostaje.
  - `hero.subtitle`: ostatnie zdanie bez „który ma publiczne dowody”. Fakt zamiast zapowiedzi, np. „…w procesie z testami i review; plany i PR-y są w publicznych repozytoriach.”
  - `skills.core[].level` usunięte z danych, typu i `SkillBadge`.
  - `cv.intro` i `cv.printHint` usunięte z danych, typu i `CvView`.
- **Powtórzenia:**
  - Formuła „X, nie Y” zostaje w `aiWorkflow` najwyżej raz. Pozostałe zdania kończą się przed przecinkiem.
  - `aiWorkflow.closing` usunięte (klucz, typ, komponent). Zmienia to kontrakt fazy 5.2.
  - Myśl o odpowiedzialności za produkcję zostaje tylko w `aiWorkflow.subtitle`. Znika z `about.paragraphs[2]` i ze zdania „Współpracy” z fazy 5.4.
  - Podtytuły, które tylko streszczają to, co jest niżej, są usunięte albo zamienione na fakt, którego niżej nie ma: `projects.homeExperience.subtitle`, `projects.subtitle`, `skills.subtitle`.
  - Opisy kategorii umiejętności, które powtarzają tagi, są usunięte, a `description` staje się opcjonalne. Dotyczy kategorii: Integracje infrastrukturalne, WordPress, Billing, Jakość i testy.
- **Ton:** `contact.subtitle` w PL zwraca się neutralnie płciowo, np. „Chcesz porozmawiać o współpracy albo o backendzie w PHP i Laravelu? Napisz — zwykle odpisuję w ciągu dnia.”

### Success Criteria:

#### Automated Verification:

- Nowe testy treści i E2E przechodzą (wcześniej czerwone): `pnpm test && pnpm test:e2e`
- Testy z faz 3–5 nadal przechodzą, w tym budżet czerwieni i kontrast
- W kodzie nie ma usuniętych klas: `! grep -rnE 'grid-lines|corner-frame|duotone-scan|text-gradient|rule-accent' src`
- Type-check, lint i build przechodzą: `pnpm type-check && pnpm lint && pnpm build`

#### Manual Verification:

- Strona nadal wygląda „developersko”: mono, ciemne tło, czerwone CTA (zgodnie z decyzją z 9.11.2026)
- Przy 1440 i 375 px nic nie sugeruje kliknięcia tam, gdzie go nie ma
- `/skills` czyta się jako lista przy 375 px, bez ścian ramek
- Teksty PL i EN przeczytane w całości: żadna myśl nie powtarza się w kolejnych sekcjach

**Implementation Note**: Po przejściu weryfikacji automatycznej zatrzymaj się na ręczne potwierdzenie.

---

## Testing Strategy

### Unit Tests:

- **Treść.**
  - Rola „Backend Developer (PHP / Laravel)” (bez zmian w `positioning.spec.ts`), wiersz lokalizacji, `nameGloss` w EN, okres ModulesGarden.
  - Jedno zdanie we „Współpracy” z zakazem słów hostingowych.
  - Wyłączniki `cv.pdf` i `recommendation`, lista `contact.brief`.
- **Token `{from:key}`.** Obie wersje językowe i nieznany klucz.
- **Znak.** Jedno źródło ścieżki SVG.
- **Routing i SEO.** Pary tras PL/EN, kanoniczne adresy, `og:locale`, `hreflang`, sitemap z `xhtml:link`, `llms.txt` z adresami `/en/`, JSON-LD według języka.

### Integration Tests:

E2E w Playwright, na zbudowanym `dist/`, przy 1440 i 375 px:
- start strony
- kontrast przycisków (spoczynek i `hover`)
- wyrównanie kontenerów
- obszary klikania ≥ 24 px
- tekst ≥ 12 px
- etykiety bez cyfr
- siatki bez sierot
- budżet czerwieni
- brak ozdobników: hover tylko na linkach, brak siatki, poświat i karty w karcie (faza 9)
- kolejność sekcji i `/workflow`
- zdjęcie w karcie
- przycisk CV
- adresy PL/EN i linki wewnętrzne

### Manual Testing Steps:

1. Przejrzyj `/`, `/projects`, `/skills`, `/contact` i `/workflow` przy 1440, 768 i 375 px, w PL i EN.
2. Przejdź stronę klawiaturą: skip link, fokus na przyciskach i linkach, menu mobilne.
3. Wyślij sobie link `/en/` i otwórz go w przeglądarce bez historii.
4. Pobierz oba PDF-y CV z przycisku w hero.
5. Sprawdź podgląd linku (OG) w komunikatorze.

## Performance Considerations

- Zdjęcie w karcie „At a glance” jest nad zgięciem: bez `loading="lazy"`, z wymiarami w atrybutach, żeby nie przesuwało układu.
- Prerender podwaja liczbę stron (około 12 plików HTML). Czas buildu rośnie nieznacznie.
- Playwright wydłuża CI o instalację Chromium i testy. Akceptowalne przy limicie 15 minut. W razie potrzeby limit podnosimy w tej samej fazie.

## Migration Notes

- Obecne adresy PL się nie zmieniają, więc linki z CV, LinkedIna i GitHuba działają dalej.
- Zapisany w localStorage `kostecki-locale` przestaje mieć znaczenie. Użytkownik z zapisanym EN trafi na `/` po polsku i przełączy język raz.
- `og:locale` strony głównej zostaje `pl_PL`.

## References

- Audyt: `context/audit-kostecki-dev.md`
- Dokument fundamentowy: `context/foundation/site-focus.md`
- Poprzednia zmiana treści: `context/changes/update-v1/plan.md`
- Wzór wyłącznika treści: `src/router/routes.ts:14-23` (`cv.href`)
- Trasy, prerender i SEO: `src/router/routes.ts:30-34`, `scripts/prerender.mjs:52-71`, `src/entry-server.ts:16-34`
- Przyciski i tokeny: `src/assets/main.css:3-24,137-143`
- Licznik archiwum i dane listy zmian: `scripts/lib/archive-count.mjs:33-36`, `src/content/__tests__/ai-proof.spec.ts`
- Warianty znaku: `docs/superpowers/mockups/brand-mark-variants.html`
- Audyt UI smells (faza 9): `context/audit-ui-smells-2026-12-15.md`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles. See `references/progress-format.md`.

### Phase 1: Fundament i Playwright

#### Automated

- [x] 1.1 Testy jednostkowe przechodzą: `pnpm test` — 9953b42
- [x] 1.2 Type-check i lint przechodzą: `pnpm type-check && pnpm lint` — 9953b42
- [x] 1.3 Build przechodzi: `pnpm build` — 9953b42
- [x] 1.4 Test startowy E2E przechodzi na desktop i mobile: `pnpm test:e2e` — 9953b42

#### Manual

- [x] 1.5 `site-focus.md` po rewizji nie zawiera sprzecznych decyzji (rola, zdjęcie, tokeny) — 9953b42
- [x] 1.6 Workflow CI na PR pokazuje krok E2E i jest zielony — 9953b42

### Phase 2: Rola, daty i fakty dla rekrutera

#### Automated

- [x] 2.1 Nowe i zmienione testy treści przechodzą: `pnpm test` — a204e43
- [x] 2.2 Type-check i lint przechodzą: `pnpm type-check && pnpm lint` — a204e43
- [x] 2.3 Build przechodzi — a204e43
- [x] 2.4 E2E: etykieta hero „Backend Developer / PHP · Laravel” mieści się w jednej linii przy 375 px — a204e43

#### Manual

- [x] 2.5 Stanowisko z umowy wpisane na karcie PanelAlpha w PL i EN — a204e43
- [x] 2.6 Karta PanelAlpha pokazuje „11.2022 – obecnie”, a ModulesGarden na stronie głównej „07–11.2022” — a204e43
- [x] 2.7 „At a glance” pokazuje lokalizację i tryb pracy w obu językach — a204e43

### Phase 3: Spójność i dostępność

#### Automated

- [x] 3.1 Testy spójności E2E przechodzą (wcześniej czerwone): `pnpm test:e2e` — 6e08c02
- [x] 3.2 Testy jednostkowe, type-check i lint przechodzą — 6e08c02
- [x] 3.3 Build przechodzi: `pnpm build` — 6e08c02

#### Manual

- [x] 3.4 Przy 1440 px, 768 px i 375 px strona wygląda spójnie, bez rozjechanych kart i ucięć — 6e08c02
- [x] 3.5 Fokus klawiatury nadal widoczny na przyciskach i linkach — 6e08c02

### Phase 4: Mniej czerwieni

#### Automated

- [x] 4.1 Test budżetu czerwieni przechodzi (wcześniej czerwony): `pnpm test:e2e` — 7b5bf6c
- [x] 4.2 Testy spójności z fazy 3 nadal przechodzą (kontrast linków ≥ 4,5:1 po zmianie koloru) — 7b5bf6c
- [x] 4.3 Testy jednostkowe, type-check, lint i build przechodzą — 7b5bf6c

#### Manual

- [x] 4.4 Strona nadal wygląda „developersko”, a CTA wyraźnie się odcinają — 7b5bf6c
- [x] 4.5 Ikony na `/skills` są czytelne — 7b5bf6c

### Phase 5: Struktura strony głównej

#### Automated

- [x] 5.1 Testy struktury E2E przechodzą (wcześniej czerwone): `pnpm test:e2e` — b9de90e
- [x] 5.2 Testy jednostkowe przechodzą, w tym `routes`, `collaboration` i `ai-proof` (bez zmian) — b9de90e
- [x] 5.3 Type-check, lint i build przechodzą, a `dist/workflow/index.html` istnieje — b9de90e

#### Manual

- [ ] 5.4 Nowa miniatura Root Keepera wgrana i czytelna w kadrze 16:9
- [x] 5.5 Na telefonie produkty pojawiają się wyraźnie wcześniej niż na 10. ekranie; liczba ekranów zapisana — b9de90e
- [x] 5.6 Zdjęcie w karcie „At a glance” wygląda dobrze przy 1440, 768 i 375 px (nieaktualne: zdjęcie zostaje w „O mnie”, decyzja 2026-12-16) — b9de90e

### Phase 6: Znak SK

#### Automated

- [x] 6.1 Test znaku przechodzi (wcześniej czerwony): `pnpm test` — 62aad96
- [x] 6.2 Testy E2E przechodzą, w tym wyrównanie znaku i budżet czerwieni — 62aad96
- [x] 6.3 Type-check, lint i build przechodzą — 62aad96

#### Manual

- [x] 6.4 Znak czytelny w karcie przeglądarki (16 px), na ekranie głównym iOS (180 px) i w headerze — 62aad96
- [x] 6.5 Obraz OG z nowym znakiem i rolą dobrze wygląda w podglądzie linku — 62aad96

### Phase 7: CV, rekomendacja i `/contact`

#### Automated

- [x] 7.1 Testy treści CV, rekomendacji i kontaktu przechodzą: `pnpm test` — 0bce8b7
- [x] 7.2 E2E przycisku CV przechodzi (z ustawionym `cv.pdf`): `pnpm test:e2e` — 6a10983
- [x] 7.3 Type-check, lint i build przechodzą — 0bce8b7

#### Manual

- [x] 7.4 PDF-y PL i EN wyeksportowane, z uzupełnionym wcześniejszym doświadczeniem i bez `[UZUPEŁNIJ]` — 4ace856, 6a10983
- [x] 7.5 Przycisk „CV (PDF)” w hero pobiera właściwy plik w PL i w EN — 6a10983 (E2E `cv.spec.ts`)
- [ ] 7.6 Nagłówek LinkedIn i bio GitHub zmienione
- [x] 7.7 `/contact` czytelny na telefonie — 6a10983 (poprawka przewijania w bok, `contact.spec.ts`)

### Phase 8: Adresy PL/EN z hreflang

#### Automated

- [x] 8.1 Testy routingu i SEO przechodzą (wcześniej czerwone): `pnpm test` — 2c80eeb
- [x] 8.2 E2E języków przechodzi, a wcześniejsze E2E nadal przechodzą: `pnpm test:e2e` — 2c80eeb
- [x] 8.3 Build daje strony EN, a sitemap ma alternatywy — 2c80eeb
- [x] 8.4 Type-check i lint przechodzą — 2c80eeb

#### Manual

- [x] 8.5 Link `/en/projects` otwiera wersję angielską w nowej przeglądarce, bez localStorage — 2c80eeb
- [x] 8.6 Przełącznik języka zachowuje bieżącą podstronę — 2c80eeb
- [ ] 8.7 Google Search Console widzi sitemap z obiema wersjami

### Phase 9: Mniej ozdobników (audyt UI smells)

#### Automated

- [x] 9.1 Nowe testy treści i E2E przechodzą (wcześniej czerwone): `pnpm test && pnpm test:e2e` — 604618b
- [x] 9.2 Testy z faz 3–5 nadal przechodzą, w tym budżet czerwieni i kontrast — 604618b
- [x] 9.3 W `src` nie ma klas `grid-lines`, `corner-frame`, `duotone-scan`, `text-gradient`, `rule-accent` — 604618b
- [x] 9.4 Type-check, lint i build przechodzą — 604618b

#### Manual

- [x] 9.5 Strona nadal wygląda „developersko”: mono, ciemne tło, czerwone CTA — 604618b
- [x] 9.6 Przy 1440 i 375 px nic nie sugeruje kliknięcia tam, gdzie go nie ma — 604618b
- [x] 9.7 `/skills` czyta się jako lista przy 375 px — 604618b
- [x] 9.8 Teksty PL i EN bez powtarzających się myśli — 604618b
