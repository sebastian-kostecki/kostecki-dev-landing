# Poprawki po audycie wizualnym kostecki.dev — Plan Brief

> Full plan: `context/changes/after-audit/plan.md`
> Źródło: `context/audit-kostecki-dev.md` (4.12.2026), sekcja „Decyzje” ma pierwszeństwo

## What & Why

Wdrażamy cały audyt wizualny z 4.12.2026. Strona jest przede wszystkim dla rekrutera, a klient
dostaje krótką furtkę do kontaktu. Audyt wskazał trzy grupy problemów:

- **Niespójności, które osłabiają wrażenie precyzji:** dwa tytuły roli, brak dat, numeracja, siatka przesunięta o 32 px.
- **Dostępność:** kontrast przycisków 4,17:1, linki o wysokości 16 px, tekst poniżej 12 px.
- **Kolejność:** na telefonie produkty zaczynają się dopiero na 10. ekranie.

## Starting Point

- Strona to Vue 3 z treścią w `src/content/{pl,en}.json` i prerenderem obsługującym tylko polski.
- Język wybiera localStorage, `hreflang` nie ma.
- Style to tokeny w `main.css` i powtarzane klasy inline w około 18 komponentach.
- `/cv` jest ukryte, a szkic CV w `context/cv/` ma nieaktualne daty.
- Vitest sprawdza treść i SEO. Playwrighta nie ma.

## Desired End State

- **Rola i daty.** Rola „Backend Developer (PHP / Laravel)” zostaje (decyzja z 16.12.2026), z hasłem „backends that run in production”. Przy obu pracodawcach są daty.
- **Hero.** Karta „At a glance” ze zdjęciem i lokalizacją, a obok „Porozmawiajmy” przycisk „CV (PDF)”.
- **Wygląd.** Przyciski mają kontrast AA, a header, sekcje i stopka zaczynają się w jednej kolumnie. Etykiety są bez numerów, tekst ma minimum 12 px, obszar klikania minimum 24 px. Czerwień jest tylko na przyciskach, zdjęciu i 1–2 wyróżnieniach na ekran.
- **Struktura.** Projekty są przed skróconą sekcją AI, a pełna lista zmian na `/workflow`. „Współpraca” to jedno zdanie, a `/contact` podpowiada, co napisać.
- **Znak i adresy.** Znak SK zastępuje `</>`. Wersja angielska ma własne adresy `/en/…` z `hreflang`.

## Key Decisions Made

| Decision | Choice | Why (1 sentence) | Source |
| --- | --- | --- | --- |
| Główny odbiorca, rola, monospace, nakładka na zdjęciu, czerwień | Jak w „Decyzjach” audytu | Ustalone przez Sebastiana 4.12.2026. | Audyt |
| Zakres | Cały audyt: szybkie, średnie i „później” w jednej zmianie | Decyzja Sebastiana. | Plan |
| Gałąź | Kontynuacja `feat/backend-role` | Rola nie przechodzi przez master w wersji, którą audyt zastępuje. | Plan |
| CV | Osobny dokument PL i EN w `context/cv/`, PDF-y w `public/cv/`, `/cv` zostaje ukryte | Sebastian chce osobnego CV; obecny szkic i tak wymaga przepisania. | Plan |
| Adresy PL/EN | PL w root, EN pod `/en/`, bez automatycznego przekierowania | Obecne linki działają dalej, a nginx nie wymaga zmian. | Plan |
| Numeracja | Usunięta z etykiet sekcji i kart, zostaje w nawigacji i krokach AI | Zmiana kolejności sekcji nie psuje numerów. | Plan |
| Znak | Monogram SK bez nawiasów, jedno źródło ścieżki SVG | Zrywa skojarzenie z `</>` przeprogramowani.pl. | Plan |
| Lista change folderów | Nowa podstrona `/workflow`, dane pod tym samym kluczem `aiWorkflow.proof` | Skrypt licznika i testy `ai-proof` zostają bez zmian. | Plan |
| Zdjęcie | Małe, w karcie „At a glance”; „O mnie” bez zdjęcia | Sugestia audytu, układ hero bez zmian. | Plan |
| Weryfikacja | Playwright (lokalnie i w CI) plus Vitest | Pomiary audytu stają się testami regresji. | Plan |
| Materiały od Sebastiana | Wyłączniki w treści i kroki ręczne blokujące tylko swój krok | Fazy kodu nie czekają na pliki. | Plan |
| Kontrast hovera | Hover przyciemnia tło zamiast rozjaśniać do `#ff6b75` | Obecny hover ma około 2,8:1, czego audyt nie mierzył. | Plan |

## Scope

**In scope:**
- Rewizja `site-focus.md`.
- Playwright w CI.
- Rola, daty, lokalizacja i podpisy nazw.
- Kontrast, kontener, numeracja, 12 px, 24 px, siatki.
- Mniej czerwieni.
- Kolejność sekcji, `/workflow`, „Współpraca”, zdjęcie, kontakt w menu, miniatura Root Keepera.
- Znak SK.
- CV PL i EN, rekomendacja, `/contact`.
- Adresy `/en/` z `hreflang`.

**Out of scope:**
- Zmiana fontów i palety.
- Publikacja `/cv`.
- PDF z buildu.
- Przekierowanie według języka przeglądarki i angielska strona 404.
- Formularz kontaktowy, opinie klientów.
- Zrzut Skarbnika.
- Fallback licznika archiwum.

## Architecture / Approach

Treść zostaje w dwóch słownikach JSON. Style zmieniamy przez wspólne klasy w `main.css`:
`.site-container`, `.eyebrow`, `.link-inline` oraz `.btn-*` z nowym tokenem `primary-strong`. Dzięki
temu czerwień, rozmiar i obszar klikania zmieniają się w jednym miejscu.

`/workflow` to zwykła trasa w `staticRoutes`, więc trafia do prerenderu, sitemapy i `llms.txt` bez
dodatkowego kodu. W fazie 8 każda strona ma wariant PL i EN z `meta.locale`, a `localizedPath`
buduje linki wewnętrzne. Prerender ustawia język przed renderem i zapisuje `dist/en/…`.

## Phases at a Glance

| Phase | What it delivers | Key risk |
| --- | --- | --- |
| 1. Fundament i Playwright | Commit audytu, rewizja `site-focus.md`, Playwright w CI | Instalacja Chromium wydłuża CI ponad limit 15 minut |
| 2. Rola, daty, fakty | Rola bez zmian, stanowisko z umowy na karcie PanelAlpha, token `{from:…}`, lokalizacja, `nameGloss` | Stanowisko z umowy zależy od Sebastiana |
| 3. Spójność i dostępność | Kontrast, kontener, etykiety, 12 px, 24 px, siatki, z testami E2E | Testy pomiarowe w Playwright niestabilne przez fonty i ładowanie |
| 4. Mniej czerwieni | Neutralne etykiety, linki i ikony, przygaszona poświata | Strona traci charakter; test budżetu zbyt sztywny |
| 5. Struktura strony głównej | Projekty przed AI, `/workflow`, jednozdaniowa „Współpraca”, zdjęcie w karcie, kontakt w menu | Zrzut Root Keepera opóźnia zamknięcie fazy |
| 6. Znak SK | `BrandMark`, favicon, OG z jednego źródła SVG | Monogram nieczytelny w 16 px |
| 7. CV, rekomendacja, `/contact` | CV PL i EN, przycisk PDF, blok rekomendacji, lista „co warto podać” | PDF-y i wcześniejsze stanowiska zależą od Sebastiana |
| 8. Adresy PL/EN | `/en/…`, `hreflang`, sitemap z alternatywami, język z adresu | Linki wewnętrzne na stronach EN prowadzące do PL |

**Prerequisites:** `pnpm install` na `feat/backend-role`. Od Sebastiana: stanowisko z umowy (faza 2),
zrzut Root Keepera (faza 5), wcześniejsze doświadczenie i eksport PDF-ów (faza 7), opcjonalnie
rekomendacja.

**Estimated effort:** około 4–6 sesji. Fazy 1–2 to jeden wieczór, fazy 3–6 to weekend, fazy 7–8
to osobna sesja, plus czas na materiały.

## Open Risks & Assumptions

- Treść wiersza z lokalizacją („Lublin, Polska · zdalnie / hybrydowo”) bierzemy z audytu. Sebastian może ją zmienić przy przeglądzie fazy 2.
- Budżet czerwieni (najwyżej 2 elementy na ekran poza przyciskami i zdjęciem) to interpretacja decyzji „1–2 wyróżnienia na ekran”. Jeśli test okaże się zbyt sztywny, zmieniamy wyjątki, a nie limit.
- Użytkownik z zapisanym EN w localStorage po fazie 8 trafi na `/` po polsku i przełączy język raz.
- Uwaga „LinkedIn nadal mówi Full-stack” znika dopiero po ręcznej zmianie profilu.

## Success Criteria (Summary)

- Rekruter widzi jedną rolę, daty, lokalizację, zdjęcie i CV do pobrania na pierwszym ekranie, a link `/en/…` otwiera wersję angielską.
- Pomiary audytu (kontrast, wyrównanie, 12 px, 24 px, siatki, czerwień) są testami Playwright i przechodzą w CI.
- `pnpm test`, `lint`, `type-check`, `build` i `test:e2e` są zielone po każdej fazie.
