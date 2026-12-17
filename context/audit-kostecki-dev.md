# Audyt wizualny kostecki.dev

Dec 4, 2026 · @Sebastian Kostecki

## Podsumowanie

Strona wygląda profesjonalnie i spójnie, a hero w kilka sekund mówi rekruterowi, kim jesteś i w czym pracujesz. Tracisz głównie na drobnych niespójnościach (tytuł roli, daty, numeracja, siatka), na zdjęciu w czerwonym duotonie i na kolejności sekcji: na telefonie produkty ze zrzutami ekranu zaczynają się dopiero na 10. ekranie.

Dla klienta strona działa słabiej niż dla rekrutera. Oferta współpracy jest na samym dole, wygląda najskromniej ze wszystkich sekcji i prowadzi do ogólnej strony kontaktu.

| Obszar | Ocena (1–5) | Dlaczego |
| --- | --- | --- |
| Pierwsze wrażenie (hero) | 4 | Imię, specjalizacja, hasło i karta „At a glance” bez przewijania; brak zdjęcia i CV |
| Spójność systemu wizualnego | 4 | 2 fonty, 1 akcent, powtarzalne karty i tagi; odstępstwa w siatce i numeracji |
| Czytelność | 3,5 | Tekst główny ma kontrast 7,6:1, ale dużo etykiet 10–12 px w monospace z szerokim rozstrzeleniem |
| Mobile | 3,5 | Układ się nie rozjeżdża, ale strona główna to ok. 14 ekranów, a linki mają 16 px wysokości |
| Dla rekrutera | 4 | Konkretny stack, produkcja, linki do kodu; brakuje dat zatrudnienia i CV |
| Dla klienta | 2,5 | Oferta na końcu, bez dowodów od klientów i bez informacji, jak wygląda współpraca |

Oceny to moja ocena ekspercka, nie wynik narzędzia.

## Decyzje

Ustalone 4 grudnia 2026: strona jest przede wszystkim dla rekrutera. Te wybory mają pierwszeństwo przed rekomendacjami w dalszych sekcjach.

| Temat | Decyzja |
| --- | --- |
| Główny odbiorca | Rekruter; klient dostaje krótką furtkę do kontaktu |
| Tytuł roli | ~~„PHP / Laravel Developer”~~ Rewizja 16.12.2026: „Backend Developer (PHP / Laravel)” zostaje, z hasłem „backends that run in production” na stronie, GitHubie i w CV; na LinkedInie sam tytuł |
| Nagłówki | Monospace zostaje |
| Zdjęcie | Czerwona nakładka zostaje; zdjęcie przechodzi do hero |
| Logo | Własny znak zamiast `</>` |
| Sekcja AI | Skrócona, projekty przed nią |
| Work with me | Jedno zdanie z linkiem do kontaktu |
| CV | PDF po angielsku i po polsku |
| Adresy PL/EN | Później, po poprawkach wizualnych |
| Czerwień | Tylko przyciski, zdjęcie i 1–2 wyróżnienia na ekran |

## Co działa dobrze — nie ruszać

- **Hero z kartą „At a glance”.** Rola, doświadczenie, stack, produkcja, AI i e-mail w jednym bloku, widoczne bez przewijania. Rekruter dostaje odpowiedzi na swoje pierwsze pytania w kilka sekund.
- **Wyrazisty, techniczny charakter.** JetBrains Mono w nagłówkach, Work Sans w tekście, ciemne tło #0C0C0E i jeden akcent #E63946. Strona wygląda jak strona developera, a nie gotowy szablon.
- **Format „Problem / What was built / Time”** w case study Root Keeper. Konkretny i czytelny — warto go powtórzyć przy PanelAlpha.
- **Linia „Proves:” przy każdym produkcie.** Od razu mówi, co dany projekt udowadnia.
- **Dobre podstawy techniczne.** Kontrast tekstu głównego 7,6:1, link „Skip to content”, widoczny focus przy nawigacji klawiaturą, poprawna hierarchia nagłówków, opisowe teksty alternatywne, OG image i favicon.
- **Lekkość.** Ok. 0,5 MB na stronie głównej, obrazy WebP z lazy loadingiem, zero błędów w konsoli. Tablet (768 px) wygląda poprawnie, karta „At a glance” przechodzi tam na 2 kolumny.

## Perspektywa rekrutera

W 30 sekund rekruter dowie się, że jesteś developerem PHP/Laravel z 4 latami doświadczenia komercyjnego. Gubi się na detalach, które osłabiają wrażenie precyzji.

1. **Dwa różne tytuły roli.** Hero, meta description, OG image i stopka mówią „Backend Developer”, a karta PanelAlpha (na głównej i w /projects) — „Full-stack Developer”. Rekruter porównuje stronę z LinkedInem. Wybierz jeden tytuł — jeśli na LinkedInie jesteś Full-stack Developer (PHP / Laravel + Vue), strona powinna mówić dokładnie to samo.
2. **Brak dat zatrudnienia.** PanelAlpha ma „4 years”, a ModulesGarden na stronie głównej nie ma dat wcale (07–11.2022 widać tylko w /projects). Rekruterzy czytają osie czasu: „11.2022 – obecnie” i „07–11.2022”.
3. **Brak CV do pobrania.** Rekruter często musi wkleić CV do systemu ATS albo przesłać je managerowi. Drugi, obramowany przycisk „CV (PDF)” obok „Let's talk” rozwiązuje to bez zmiany układu hero.
4. **Zdjęcie jest daleko i w czerwonym duotonie.** Pojawia się dopiero w sekcji About, a filtr (grayscale + czerwona nakładka) nadaje twarzy zaczerwieniony odcień. Szczegóły w sekcji o detalach wizualnych.
5. **Lokalizacja schowana na końcu About.** Lublin pada w ostatnim akapicie. Wiersz „Lublin, Polska · zdalnie / hybrydowo” w karcie „At a glance” odpowiada na jedno z pierwszych pytań rekrutera. Nie musi to być deklaracja dostępności — wystarczy lokalizacja i preferowany tryb pracy.
6. **Sekcja AI jest większa niż doświadczenie.** Na desktopie ma 1654 px wysokości, a Experience 1146 px. Proces z agentami to Twój wyróżnik, ale rekruter szukający „Laravel, 4 lata” przewija całą metodologię, zanim zobaczy działające produkty.

## Perspektywa klienta

Klient nie znajdzie na stronie głównej mocnego powodu, żeby napisać właśnie do Ciebie. Oferta jest na samym dole, wizualnie najskromniejsza i kończy się ogólną stroną kontaktu.

- **„Work with me” to najsłabsza wizualnie sekcja.** Dwie karty z samym tekstem, bez ikon, przykładów i wyniku. Wcześniejsze sekcje mają zrzuty ekranu, liczby i linki, ta nie ma nic, co przyciąga wzrok.
- **„After hours, I take on projects” osłabia ofertę.** To uczciwe, ale klient czyta „mało czasu”. Zamień na konkret o dostępności, np. ile projektów bierzesz naraz i w jakim czasie odpowiadasz.
- **Brak dowodów od klientów.** Nie ma opinii, nazw firm ani wyników biznesowych. Wszystkie dowody są techniczne (Larastan, Pest, CI) — przekonują developera, mniej właściciela produktu. Nawet jedna rekomendacja od przełożonego z LinkedIna zmienia odbiór.
- **Każda usługa bez dowodu.** Przy „Laravel backend for your product” podlinkuj Domowego Skarbnika, przy „AI agents in your team's workflow” — case study Root Keeper.
- **„Tell me what you're building” prowadzi na ogólny /contact.** Tam jest „chatting about PHP and Laravel backends” i 3 linki. Klient nie wie, co napisać. Dodaj krótką listę „co warto podać” (cel, termin, budżet orientacyjny, obecny stack) albo prosty formularz.
- **Brak informacji o formie współpracy.** Klient chce wiedzieć, jak wygląda pierwszy krok, forma rozliczenia i czas odpowiedzi. „I usually reply within a day” z /contact przenieś też do „Work with me”.

## Spójność i detale wizualne

Najpilniejszy jest kontrast przycisków: biały tekst na #E63946 ma 4,17:1, a WCAG AA wymaga 4,5:1 dla tekstu 14 px. Reszta to drobiazgi, które razem dają wrażenie „prawie dopracowane”.

| Problem | Gdzie | Poprawka |
| --- | --- | --- |
| Kontrast przycisków 4,17:1 | Let's talk, View PanelAlpha, Live app, Tell me what you're building, aktywny EN | Tło przycisków #D62F3D (4,85:1 z białym). Linki na ciemnym tle zostaw w #E63946 (4,69:1) — jeden czerwony nie spełni obu warunków naraz |
| Siatka przesunięta o 32 px | Strona główna przy 1440 px: logo, H1 i stopka zaczynają się na 169 px, sekcje od About na 137 px | Jeden kontener (ta sama max-width i padding) dla headera, hero, sekcji i stopki. Na /projects i na tablecie jest równo |
| Niespójna numeracja | „01 About”, „02 Experience”, potem „AI / Workflow” bez numeru, „03”, „04”; w /projects małe karty mają 04–06, a duże nie mają numerów | Ponumeruj wszystko albo usuń numery z etykiet sekcji (w nawigacji mogą zostać) |
| Zdjęcie w czerwonym duotonie | About | Naturalne kolory albo czysty grayscale bez czerwonej nakładki, ciepłe światło. Rozważ małe zdjęcie w karcie „At a glance” |
| Pusta miniatura Root Keeper | Strona główna | Kadr 16:9 ucina tekst i zostaje ciemnozielony ekran z trzema prostokątami. Pokaż drzewo z kilkoma osobami albo kartę osoby ze źródłami |
| Osierocone karty | 5 kart „change folder” w 2 kolumnach; 7 kafli Core stack w 3 kolumnach; 7 grup umiejętności i 5 modułów WHMCS w 2 kolumnach | Liczba kart dopasowana do siatki albo ostatnia karta na pełną szerokość |
| Mały tekst monospace | Tagi 11 px, etykiety 10–12 px wielkimi literami z rozstrzeleniem do 3,6 px (0,3 em) | Minimum 12 px, rozstrzelenie ok. 0,1 em |
| Za dużo czerwieni | Ok. 20 czerwonych linków, wszystkie etykiety, ikony umiejętności, zdjęcie, poświata w tle | Czerwień tylko dla przycisków i najważniejszych wyróżnień — wtedy CTA bardziej się odcinają. Ikony w /skills (czerwone logo na ciemnoczerwonym tle) są przy tym mało czytelne |
| Polskie nazwy w wersji EN | Domowy Skarbnik, Nawigator dnia, Rozgadana Jana; zrzut Skarbnika z menu po angielsku i treścią po polsku | Krótki angielski podtytuł przy nazwie, np. „household budget app” |
| Różne style linków | /projects: „Live demo” czerwony, „Source” szary | Jeden styl dla linków wychodzących |

Kolorystykę zostaw — porównanie z innymi stronami (niżej) pokazuje, że nie odstaje. Jedyną zmianą stylu wartą rozważenia są nagłówki w monospace.

## Kolorystyka na tle innych stron

Kolorystyka nie jest problemem. W Polsce ciemny motyw ma 7 z 12 porównanych stron developerów i freelancerów, a czerwień na ciemnym tle — 3, w tym [devcrafted.pl](https://devcrafted.pl), który przy tych samych kolorach skutecznie sprzedaje usługi. W USA dominuje jasny motyw (8 z 12), ale ciemne strony, jak [brittanychiang.com](https://brittanychiang.com), też działają dobrze.

Nietypowe są dwie rzeczy:

- **Monospace we wszystkich nagłówkach.** Ma go 1 strona na 24 — wizytówka, która niczego nie sprzedaje. Strony najbardziej podobne do Twojej ([mkaczmarczyk.com](https://mkaczmarczyk.com), devcrafted.pl, [przeprogramowani.pl](https://przeprogramowani.pl)) używają mono tylko w etykietach i menu, a nagłówki składają w sans. Charakter zostaje „developerski”, a tekst czyta się lżej.
- **Zdjęcie w czerwonym duotonie, schowane w About.** Połowa polskich stron pokazuje twarz w naturalnych kolorach na pierwszym ekranie. Duoton ma tylko [mattstauffer.com](https://mattstauffer.com) — w ciepłym fiolecie i w hero.

Uwaga na skojarzenie: logo `</>`, etykiety z kreską, ciemne tło i karminowy akcent to także znaki rozpoznawcze przeprogramowani.pl. W polskiej społeczności, która zna 10xDevs, Twoja strona może się kojarzyć z ich marką.

Różnicę między Tobą a najlepszymi robi struktura, nie paleta: CV i daty dla rekrutera, oferta z dowodami na pierwszym ekranie dla klienta. Pełna tabela 24 stron: Porównanie stron

## Mobile i dostępność

Na telefonie (375 px) układ się nie rozjeżdża i nie ma poziomego przewijania, ale strona główna ma 11 287 px, czyli ok. 14 ekranów. Sama sekcja AI zajmuje prawie 4 ekrany, więc produkty ze zrzutami zaczynają się dopiero na 10. ekranie.

&#91;embedded content: Zmierzone w przeglądarce 4.12.2026 na kostecki.dev przy 375 × 812 px; granice sekcji wg pozycji nagłówków\]

- **Za małe obszary klikania.** Linki tekstowe (Change folder, Pull request, GitHub, budget.kostecki.dev itd.) mają 16 px wysokości; 28 elementów klikanych ma mniej niż 32 px. Minimum WCAG 2.2 to 24 px, wygodnie 44 px — wystarczy pionowy padding.
- **Dużo bardzo małego tekstu.** 47 fragmentów tekstu ma poniżej 12 px.
- **Łamanie etykiety w hero.** „BACKEND DEVELOPER / PHP ·” mieści się w pierwszej linii, a „LARAVEL” zostaje samo w drugiej. Mniejsze rozstrzelenie albo krótsza wersja na mobile.
- **Menu mobilne działa** i ma przełącznik języka; przycisk kontaktu w menu skróci drogę do wiadomości.
- **PL i EN pod jednym adresem.** Język trzyma localStorage, więc nie wyślesz polskiemu rekruterowi linku do polskiej wersji, a Google indeksuje tylko jedną. Osobne adresy (np. /pl/…) z hreflang rozwiązują oba problemy.

## Plan poprawek

Zacznij od szybkich poprawek — to jeden wieczór pracy i usuwa większość rzeczy, które rekruter może zauważyć.

### Szybkie (ok. 1 wieczór)

- [ ] Tło przycisków #D62F3D zamiast #E63946 (kontrast 4,85:1)
- [ ] „Backend Developer (PHP / Laravel)” w hero, meta, OG image i stopce (już jest); hasło „backends that run in production” zostaje; na karcie PanelAlpha stanowisko z umowy
- [ ] LinkedIn: nagłówek „Backend Developer (PHP / Laravel)”; GitHub: rola „Backend Developer (PHP / Laravel)” z hasłem „backends that run in production”
- [ ] Daty na stronie głównej: „11.2022 – obecnie” przy PanelAlpha, „07–11.2022” przy ModulesGarden
- [ ] Przycisk „CV (PDF)” w hero obok „Let's talk”, plik EN lub PL zależnie od języka strony
- [ ] Kontener sekcji na stronie głównej wyrównany do headera (różnica 32 px)
- [ ] Numer dla sekcji AI albo brak numerów we wszystkich etykietach
- [ ] Lokalizacja i tryb pracy w karcie „At a glance”

### Średnie (weekend)

- [ ] CV jako PDF po angielsku i po polsku
- [ ] Zdjęcie z obecną nakładką przeniesione do hero (np. przy karcie „At a glance”)
- [ ] Czerwień tylko dla przycisków, zdjęcia i 1–2 wyróżnień na ekran; etykiety i linki w bieli lub szarości, poświata przygaszona
- [ ] Własny znak zamiast `</>` (np. monogram SK)
- [ ] Projekty przed sekcją AI; w sekcji AI zostają case study, liczba 229 i 4 filary, lista „change folderów” na osobną podstronę
- [ ] „Work with me” skrócone do jednego zdania z linkiem do kontaktu
- [ ] Nowa miniatura Root Keeper
- [ ] Siatki bez osieroconych kart
- [ ] Tagi i etykiety min. 12 px, rozstrzelenie ok. 0,1 em; linki z obszarem klikania min. 24 px

### Później

- [ ] Osobne adresy PL i EN z hreflang
- [ ] Rekomendacja od przełożonego na stronie (pomaga też przy rekruterze)
- [ ] /contact z listą „co warto podać”

## Zakres

Sprawdzone 4 grudnia 2026 na [kostecki.dev](https://kostecki.dev): strona główna, [/projects](https://kostecki.dev/projects), [/skills](https://kostecki.dev/skills) i [/contact](https://kostecki.dev/contact) w wersji EN oraz hero w wersji PL. Szerokości 1440 px, 768 px i 375 px. Kontrast, fonty, rozmiary i pozycje elementów zmierzone w przeglądarce na obliczonych stylach (kontrast wg WCAG 2.x).
