---
# CTF hunt → lvlulcuma.com/pl/ctf/
# Not in the menu on purpose: readers find it through the home page's terminal (`ls -a` shows `.ctf/`) and the
# announcement in "New this week". The flags and where each one hides: src/lib/ctf-flags.json. The build checks
# that every flag is really in its place and that this page shows none of them (scripts/check-ctf.mjs).
# `code` in backticks is shown as code. Card order = the order in src/lib/ctf-flags.json; `id` must match.
updated: 2026-12-19
title: "Capture the flag"
intro: "Na tej stronie ukryto osiem flag. Za każdą stoi umiejętność, z której specjaliści od bezpieczeństwa korzystają na co dzień. Wystarczy przeglądarka, a przy jednej czy dwóch także terminal."
key: { label: "Ukryte flagi", value: "8" }
picture_alt: "Pikselowa flaga na maszcie"
how:
  heading: "Jak to działa"
  items:
    - title: "Wypatrz flagę"
      text: "Każda flaga wygląda tak: `lvl{some_words}`. Skopiuj ją w całości, razem z nawiasami."
    - title: "Zacznij od karty"
      text: "Każda karta poniżej podpowiada, od czego zacząć. Jeśli utkniesz, pod nią są zwinięte dwie podpowiedzi i rozwiązanie."
    - title: "Sprawdź"
      text: "Wklej flagę do pola. Karta, do której należy, zmieni kolor na zielony."
    - title: "Tylko w twojej przeglądarce"
      text: "Znalezione flagi są zapisywane tylko w tej przeglądarce. Nic nie jest nigdzie wysyłane."
rules:
  heading: "Zasady gry"
  label: "Przeczytaj najpierw"   # the tab on the box
  items:
    - text: "Tylko ta strona i tylko to, co przeglądarka pokazuje lub pobiera. Każda flaga leży w publicznym pliku."
    - text: "Bez skanerów, bez zgadywania adresów, bez narzędzi automatycznych. Żadna flaga ich nie wymaga."
    - text: "Cloudflare, GitHub i DNS domeny nie należą do gry. Zostaw je w spokoju."
    - text: "Zamiast flagi natrafiasz na prawdziwy problem z bezpieczeństwem? Zgłoś go prywatnie, na adres z security.txt."
      link: "/.well-known/security.txt"
      link_text: "security.txt"
    - text: "Na innych stronach stosuj te umiejętności tylko za zgodą właściciela."
      link: "/lab/rules/"
      link_text: "Ćwicz bezpiecznie i legalnie"
check:
  heading: "Sprawdź flagę"
  label: "Flaga"
  placeholder: "lvl{…}"
  button: "Sprawdź"
  progress: "Znalezione: {n} z {total}"
  ok: "Dobrze! Znaleziona flaga: {title}."
  again: "Już znaleziona: {title}."
  wrong: "To nie jest żadna z flag. Sprawdź pisownię i nawiasy."
  empty: "Najpierw wklej flagę."
  done: "Wszystkie {total} znalezione. Każda z tych umiejętności to część prawdziwego rozpoznania. Dobry następny krok to ścieżka do bug bounty."
  done_link: "/bug-bounty/"
  done_link_text: "Bug bounty"
  reset: "Zacznij od nowa"
  reset_ask: "Wyczyścić flagi znalezione w tej przeglądarce?"
  cleared: "Wyczyszczone. Wszystkie flagi ({total}) znów są ukryte."
  nojs: "Sprawdzanie flag wymaga JavaScriptu, który jest tu wyłączony albo zablokowany. Wszystkie flagi da się jednak znaleźć: wyglądają tak: lvl{…}."
save:   # the save code box under the flag box (only with JavaScript on): the found flags as one short code that brings them back in another browser or on another device (src/scripts/saves.ts). `backticks` show as code; {n} and {total} are filled in
  heading: "Kod zapisu"
  intro: "Znalezione flagi zostają tylko w tej przeglądarce. Okna prywatne usuwają je po zamknięciu, a Safari może je usunąć po 7 dniach bez kliknięcia lub dotknięcia na tej stronie. Ten kod przywraca je w dowolnej przeglądarce, na dowolnym urządzeniu. Terminal strony też go zna: `save` i `load`."
  new: "Nie wszystkie flagi są jeszcze w kodzie zapisu. Skopiuj kod, żeby je zachować."
  empty: "Znajdź flagę, a tu pojawi się kod."
  copy: "Kopiuj"
  copied: "Skopiowano."
  select: "Zaznaczono: naciśnij Ctrl+C (⌘C na Macu), żeby skopiować."   # when the browser doesn't allow copying from the button
  label: "Masz kod?"
  placeholder: "lvl1-…"
  button: "Wczytaj"
  empty_in: "Najpierw wklej kod zapisu."
  bad: "To nie jest kod zapisu. Sprawdź, czy nie ma literówek."
  newer: "Ten kod pochodzi z nowszej wersji strony. Odśwież stronę i spróbuj ponownie."
  blocked: "Ta przeglądarka nie pozwala stronie niczego przechowywać (okno prywatne albo wyłączone dane witryn)."
  loaded: "Wczytano. Znalezione w tej przeglądarce: {n} z {total}."
labels:
  easy: "Łatwa"
  medium: "Średnia"
  skill: "Umiejętność"
  start: "Gdzie zacząć"
  hint: "Podpowiedź {n}"
  walk: "Rozwiązanie"
  why: "Po co to"
  found: "Znaleziona"
flags_heading: "Flagi"
flags:
  - id: source
    level: easy
    title: "Przeczytaj źródło"
    skill: "Podgląd kodu HTML strony"
    start: { text: "Strona główna", link: "/" }
    hints:
      - "Strona pokazuje mniej, niż wysłał serwer. Resztę pokaże przeglądarka."
      - "Szukaj komentarza. W HTML zaczyna się od `<!--`, a kończy na `-->`."
    walk:
      - "Otwórz stronę główną."
      - "Kliknij prawym przyciskiem w pustym miejscu i wybierz View Page Source (Wyświetl źródło strony) albo naciśnij `Ctrl+U` w Windows i Linuksie. W Safari najpierw włącz Settings → Advanced → Show features for web developers, a potem wybierz Develop → Show Page Source."
      - "Wyszukaj w źródle `lvl{` skrótem `Ctrl+F` (`Cmd+F` na Macu)."
    why: "Programiści zostawiają w komentarzach HTML notatki, stare linki i wewnętrzne nazwy, a każdy odwiedzający je pobiera. Czytanie źródła to pierwsza rzecz przy każdej aplikacji webowej."
  - id: console
    level: easy
    title: "Otwórz konsolę"
    skill: "Narzędzia deweloperskie przeglądarki"
    start: { text: "Strona główna", link: "/" }
    hints:
      - "Skrypty mogą wypisywać komunikaty, które widzą tylko programiści."
      - "W narzędziach deweloperskich jest karta, na którą trafiają te komunikaty."
    walk:
      - "Otwórz stronę główną."
      - "Otwórz narzędzia deweloperskie: `F12` lub `Ctrl+Shift+I` w Windows i Linuksie, `Cmd+Option+I` na Macu. W Safari najpierw włącz Show features for web developers, jak przy pierwszej fladze."
      - "Przejdź na kartę Console i przeczytaj komunikaty."
    why: "Aplikacje webowe wypisują w konsoli notatki do debugowania, błędy, a czasem dane, które nigdy nie miały opuścić serwera. To też tu strona się skarży, gdy się ją szturcha, a to pokazuje, jak działa."
  - id: dotfile
    level: easy
    title: "Ukryte pliki"
    skill: "Wyświetlanie plików w Linuksie"
    start: { text: "Terminal na stronie głównej", link: "/" }
    hints:
      - "`help` nie pokazuje wszystkiego, zwykłe `ls` też nie."
      - "W Linuksie nazwa zaczynająca się od kropki jest ukryta. Która opcja sprawia, że `ls` pokazuje wszystkie pliki?"
    walk:
      - "W terminalu na stronie głównej wpisz `ls -a` i naciśnij Enter."
      - "Na górze pojawią się dwie ukryte nazwy. Przeczytaj plik: `cat .flag`."
    why: "Ustawienia i sekrety kryją się w plikach i folderach z kropką: `.env`, `.git`, `.ssh`. Strona, która przez pomyłkę udostępnia własny `.env` albo `.git`, to jedno z klasycznych znalezisk w bug bounty."
  - id: robots
    level: easy
    title: "Zapytaj roboty"
    skill: "Czytanie robots.txt"
    start: { text: "Pasek adresu" }
    hints:
      - "Strony mówią wyszukiwarkom, które podstrony pominąć, a ta lista jest publiczna."
      - "Na każdej stronie leży pod tym samym adresem: `/robots.txt`."
    walk:
      - "Otwórz `lvlulcuma.com/robots.txt`."
      - "Linia `Disallow` wskazuje plik, który wyszukiwarki mają pominąć. Otwórz ten plik."
    why: "robots.txt tylko prosi roboty, żeby nie zaglądały. Jego standard, RFC 9309, mówi wprost, że te reguły nie są formą kontroli dostępu. Testerzy czytają go przy każdym celu, bo często wskazuje panele administracyjne i zapomniane foldery."
  - id: css
    level: medium
    title: "Style z sekretem"
    skill: "Czytanie CSS strony"
    start: { text: "Dowolna strona w tym serwisie" }
    hints:
      - "Nie wszystko jest w HTML. Strona wczytuje też inne pliki."
      - "Arkusze stylów mogą przechowywać wartości we właściwościach niestandardowych, czyli nazwach zaczynających się od dwóch myślników."
    walk:
      - "Otwórz narzędzia deweloperskie i zaznacz element `<html>` na karcie Elements (w Firefoksie: Inspector)."
      - "W panelu Styles znajdź regułę `:root` i przeczytaj jej właściwości niestandardowe (nazwy zaczynają się od `--`)."
      - "Albo otwórz sam arkusz stylów: plik `.css` w `/_astro/`, na karcie Sources w Chrome lub w Style Editor w Firefoksie, i wyszukaj w nim `lvl{`."
    why: "Pliki CSS i JavaScript są publiczne i często mówią więcej niż sama strona: adresy API, nazwy funkcji, podstrony, do których nic nie prowadzi. Czytanie ich to zwykła część poznawania aplikacji."
  - id: header
    level: medium
    title: "Przeczytaj nagłówki"
    skill: "Nagłówki odpowiedzi HTTP"
    start: { text: "Jak zabezpieczono stronę", link: "/colophon/" }
    hints:
      - "Strona, którą widać, to tylko treść odpowiedzi serwera. Przed nią jest coś jeszcze."
      - "Ta strona wymienia swoje nagłówki, ale nie wszystkie."
    walk:
      - "Otwórz stronę „Jak zabezpieczono stronę”, a potem narzędzia deweloperskie na karcie Network."
      - "Odśwież stronę, kliknij pierwsze żądanie (samą stronę) i przeczytaj Response Headers."
      - "Albo w terminalu: `curl -I https://lvlulcuma.com/pl/colophon/`"
    why: "Nagłówki mówią o serwerze, frameworku, pamięci podręcznej i ustawieniach bezpieczeństwa. Brak nagłówka bezpieczeństwa to częste znalezisko, a „gadatliwy” nagłówek (numer wersji, nagłówek do debugowania) to pierwszy trop."
  - id: image
    level: medium
    title: "Obrazki mówią"
    skill: "Metadane plików"
    start: { text: "Obrazek z flagą na górze tej strony" }
    hints:
      - "Plik obrazu zawiera więcej niż piksele."
      - "Narzędzia takie jak exiftool czytają tekst zapisany w plikach obrazów."
    walk:
      - "Zapisz obrazek z flagą: kliknij go prawym przyciskiem i wybierz Save Image As (Zapisz obraz jako)."
      - "Odczytaj jego metadane w terminalu: `exiftool flag.png` albo `strings flag.png` i znajdź linię z `lvl{` (kopiuj tylko do nawiasu zamykającego)."
    why: "Zdjęcia mogą przechowywać miejsce wykonania (GPS), aparat, nazwisko autora i program, w którym je obrabiano. Korzystają z tego śledczy, a każdy, kto publikuje zdjęcia, powinien najpierw te dane usunąć."
  - id: base64
    level: medium
    title: "Biuro rzeczy znalezionych"
    skill: "Dekodowanie Base64"
    start: { text: "Strona, która nie istnieje" }
    hints:
      - "Otwórz w tym serwisie adres, który nie istnieje, i uważnie przeczytaj stronę."
      - "Litery i cyfry, czasem ze znakiem `=` na końcu: to Base64. To kodowanie, a nie szyfrowanie."
    walk:
      - "Otwórz nieistniejącą stronę, na przykład `lvlulcuma.com/nothing-here`."
      - "Skopiuj tekst po `trace:` i zdekoduj go: `echo 'tekst' | base64 --decode` w terminalu albo przepisem From Base64 w CyberChef."
    why: "Base64 zamienia dowolne dane na zwykłe litery, żeby dało się je przesłać jako tekst, a każdy może zamienić je z powrotem. Tokeny, ciasteczka i „ukryte” wartości w aplikacjach to często zwykłe Base64, więc dekodowanie ich to jedna z pierwszych rzeczy, które sprawdzają testerzy."
---
