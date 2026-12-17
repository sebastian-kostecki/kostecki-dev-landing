# Przegląd tekstów pod kątem AI-slopu (2026-12-17)

Zakres: `src/content/pl.json` (strona, meta, llms.txt i OG są z niej generowane), CV PL
(`context/cv/sebastian-kostecki-pl.md`). EN (`en.json`, CV EN) idzie za PL po zatwierdzeniu
(zasada z `site-focus.md`, p. 7).

Odbiorca: rekruter (15 s, język ogłoszenia) i tech lead (3 min, dowody). Rola: Backend
Developer (PHP / Laravel).

## Skan automatyczny (heurystyki, `slop_scan.py` w scratchpadzie)

Brak gotowych linterów prozy w systemie (vale, proselint, write-good), więc skan regexami:

- Frazy-wytrychy (10): wszystkie w „Kim jestem” i podtytule sekcji AI: „Zawsze chciałem”,
  „lubię technologie i rozwiązywanie problemów”, „cenię konkret”, „biorę odpowiedzialność”,
  „liczy się dla mnie”, „faktycznie”, „na bieżąco”, „przyczyniam się”, „to ja odpowiadam”.
- Kontrast „X, nie Y” (typowy dla LLM): „Czerwony test to sygnał, nie przeszkoda do obejścia”.
- Średniki (9): hero, „Kim jestem”, linie „co udowadnia”, Menu Maker, „Współpraca”.
- Myślniki w tekście ciągłym (3): „Poza kodem —”, „Rozgadana Jana —”, „Napisz —”.
- Powtórzenia: „z agentami AI” 9×, „w procesie z testami i review” 3×, „na własnym VPS-ie” 4×.
- Fakty do sprawdzenia: CV „Każda zmiana ma folder z researchem, planem i review” i opis
  `/workflow` „plan, research i przegląd każdej zmiany” (site-focus 2026-11-09: plan w 114 ze 121
  folderów, przegląd w 105); CV wymienia Cursora (strona: Claude Code, Claude Design).

## Decyzje

| # | Miejsce | Było | Decyzja |
| --- | --- | --- | --- |
| 1 | hero.label | Backend Developer / PHP · Laravel | „Backend Developer (PHP / Laravel)” (zapis ze spacjami jak w pozostałych miejscach; OG do regeneracji) |
| 2 | hero.valueProp + accent | Backend w PHP i Laravelu. | Zostaje |
| 3 | hero.subtitle | Integracje…, moduły WHMCS, feature od modelu danych…; plany i PR-y… | Bez zdania o PR-ach; więcej o frontendzie. Fakt od Sebastiana: głównie backend, od ok. 3 mies. więcej frontendu, dużo pracy we froncie PanelAlpha Single Server Edition (Vue 3 + TS). Wariant do wyboru |
| 4 | hero.ctaPrimary, ui.contactCta, contact.title | Porozmawiajmy | Zostaje wszędzie |
| 5 | summary „Rola” | Backend Developer (PHP / Laravel), PanelAlpha | Zostaje |
| 3a | hero.subtitle | — | „Rozwijam API i integracje z panelami hostingowymi oraz odpowiadam za frontend w Vue 3 i TypeScript. Kod piszę z agentami AI, z testami i review.” (bez nazw produktów, bez „coraz częściej”) |
| 9 | summary „Praca z AI” | Claude Code i MCP, proces z testami i review | „Claude Code, MCP (Laravel Boost), testy Pest i Playwright w CI” |
| 10 | summary „Lokalizacja”, „Kontakt” | — | Zostają |
| 12 | about[1] | Lubię przejąć feature i dowieźć… cenię konkret… faktycznie… | „Prowadzę feature od modelu danych przez API po interfejs. Na froncie PanelAlpha migruję interfejs na Vue 3 i TypeScript.” |
| 13 | about[2] | …Na bieżąco uczę się… Kod z agentami AI piszę w procesie… | „Po godzinach rozwijam trzy swoje aplikacje: Domowy Skarbnik, Root Keeper i Menu Maker. Działają na moim VPS-ie za Traefikiem. Pracy z agentami AI uczę się na kursach (10xDevs, wcześniej AI Devs) i właśnie na tych projektach.” |
| 14 | about[3] | Poza kodem — rodzina, spacery i góry… dobra książka | „Mieszkam w Lublinie. Wolny czas spędzam z rodziną na świeżym powietrzu, najchętniej na wsi, i przy książce.” |
| 16 | aiWorkflow.subtitle | …ale to ja odpowiadam… ślady… | „Agenci (Claude Code, Claude Design) piszą dużą część mojego kodu. Ja ustalam kontekst i plan, czytam diff i decyduję, co trafia na produkcję. Dokumentacja zmian leży w publicznych repozytoriach.” |
| 17 | example „Problem”, „Co powstało” | — | Zostają |
| 18 | proof.lead, 5 × „co pokazuje” | — | Zostają |
| 20 | example.rows „Czas” | Od planu do pierwszego chronionego wdrożenia: około 9 godzin… | Usunięty (test `ai-proof.spec.ts` na 2 wiersze) |
| 21 | steps[0–2], moreLink, counterLabel | — | Zostają |
| 22 | featured.description + about[0] | …od WordPressa po dowolne aplikacje z Gita (2×) | Karta: bez „dowolne”; O mnie: „Rozwijam PanelAlpha, platformę do hostingu WordPressa i aplikacji z Gita.” |
| 23 | responsibilities[0–1] | — | Zostają |
| 24 | responsibilities[2–3] | …: cykl życia instancji / …powiązana logika billingowa | „Cykl życia instancji WordPressa i aplikacji z Gita”, „Integracja z WHMCS i logika billingu” |
| 25 | responsibilities[4] | Frontend platformy w Vue.js: migracja… Claude Design | „Frontend platformy i Single Server Edition w Vue 3 i TypeScript, w tym migracja z Vue 2” |
| 26 | openSourceContribution.text | jedno zdanie 30+ słów | „Wkład w open-source'owy PanelAlpha Engine: auto-deploy po git push, menedżer plików, dyrektywy PHP per domena, statystyki transferu. W PanelAlpha Single Server Edition, panelu hostingowym na własny VPS opartym na API Engine, piszę backend i frontend.” (context o MCP zostaje) |
| 27 | commercialGroup.description, authorship | Narzędzia rozszerzające… / …zaimplementowałem samodzielnie w ramach pracy dla… | „Moduły do WHMCS: faktury, zwroty, zmiany pakietów i dane z Plesk.” / „Każdy z nich napisałem sam, pracując w ModulesGarden.” |
| 28 | commercialGroup.items 1–5 | opisy katalogowe | 1 „Pobiera dane domen z Plesk do WHMCS.” 2 „Dodaje do faktur szczegółowe statusy.” 3 „Automatyzuje zwroty w WHMCS.” 4 „Podnosi pakiet klienta, gdy zapłaci przed terminem.” 5 „Masowo aktualizuje rekordy w WHMCS.” |
| 29 | homeProducts.subtitle, personal.subtitle | Produkty, które… | Home: „Buduję je po godzinach i sam utrzymuję. Pełne opisy na stronie projektów.” · /projects: „Rozwijam je po godzinach. Trzy działają na produkcji, na moim VPS-ie.” |
| 30 | Skarbnik | proves ze średnikiem | Opis i punkty zostają; proves: „Laravel 13, PostgreSQL i Inertia od zera do produkcji, z ADR i testami Pest w CI.” |
| 31 | Root Keeper | proves ze średnikiem | Opis i punkty zostają; proves: „Laravel z interfejsem w React 19 i TypeScript, CI z lintem, Larastanem, Pest i Playwright.” |
| 32 | Menu Maker | 3 średniki | highlights[1]: „…w kolejce. Gdy AI zawiedzie, zostają wyliczone ilości”; highlights[3]: „…w CI, wdrożenie na VPS za Traefikiem”; proves: „AI w kolejce z bezpiecznym wynikiem z kodu, gdy model zawiedzie.” |
| 33 | Rozgadana Jana subtitle | …— własny motyw WordPress (PHP), minimalistyczny i pod treści. | „Blog o wierze, rodzinie i książkach. Własny motyw i wtyczka WordPress w PHP.” (Nawigator, FocusBlocker zostają) |
| 34 | skills.core usedIn | braki | PHP, PostgreSQL, Vue.js + Menu Maker; TypeScript + PanelAlpha |
| 35 | skills „Frontend uzupełniający” | Implementuję warstwę UI… | Nazwa „Frontend”, opis „W PanelAlpha odpowiadam też za frontend w Vue 3 i TypeScript, w tym migrację z Vue 2.”; wpis w site-focus (frontend to obowiązek, rola bez zmian) |
| 36 | skills WordPress tags, opisy infra/workflow | Backups, Themes, Plugins, WordPress | „Kopie zapasowe”, „Motywy”, „Wtyczki”, bez duplikatu „WordPress”; opisy zostają |
| 37 | collaboration.sentence | …w zespole; zwykle odpisuję… | „Pomogę z backendem w Laravelu albo z wdrożeniem pracy z agentami AI w zespole, a odpisuję zwykle w ciągu dnia.” Jedno zdanie, bo tak mówi decyzja z 2026-12-04 i test `collaboration.spec.ts` (CTA zostaje) |
| 38 | contact.subtitle, routes.contact.description | Chcesz porozmawiać…? Napisz — … | „Napisz w sprawie oferty pracy albo projektu w PHP i Laravelu. Zwykle odpisuję w ciągu dnia.” · meta: „Kontakt w sprawie pracy albo projektu w PHP i Laravelu: e-mail, LinkedIn, GitHub.” |
| 39 | ui.footerTagline | …— API, integracje i automatyzacja infrastruktury. | „Backend Developer (PHP / Laravel), Lublin.” |
| 40 | routes.workflow.description | Pełna lista… każdej zmiany | „Wybrane zmiany z publicznych repozytoriów, każda z folderem dokumentacji, i licznik całego archiwum pracy z agentami AI.” (pozostałe meta zostają) |
| 41 | CV profil 1 | …Na co dzień: … Frontend robię…, gdy zadanie tego wymaga. | „Od 2022 roku piszę komercyjnie backend w PHP i Laravelu, obecnie w PanelAlpha: API platformy, integracje z panelami hostingowymi i DNS, billing WHMCS. Odpowiadam też za frontend w Vue 3 i TypeScript.” |
| 42 | CV profil 2 | …Każda zmiana ma plan, testy i review… | „Po godzinach rozwijam trzy swoje aplikacje, działające na moim VPS-ie. Kod piszę z agentami AI, a dokumentacja zmian i testy są w publicznych repozytoriach.” |
| 43 | CV PanelAlpha | frontend, brak SSE | „Frontend platformy i Single Server Edition w Vue 3 i TypeScript, w tym migracja z Vue 2.” + „Backend i frontend PanelAlpha Single Server Edition, panelu hostingowego na własny VPS opartego na API Engine.” |
| 44 | CV AI + narzędzia | Każda zmiana ma folder z researchem, planem i review; Cursor | „Każda zmiana ma w repo folder z dokumentacją: zwykle plan, przy większych też research i review implementacji.”; Cursor → Claude Design |
| 19 | steps[3].body | …Czerwony test to sygnał, nie przeszkoda do obejścia. | Bez drugiego zdania |
| 15 | about.title | Kim jestem | „O mnie” |
| 11 | about[0] | …Najbliżej mi do integracji…; przyczyniam się… Zawsze chciałem… | „Od {since} buduję backend w PHP, głównie w Laravelu. Rozwijam PanelAlpha, platformę do hostingu projektów na własnych serwerach, od WordPressa po aplikacje z Gita. Piszę integracje z panelami hostingowymi (cPanel, Plesk, DirectAdmin) i kod do open-source'owego PanelAlpha Engine.” |
| 6 | summary „Doświadczenie” | {years} komercyjnie: ModulesGarden, potem PanelAlpha | Zostaje |
| 7 | summary „Stack” | PHP 8.5 · Laravel 13 · PostgreSQL / MySQL · Vue / React · Docker | + TypeScript przed Dockerem |
| 8 | summary „Na produkcji” | PanelAlpha oraz 3 własne produkty na własnym VPS-ie | „PanelAlpha i 3 moje produkty na własnym VPS-ie” |

## Wdrożenie i ponowny skan

- PL i EN (`pl.json`, `en.json`), CV PL/EN (md i html), `site-focus.md`, `og-image.png`.
- Testy zmienione, bo zmieniło się wymaganie: etykieta hero (`positioning.spec.ts`,
  `e2e/hero-label.spec.ts`), tytuł „O mnie” (`e2e/home-structure.spec.ts`), dwa wiersze studium
  przypadku (`ai-proof.spec.ts`).
- Ponowny skan: 0 fraz-wytrychów, 0 średników, 0 pustych wzmacniaczy; „X, nie Y” tylko w
  fałszywych trafieniach („Strona, której szukasz, nie istnieje”); myślniki tylko w `<title>`
  i nagłówkach CV.
- Nowe powtórzenie: „Vue 3 i TypeScript” 6× (hero, O mnie, karta PanelAlpha, kategoria
  Frontend, CV). Świadome: to nowy fakt, który ma być widoczny.
- `context/cv/sebastian-kostecki-pl.pdf` jest z 2026-11-09 i nie odpowiada ani starej, ani
  nowej treści; PDF-y generuje się ręcznie z plików HTML (site-focus p. 4, „CV”).
