# Audyt „LLM UI smells” — kostecki.dev

Data: 15.12.2026 · Gałąź: `feat/backend-role` (8961571) · Metoda: przegląd kodu i treści (`src/`, `src/content/pl.json`, `en.json` dla porównania), bez zrzutów ekranu.

Wzorzec: „LLM UI Smells & How to Avoid Them” — 8 zapachów i checklista „Filmmaker's Rulebook”. Pytanie przy każdym elemencie: czy ten element orientuje odbiorcę, pokazuje stan albo hierarchię? Jeśli nie, to „ruch kamery bez motywacji”.

## Werdykt

Fundament jest dobry: jeden akcent zamiast fioletu, zero emoji, jeden zestaw ikon, `prefers-reduced-motion`, prawdziwe linki do PR-ów i change folderów. Kłopot nie leży w palecie, tylko w warstwie ozdobników nałożonej na nią. Numerowane etykiety nad każdym H2, siatka w tle, czerwona poświata, rozmyta kula, skanlinie, narożniki „celownika”, `</>`, gradient pod kątem 135° i 30+ jednakowych paneli sprawiają, że strona czyta się jak szablon „dark dev portfolio”, a nie jak strona konkretnego developera.

Zgodnie z decyzją z 9.11 (ciemne tło, mono, czerwień zostają) rekomendacja nie zmienia stylu. **Zostawić kamerę, wyciąć ruchy bez motywacji.**

| Check | Wynik | Najgłośniejszy przykład |
| --- | --- | --- |
| Motivation | ❌ | `panel-hover` (uniesienie + czerwona poświata) na kartach, które nie są linkami |
| Eyebrows | ❌ | `02 / Doświadczenie` nad H2 „Doświadczenie”; numeracja sprzeczna między stronami |
| Telemetry | ⚠️ | „Projekt własny na produkcji” na każdej karcie, czerwona kropka statusu w hero |
| Leakage | ⚠️ | etykieta „Udowadnia:”, stopka „Laravel · PHP · Docker” przy linku do źródła strony w Vue |
| Copy voice | ⚠️ | formuła „X, nie Y” ×4, myśl „to ja odpowiadam za produkcję” ×4 |
| Containers | ❌ | 18 paneli na `/`, 14 jednakowych kart na `/skills`, karta w karcie |
| Iconography | ✅ | Lucide + simple-icons; jedyna uwaga: `Check` jako ozdobny punktor |

## Ustalenia według zapachów

### Smell 1 — Monospace eyebrows i „taktyczne meble” (najpoważniejszy)

**1.1 Etykieta z numerem nad każdym H2.** `SectionHeading.vue:18-20` rysuje `01 / O mnie` i czerwoną kreskę gradientu nad każdym nagłówkiem. Etykieta prawie zawsze powtarza tytuł:

| Etykieta | H2 |
| --- | --- |
| `02 / Doświadczenie` | Doświadczenie |
| `04 / Współpraca` | Współpraca |
| `02 / Projekty własne` | Projekty własne |
| `03 / Własne produkty` | Własne produkty na produkcji |
| `04 / Kontakt` | Porozmawiajmy |

Numeracja nie znaczy nic, a do tego jest sprzeczna:

- W nawigacji Projekty to `02`, a nagłówek `/projects` to `01 / Projekty` (`pl.json:368`).
- Na `/` sekwencja to 01, 02, **AI / Workflow**, 03, 04 (`pl.json:147`).
- `02` występuje na trzech różnych sekcjach serwisu.

To dokładnie czerwona flaga z checklisty: `01 // OVERVIEW` nad H2.
**Poprawka:** usunąć etykietę i kreskę `rule-accent` z `SectionHeading`. H2 w mono i tak niesie nagłówek. Jeśli gdzieś etykieta dodaje informację, której nie ma H2 (np. „Kontakt” nad „Porozmawiajmy”), zostawić ją jako zwykły tekst bez numeru i bez rozstrzelenia.

**1.2 Etykiety nad kartami** (`tracking-[0.25em] uppercase text-primary`):
- „Główny projekt komercyjny” nad PanelAlpha (`pl.json:372`)
- „Realizacje komercyjne” nad „Moduły WHMCS dla ModulesGarden” (`pl.json:403`)
- „Przykład od planu do wdrożenia” nad studium Root Keepera (`pl.json:151`)
- „Projekt własny na produkcji”: ta sama etykieta na **każdej** z 3 kart pod nagłówkiem „Własne produkty na produkcji” (`ProductTeaser.vue:16`, `FeaturedProjectCard.vue:20`)

**Poprawka:** usunąć wszystkie cztery. Tytuł karty i nagłówek sekcji wystarczają. Kontekst „komercyjny / własny” niesie już podział sekcji.

**1.3 Numery w nawigacji** (`SiteHeader.vue:97,142`): `01 Start 02 Projekty 03 Umiejętności 04 Kontakt`. Cztery linki nie potrzebują numeracji, bo kolejność stron nic nie znaczy.
**Poprawka:** usunąć `link.index`. Decyzja z 15.12.2026: usuwamy (plan `after-audit`, faza 9.3).

**1.4 Numery kart** `04/05/06` na `/projects` (`ProjectsView.vue:19-21`) i `01–05` przy modułach WHMCS (`CommercialProjectGroup.vue:15-17`). Plan `after-audit` (faza 3.4) już je usuwa. ✅

**1.5 Ozdobniki „terminalowe”:**
- znak `</>` (`SiteHeader.vue:76`): plan, faza 6, zamienia go na znak SK ✅
- `.grid-lines` w tle hero i `/contact` (`HomeView.vue:26`, `ContactView.vue:14`)
- `.corner-frame`, narożniki celownika wokół zdjęcia (`HomeView.vue:40`, `main.css` `.corner-frame`)
- `.duotone-scan`, skanlinie CRT na zdjęciu (`DuotonePhoto.vue:42`)
- czerwona kropka przed etykietą hero (`HeroIntro.vue:11`)

Żaden z nich nie mówi nic o Sebastianie ani o stanie strony.
**Poprawka:** usunąć siatkę, narożniki, skanlinie i kropkę. Czerwona nakładka zdjęcia zostaje (decyzja z audytu 4.12), bo jest motywowana: zdjęcie w palecie strony.

**Uwaga:** etykiety `dt` w „W skrócie” (`SummaryPanel.vue:925`) to prawdziwe etykiety listy definicji, więc są OK. Wystarczy zdjąć rozstrzelenie (plan, faza 3.5). Numery kroków `01–04` w sekcji AI też są OK, bo to uporządkowany proces.

### Smell 2 — Przeciek kontekstu (brief i warsztat zamiast treści)

Na portfolio developera stack i szczegóły implementacji projektów **są** treścią: to ich rekruter szuka. Przeciekiem jest co innego: zdania o tym, *jak powstała ta strona* albo *co karta miała udowodnić* według briefu.

**2.1 Etykieta „Udowadnia:”** (`pl.json:57`, `ProductTeaser.vue:24`). To cel z briefu („każda karta ma udowadniać kompetencję”) wystawiony jako etykieta UI. Treść też zdradza brief: „**Ten sam** backend z innym frontendem” (Root Keeper) odnosi się do porównania, którego czytelnik nie widzi.
**Poprawka:** usunąć etykietę i przepisać zdanie jako zwykły opis, np. „Laravel 13, PostgreSQL i Inertia; ADR, changelog i testy Pest w CI.”

**2.2 Stopka „Laravel · PHP · Docker / Źródło”** (`SiteFooter.vue:51-53`, `pl.json:54`). Obok linku do repo tej strony wygląda jak „zbudowane w…”, a strona jest w Vue i Vite. Jeśli to stack Sebastiana, to dubluje „W skrócie”. Jeśli stack strony, to jest nieprawdziwy.
**Poprawka:** usunąć `footerStack`. Link „Źródło” zostaje, bo to autentyczny artefakt.

**2.3 Hero: „…w procesie z testami i review, który ma publiczne dowody”** (`pl.json:88`). „Ma publiczne dowody” to strategia z briefu wypowiedziana na głos.
**Poprawka:** pokazać dowód, zamiast go zapowiadać, np. „…w procesie z testami i review; plany i PR-y są w publicznych repozytoriach.” Albo uciąć zdanie, bo sekcja AI i tak to pokazuje.

**2.4 Pole `level` w umiejętnościach** (`pl.json:264-300`, `SkillBadge.vue:827`) to odpowiednik `relation: known` jako etykiety. Pole nazywa się „poziom”, a zawiera „Produkty własne” (PostgreSQL), „Produkt komercyjny” (MySQL), „Środowiska” (Docker), „Vue i React” (TypeScript). Pod spodem `usedIn` mówi to samo konkretniej.
**Poprawka:** usunąć `level` z widoku i zostawić `usedIn`. Albo wpisać tam prawdziwy poziom i lata.

**2.5 CV** (`pl.json:127`): „Wszystko poniżej pochodzi z tych samych danych co reszta serwisu”. To architektura strony, a nie informacja dla czytelnika CV. Dziś to uśpione, bo trasa `/cv` jest wyłączona (`routes.ts:23`), ale wróci w fazie 7 planu.
**Poprawka:** usunąć zdanie.

**2.6 Drobne:** „Engine obsługują też agenci AI przez MCP.” (`pl.json:395`) to fakt o cudzym produkcie, a nie o wkładzie Sebastiana. Do rozważenia.

### Smell 3 — Odznaki i „telemetria”

Brak pulsowania i brak animowanych odznak ✅. `wipBadge` istnieje, ale żaden projekt go nie używa.

**3.1 „Projekt własny na produkcji”** na każdej karcie (zob. 1.2) to odznaka stanu stałego, odpowiednik `LIVE` na stronie statycznej. Usunąć.

**3.2 Kafelek KPI „5 samodzielnie zaimplementowanych modułów WHMCS”** (`CommercialProjectGroup.vue:47-50`, wariant `compact` na `/`). Duża czerwona cyfra z kreską **zamiast** listy pięciu nazw. Liczba 5 nie robi wrażenia, a nazwy modułów są konkretne.
**Poprawka:** na `/` wypisać 5 nazw w jednej linii, bez cyfry.

**3.3 Licznik archiwum zmian** (`AiWorkflowSection.vue:193`) zostaje ✅. Liczba pochodzi z buildu, jest podlinkowana do trzech archiwów i jest prawdziwa. To jedyny „duży numer”, który ma motywację.

### Smell 4 — Aurora i gradienty (bez fioletu, ale z tym samym odruchem)

Paleta przechodzi ✅: neutralne tło i jeden akcent marki. Są jednak wszystkie ozdobne efekty, które wytyka przewodnik:

| Element | Gdzie | Ocena |
| --- | --- | --- |
| `.gradient-hero`: dwie czerwone plamy radialne | hero `/` i góra `/projects`, `/skills`, `/contact`, `/cv` | aurora, usunąć lub zostawić tylko w hero `/` (plan, faza 4: przygasić do 1/3) |
| rozmyta kula `bg-primary/10 blur-3xl` | `PanelAlphaFeature.vue:14` | „ambient glowing orb” wprost, usunąć |
| `.text-gradient` pod kątem 135° | `HeroIntro.vue:28` | „135° diagonal gradient” wprost; płaska czerwień `#e63946` zrobi to samo pewniej |
| `.panel`: gradient 160° z domieszką czerwieni i wewnętrzny highlight | `main.css` `.panel` | ledwo widoczny, a dodaje szum; płaskie `--color-card` |
| `.rule-accent`: kreska z gradientem | `SectionHeading.vue:20` | odpada razem z etykietą (1.1) |
| `backdrop-blur-xl` w headerze | `SiteHeader.vue:67` | glassmorphism, ale funkcjonalny (sticky header nad treścią); można zostawić albo zrobić pełne tło |

**4.1 Fałszywa afordancja: `.panel-hover` na elementach, których nie da się kliknąć.** To najważniejsze ustalenie „Motivation” w całym audycie. Uniesienie o 2 px, czerwona ramka i czerwona poświata 60 px mówią „kliknij mnie” na:
- `SkillBadge.vue:14`: 7 umiejętności, w ogóle nieklikalne
- `ProductTeaser.vue:20`, `FeaturedProjectCard.vue:16`, `PanelAlphaFeature.vue:11`: klikalne są tylko linki w środku
- `ProjectCard.vue:34`: do tego ikona `ArrowUpRight` w prawym górnym rogu czerwienieje na hover (`ProjectCard.vue:45-47`), a karta nie jest linkiem

Jedyny motywowany przypadek to `SocialLinkRow.vue:34`, bo tam cała karta jest linkiem ✅.
**Poprawka:** zdjąć `panel-hover` wszędzie poza `SocialLinkRow`. Zdjąć strzałkę z rogu `ProjectCard` albo zrobić z całej karty link (wtedy hover jest uzasadniony).

### Smell 5 — Karty i karty w kartach

Policzone panele (`.panel`) na `/`: W skrócie 1, PanelAlpha 1, WHMCS 1, studium przypadku 1, dowody 5, kroki 4, produkty 3, współpraca 2, czyli **18**. Na `/skills`: 7 + 7 = **14 identycznych kart** w sztywnej siatce, co odpowiada czerwonej fladze „12 identical rounded bordered cards”.

Karta w karcie:
- `CommercialProjectGroup` (panel) zawiera 5 × `CommercialProjectItem` z własną ramką i tłem (`CommercialProjectItem.vue:10`)
- w `SkillBadge` ikona siedzi w ramce wewnątrz panelu
- każdy tag to ramka wewnątrz panelu (po 5–11 na kartę)

Najlepszy fragment strony to „O mnie”: zwykłe akapity, bez karty. To wzorzec do powielenia.

**Poprawki (od największego efektu):**
1. **`/skills`:** stack podstawowy jako lista z kreskami rozdzielającymi (nazwa | gdzie użyte), a kompetencje jako 7 wierszy: nagłówek, a pod nim tagi jako zwykły tekst rozdzielony `·`. Zero paneli.
2. **Sekcja AI:** 5 dowodów jako zwykła lista linków z jednym zdaniem każdy, a 4 kroki jako `ol` z kreskami między pozycjami. Panel tylko dla studium przypadku, które jest najważniejsze. Plan `after-audit` (faza 5.2) i tak przenosi dowody na `/workflow`.
3. **Moduły WHMCS na `/projects`:** lista z kreskami zamiast 5 kart w karcie.
4. **Tagi:** bez ramek, tekst mono w kolorze `muted` rozdzielony `·`. Ramki pigułek dublują ramkę karty.
5. **Asymetria:** PanelAlpha jako duży blok, produkty mniejsze. Hierarchię już daje `PanelAlphaFeature`; reszta nie musi wyglądać tak samo „ważnie”.

### Smell 6 — Emoji i ikony

Zero emoji w UI i treściach ✅. Lucide + simple-icons, spójna grubość ✅. `ArrowUpRight` przy linkach zewnętrznych jest funkcjonalny ✅.

**6.1 `Check` jako punktor** (`PanelAlphaFeature.vue:76,83`, `FeaturedProjectCard.vue:31`). Ptaszek znaczy „zrobione / zweryfikowane”, a tu jest ozdobnym punktorem przy obowiązkach. Zwykła lista z markerem `–` albo `marker:text-muted-foreground` wystarczy.

### Smell 7 — Ton tekstów

Polski tekst jest w większości konkretny i ludzki („Kwoty w groszach jako liczby całkowite, nigdy float” to dobry przykład). Zbiera się jednak kilka odcisków palców LLM:

**7.1 Formuła „X, nie Y”** ×4 w sekcji AI (`pl.json:183,193,198,244`):
- „…przepływ testowany w CI, **nie** skrypt w szufladzie”
- „…przy każdym PR, **nie** odpalany ręcznie”
- „…logika domenowa, **nie tylko** UI”
- „Czerwony test to sygnał, **nie** przeszkoda do obejścia”

Pojedynczo każda jest w porządku, ale cztery w jednej sekcji to już wzór.
**Poprawka:** zostawić najwyżej jedną, a resztę uciąć po przecinku.

**7.2 Ta sama myśl powtórzona 4×:** „to ja odpowiadam za to, co trafia na produkcję” / „testy i review decydują, co zostaje / co trafia na produkcję” (`pl.json:142,149,251,581`). „Produkc*” pada w `pl.json` 20 razy. Zamykające zdanie-aforyzm „Agent przyspiesza pisanie. Kontekst, testy i review decydują, co z tego zostaje.” (`pl.json:251`) jest klasycznym podsumowaniem-sloganem.
**Poprawka:** powiedzieć to raz, w podtytule sekcji AI, i usunąć `closing`.

**7.3 Podtytuły-spisy treści**, które opowiadają, co jest niżej, zamiast coś powiedzieć:
- „Zakres mojej pracy przy PanelAlpha, w tym wkład w…, oraz moduły WHMCS dla ModulesGarden.” (`pl.json:366`)
- „Produkty i narzędzia, które rozwijałem komercyjnie — uzupełnione wybranymi projektami własnymi.” (`pl.json:370`)
- „Stack, w którym buduję i utrzymuję produkcyjny backend — oraz kompetencje uzupełniające…” (`pl.json:256`)

**Poprawka:** usunąć albo zamienić na fakt, którego nie ma niżej.

**7.4 Opisy powtarzające tagi** na `/skills`. „Billing: Tworzę moduły … WHMCS, w tym Stripe.”, a pod spodem tagi `WHMCS` `Stripe`. Tak samo „Integracje infrastrukturalne” i „Jakość i testy”. To odpowiednik podpowiedzi obok przycisku, która powtarza przycisk.
**Poprawka:** zostawić opis tylko tam, gdzie dodaje coś, czego tagi nie mówią (konkret w stylu „najwyżej dwoje rodziców, brak cykli” z Root Keepera), a w pozostałych kategoriach same tagi.

**7.5 Podpowiedź powtarzająca przycisk:** „Zapisz jako PDF” plus „Otwiera okno drukowania; wybierz „Zapisz jako PDF”.” (`pl.json:129`, `CvView.vue:37`). To przykład wprost z przewodnika. Uśpione razem z `/cv`.

**7.6 Potrójne „na produkcji”** w jednym bloku: nagłówek „Własne produkty na produkcji”, podtytuł „…utrzymuję na własnym VPS-ie” i etykieta karty „Projekt własny na produkcji” ×3. Po poprawkach 1.2 i 7.3 zostaje jedno.

**Poza przewodnikiem:**
- „Zainteresowany współpracą…?” (`pl.json:592`) zwraca się tylko do mężczyzn. Neutralnie: „Chcesz porozmawiać o współpracy albo o backendzie w PHP i Laravelu? Napisz — zwykle odpisuję w ciągu dnia.”
- „Ogarniam WordPressy — WP Cloud, backupy, themes i plugins.” odstaje rejestrem od reszty.

### Smell 8 — „Tasteful AI trap”

Nie dotyczy w wersji z przewodnika (owsiany papier, serif, terakota). Ciemne tło, JetBrains Mono i jedna jaskrawa czerwień to jednak **ciemny odpowiednik tej pułapki dla portfolio developerów**. Mono jest tu motywowane, bo domeną jest kod, a decyzja z 9.11 słusznie go zostawia. Szablonowe są ozdobniki z punktów 1.5 i 4: siatka, `</>`, numerowane etykiety, poświaty i skanlinie. Wyróżnik ma dać to, czego szablon nie ma: prawdziwe PR-y, licznik archiwum, zrzuty produktów, liczby z buildu.

## Co działa — nie ruszać

- „O mnie”: proza bez kontenera, konkretne fakty, osobisty ostatni akapit.
- Studium przypadku Root Keepera: problem, rozwiązanie, czas, link do folderu i PR. To najmocniej „umotywowany” blok strony.
- Licznik archiwum z buildu i linki do archiwów.
- Highlights produktów (grosze jako int, daty częściowe z aktów, passkey): literalne i sprawdzalne.
- Jeden akcent, brak emoji, `prefers-reduced-motion`, widoczny fokus, `aria-hidden` na ozdobnikach.
- Link do źródła strony w stopce.

## Relacja do planu `after-audit`

| Ustalenie | Plan `after-audit` | Status |
| --- | --- | --- |
| 1.1 etykiety nad H2 | Faza 3.4 usuwa numery, ale **zostawia etykietę** jako `.eyebrow` | ⚠️ Rozszerzyć: usunąć etykiety, które powtarzają H2 |
| 1.2 etykiety nad kartami | Faza 3.5 tylko je restyluje | ⚠️ Rozszerzyć: usunąć |
| 1.3 numery w nawigacji | Faza 3.4: „zostają” | ✅ Rozstrzygnięte 15.12: usunąć (faza 9.3) |
| 1.4 numery kart | Faza 3.4 | ✅ Pokryte |
| 1.5 `</>` | Faza 6 | ✅ Pokryte |
| 1.5 siatka, narożniki, skanlinie, kropka | — | 🆕 Nowe |
| 2.x przecieki (Udowadnia, stopka, hero, `level`, CV) | — | 🆕 Nowe |
| 3.2 kafelek „5 modułów” | — | 🆕 Nowe |
| 4 gradient hero, panel | Faza 4.2 przygasza | ✅ Częściowo; kula, `text-gradient` 🆕 |
| 4.1 `panel-hover` na nieklikalnych | — | 🆕 Nowe, priorytet |
| 5 karty | Faza 3.3 „jeden kontener” dotyczy szerokości, nie kart; faza 5.2 przenosi dowody | 🆕 W większości nowe |
| 7.x ton | Faza 5.4 skraca „Współpracę” do zdania | ✅ Częściowo; reszta 🆕 |

## Kolejność

**Szybkie (treść i usunięcia, ok. 1 wieczór):**
- 4.1 zdjąć `panel-hover` z nieklikalnych kart i strzałkę z `ProjectCard`
- 2.1 „Udowadnia”, 2.2 stopka, 2.3 hero, 2.4 `level`
- 1.2 i 3.1 etykiety nad kartami
- 7.1, 7.2, 7.3 i 7.6 copy

**Średnie (struktura):**
- 1.1 `SectionHeading` bez etykiety i kreski
- 1.5 siatka, narożniki, skanlinie, kropka
- 4: kula, `text-gradient` na płaską czerwień, płaski `.panel`
- 3.2 lista modułów zamiast cyfry
- 6.1 punktory

**Większe:**
- 5: `/skills` bez kart, sekcja AI i moduły WHMCS jako listy, tagi bez ramek

Zgodnie z regułą projektu każda zmiana zaczyna się od testu, który ją utrwala. Przykłady:
- test treści: `pl.json` i `en.json` nie zawierają `provesLabel` ani `footerStack`
- E2E: element z `:hover`-transformacją jest `a` albo zawiera się w `a`
- E2E: żadne `[data-section-label]` nie powtarza tekstu H2

Najprościej dopisać to jako fazę do `context/changes/after-audit/plan.md` albo otworzyć osobną zmianę przez `/10x-new`.
