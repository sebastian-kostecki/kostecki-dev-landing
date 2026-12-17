---
change_id: after-audit
title: Poprawki po audycie wizualnym kostecki.dev
status: impl_reviewed
created: 2026-12-04
updated: 2026-12-17
archived_at: null
---

## Notes

na postawie nowego pliku w audit

Źródło: `context/audit-kostecki-dev.md` (Audyt wizualny kostecki.dev, 4.12.2026). Sekcja „Decyzje” ma pierwszeństwo przed rekomendacjami w dalszych sekcjach.

Zakres (decyzja 2026-12-04): cały audyt — szybkie, średnie i „później” w jednej zmianie, podzielone na fazy planu.

Faza 9 (dodana 2026-12-15): audyt `context/audit-ui-smells-2026-12-15.md`. Decyzja z 15.12: numery w nawigacji usuwamy, wbrew wcześniejszej fazie 3.4.

Rola (decyzja 2026-12-16): zostaje „Backend Developer (PHP / Laravel)”, wbrew „Decyzjom” audytu z 4.12 („PHP / Laravel Developer”). Faza 2 nie zmienia roli.

Hasło (decyzja 2026-12-16, po fazie 2): bez „backends that run in production” / „który działa na produkcji” w żadnym tekście. Nagłówek hero: „Backend w PHP i Laravelu.” Dotyczy też Overview, „Desired End State”, fazy 2.3, 7.2 (CV) i 7.7 (bio GitHub) w plan.md, których bloków nie edytujemy: implementując te fazy, pomijamy hasło.

Zdjęcie (decyzja 2026-12-16, po fazie 5): zostaje w sekcji „O mnie”, nie w karcie „W skrócie” (80 px było za małe). Dotyczy Overview/„Desired End State”, fazy 5.5 i 5.6 oraz „Zdjęcie w karcie” w Testing Strategy w plan.md (bloków nie edytujemy). Faza 9.4 usuwa `.corner-frame` także ze zdjęcia w „O mnie”.

Faza 5, notatka 5.5: na telefonie (375x812) nagłówek „Własne produkty” jest na ok. 5,8 ekranu (4711 px), wcześniej ok. 10,1 ekranu (8168 px).

Stanowisko (decyzja 2026-12-17, przegląd implementacji F4): „Backend Developer” na karcie PanelAlpha to nazwa stanowiska z umowy (krok 2.5, commit a204e43). „Full-stack Developer” z LinkedIna jest wycofane, więc wyjątek dla „full-stack” w `positioning.spec.ts` został usunięty, a wiersz „Rola (2026-11-30, rewizja)” w `site-focus.md` poprawiony.

Odstępstwa od brzmienia planu (przegląd implementacji 2026-12-17, F7), wszystkie świadome:
- Faza 9.6: `description` zniknął ze wszystkich 7 kategorii umiejętności (plan wymieniał 4). Powód ten sam co w audycie UI smells: opis kategorii powtarzał nagłówek. Test sprawdza tylko pierwsze 4, bo tyle wymieniał plan.
- Faza 4: test budżetu czerwieni pomija też `[data-hero-accent]` (plan wymieniał przycisk, zdjęcie, focus i selection). Akcent hero zostaje czerwony z decyzji fazy 4, więc nie zajmuje jednego z dwóch miejsc w paśmie. `--color-primary-strong-hover` nie jest w `TOKENS` (jest wariantem hover przycisku, który i tak jest pomijany), komentarz w teście poprawiony.
- Faza 8: `scripts/check-nginx.sh` dostał sprawdzenia `/en/…` i polskiego 404, choć plan mówił, że konfiguracji serwera nie ruszamy. Sama konfiguracja nginx jest bez zmian.
- Widok `CvView` (jeszcze nieopublikowany) zostawia czerwone etykiety do druku, bo kolor w druku jest decyzją fazy 7.

Faza 7, 2026-12-17: PDF-y CV wygenerowane z `context/cv/*.html` (Chromium, Work Sans) i wystawione w `public/cv/`. Sprawdzenie 7.7 znalazło błąd: na 375 px `/contact` przewijał się w bok o 3 px (panele kontaktu w niejawnej kolumnie siatki); poprawka i test regresji w 6a10983. Otwarte kroki ręczne Sebastiana: 5.4 (zrzut Root Keepera, aplikacja ma prawdziwe dane za logowaniem, więc nie robimy go automatem) i 7.6 (LinkedIn i bio GitHub: „Backend Developer (PHP / Laravel)”, bez hasła „backends that run in production”, wycofanego 2026-12-16).
