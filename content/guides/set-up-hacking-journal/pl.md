---
# Guide → lvlulcuma.com/pl/guides/set-up-hacking-journal/
title: "Załóż dziennik hakera"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 6   # position within its category
time: 20   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Sześć folderów i trzy szablony na każde laboratorium, każdy raport i każdy tydzień ćwiczeń, w zwykłych plikach Markdown, które otworzy każdy edytor, a Obsidian, jeśli go używasz, sam wypełni szablony."
visuals:
  folders:
    kind: cards
    layout: rows
    cards:
      - title: "Labs"
        text: "Jedna notatka na każde rozwiązane laboratorium."
        tags: ["Co założył programista", "Żądanie, które to złamało", "Poprawka w jednym wierszu"]
      - title: "Reports"
        text: "Jedna notatka na każdy przeczytany ujawniony raport, do tego rejestr raportów."
        tags: ["Pięć pytań", "Wiersz w rejestrze"]
      - title: "Classes"
        text: "Jedna notatka na klasę podatności, na przykład kontrolę dostępu."
        tags: ["Jej lista kontrolna z 5 punktów"]
      - title: "Targets"
        text: "Jedna notatka na program, gdy przyjdzie czas na prawdziwe."
        tags: ["Później"]
      - title: "Weekly log"
        text: "Jedna notatka na tydzień."
        tags: ["Godziny w blokach", "Rozwiązane laboratoria", "Przeczytane raporty", "Sprawdzone pomysły"]
      - title: "Templates"
        text: "Trzy szablony poniżej. Skopiuj jeden, żeby zacząć notatkę."
        tags: ["lab note", "report note", "weekly log"]
    caption: "Szósty folder, Templates, zawiera punkt wyjścia dla każdego rodzaju notatki."
  week:
    kind: route
    stages:
      - where: "Learn"
        steps: ["Notatka do każdego laboratorium, z polami u góry"]
      - where: "Redo"
        steps: ["Trzy wiersze w każdej notatce z laboratorium"]
      - where: "Read"
        steps: ["Notatka do każdego raportu", "Wiersz dla każdego w rejestrze raportów"]
      - where: "Build"
        steps: ["Lista kontrolna w notatce klasy"]
      - where: "Koniec tygodnia"
        steps: ["Tygodniowy dziennik"]
    caption: "Tydzień ćwiczeń i notatka, którą zostawia każda jego część."
  obsidian:
    kind: window
    title: "Obsidian · Settings > Core plugins > Templates"
    head: ["Ustawienie", "Wartość"]
    rows:
      - ["Template folder location", "Templates"]
      - ["Date format", "YYYY-MM-DD"]
    mark: 1
    caption: "Gdy folder jest ustawiony, <code>{{date}}</code> w szablonie zamienia się przy wstawianiu w dzisiejszą datę, na przykład <code>2027-01-05</code>."
---

Dziennik zamienia ćwiczenia w umiejętności, które zostają. Każde laboratorium, każdy przeczytany raport i każdy
sprawdzony pomysł dostaje krótką notatkę, a po kilku tygodniach te notatki pokazują wzorce, które inaczej by
umknęły: założenia, które programiści wciąż powtarzają, i testy, które wciąż znajdują błędy. Zwykłe pliki Markdown
wystarczą i otworzy je każdy edytor tekstu. Aplikacja do notatek, na przykład Obsidian, czyta te same pliki i może
wypełniać szablony za ciebie.

## Utwórz foldery

1. Utwórz folder na dziennik tam, gdzie trzymasz swoją pracę, na przykład `journal`.
2. W środku utwórz te sześć folderów:

   <!-- pic: folders -->

## Napisz szablony

Każdy szablon to plik Markdown w folderze **Templates**. Część między wierszami `---` zawiera dane notatki (w
Obsidianie to jej właściwości), a resztę wypełniasz sam. `{{date}}` jest dla Obsidiana, który wstawia dzisiejszą
datę; w innym edytorze po prostu wpisz datę w to miejsce. Szablony są po angielsku; nagłówki można przetłumaczyć na
swój język.

1. **lab note** — na każde rozwiązane laboratorium. `solved` to `blind` (samodzielnie) albo `with the solution`
   (z rozwiązaniem):

   ```markdown
   ---
   date: {{date}}
   lab:
   level:
   class:
   solved:
   minutes:
   ---

   ## What the developer assumed

   ## The request that broke it

   ## The one-line fix
   ```
2. **report note** — na każdy przeczytany ujawniony raport. Krótką odpowiedź na pytanie 1 wpisz w `feature`, a na
   pytanie 5 w `idea`. `severity` to ocena nadana przez sam program:

   ```markdown
   ---
   date: {{date}}
   program:
   platform:
   class:
   feature:
   idea:
   severity:
   paid:
   link:
   ---

   1. What feature was it in?
   2. What did the developer assume?
   3. What was the exact request that broke the assumption?
   4. What could an attacker do with it (the impact), and does that fit its severity?
   5. Where else could the same idea work? Write it as a test idea.
   ```
3. **weekly log** — jeden na tydzień. Dopasuj bloki do swojego tygodnia:

   ```markdown
   ---
   week:
   dates:
   hours:
   labs_blind:
   labs_with_solution:
   reports_read:
   ideas_tried:
   ---

   ## Hours per block

   | Block | Planned | Actual |
   | --- | --- | --- |
   | Learn | 2 | |
   | Redo | 0.75 | |
   | Read | 0.75 | |
   | Build | 2.5 | |
   | Notes | 0.75 | |

   ## Ideas tried

   | Idea | Where | What happened |
   | --- | --- | --- |

   ## Notes

   - What went wrong or took longer than planned:
   - Next week's labs:
   ```

## Zacznij dwie listy

1. W folderze **Reports** utwórz notatkę `reports log` z taką tabelą. Każda notatka z raportu dostaje w niej wiersz:

   ```markdown
   | Date | Program | Class | Feature | One-line idea | Severity |
   | --- | --- | --- | --- | --- | --- |
   ```
2. W folderze **Classes** utwórz notatkę dla klasy, którą poznajesz jako pierwszą, na przykład `access control`,
   tylko z nagłówkiem. Listę kontrolną piszesz w niej po zrobieniu jej laboratoriów:

   ```markdown
   ## 5-item checklist
   ```

## Szablony w Obsidianie

Pomiń tę część, jeśli używasz innego edytora: wtedy kopiuj plik szablonu do właściwego folderu i zmieniaj nazwę
kopii.

1. Otwórz dziennik jako sejf (vault). Przy pierwszym uruchomieniu Obsidiana kliknij **Open** obok **Open folder as
   vault** i wybierz folder dziennika. Jeśli w Obsidianie jest już otwarty jakiś sejf, wybierz profil sejfu na dole
   lewego panelu bocznego, potem **Manage Vaults...** i zrób to samo.
2. Otwórz **Settings** (ikona koła zębatego na dole po lewej), przejdź do **Core plugins** i włącz **Templates**.
3. W **Core plugins > Templates** wpisz `Templates` w polu **Template folder location**:

   <!-- pic: obsidian -->
4. Żeby zacząć notatkę, utwórz ją we właściwym folderze, otwórz paletę poleceń i uruchom **Templates: Insert
   template**, a potem wybierz szablon.

## Tydzień w dzienniku

<!-- pic: week -->

Pisz krótko: trzy trafne wiersze są lepsze niż strona, do której nigdy nie wrócisz.

> [!WARNING]
> Dziennik o prawdziwych programach zawiera rzeczy, które muszą zostać prywatne: jeszcze nieujawnione błędy, wszystko
> o programie prywatnym, dane prawdziwych użytkowników, aktywne tokeny i hasła. Nie dołączaj takich notatek do niczego,
> co udostępniasz lub publikujesz, a co w ogóle wolno testować, określają [zasady laboratorium](/pl/lab/rules/).

## Gdy coś nie działa

- **`{{date}}` zostaje bez zmian.** Notatka została wpisana albo wklejona ręcznie zamiast utworzenia przez
  **Templates: Insert template** albo wyłączony jest core plugin **Templates**.
- **Templates: Insert template nie pokazuje żadnych szablonów.** **Template folder location** nie zgadza się z nazwą
  folderu. Sprawdź pisownię, także wielkie litery.
