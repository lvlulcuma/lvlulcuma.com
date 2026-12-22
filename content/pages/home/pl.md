---
# Home page → lvlulcuma.com/pl/
title: "Notatki terenowe o cyberbezpieczeństwie"   # browser tab, Google and RSS title
kicker: "Notatki terenowe · cyberbezpieczeństwo"   # small blue line above the headline
headline: "Jak zawodzą zabezpieczenia i jak sprawić, by wytrzymały."
intro: "Jeden praktyczny tekst o cyberbezpieczeństwie w miesiącu: badania, praca w laboratorium i listy kontrolne dla osób, które budują, chronią i testują systemy."   # sentence under the headline (also the Google description)
ls:   # the terminal menu under the headline: one short line per section, shown in the order of the header menu (counts are added automatically)
  news: "co tydzień wiadomości i analizy dużych ataków"
  articles: "jeden tekst miesięcznie"
  guides: "konfiguracja krok po kroku"
  cwe: "słabości oczami atakującego i obrońcy"
  roadmap: "dopiero zaczynasz? zacznij tutaj"
  research: "dłuższe badania na prawdziwych danych"
  lab: "pomysły na domowe laboratorium, krok po kroku"
  forensics: "informatyka śledcza: ścieżka nauki, laboratoria i write-upy"
  bug-bounty: "ścieżka do bug bounty, krok po kroku"
  about: "czym jest ta strona i kto ją pisze"
  contact: "e-mail z gotowymi szablonami"
tree_summary: "{dirs} katalogów, {files} pliki"   # last line of the menu on phones (it turns into `tree` output there)
terminal:   # the site's terminal: the home page's menu takes commands, and every other page has a drop-down one (the key under Esc, or the footer's button). Words for both (src/lib/terminal.ts); only with JavaScript on, without it the menu is plain links. {cmd}, {arg} and {name} are filled in; a list prints one line each
  label: "Polecenie"   # screen readers: the name of the input line
  placeholder: "wpisz help i naciśnij Enter"   # the hint until the first command has run
  placeholder_next: "wpisz polecenie i naciśnij Enter"   # the hint from then on (after the first command, typed or from a "try" button)
  try: "spróbuj"   # before the buttons that run a command with one tap
  examples: ["help", "whoami", "sudo su"]
  intro: "Wpisz polecenie i naciśnij Enter. Tab uzupełnia nazwy i ścieżki, ↑ i ↓ przywracają to, co już wpisano, Esc opuszcza terminal."
  commands:   # help's list, one line per command
    help: "ta lista"
    ls: "działy strony albo zawartość jednego z nich, np. ls Poradniki"
    cd: "otwórz dział lub dowolną stronę w nim, np. cd Poradniki/check-hash"
    cat: "o czym jest strona, np. cat O stronie.md"
    search: "znajdź strony po tytule, opisie lub sekcji, np. search burp"
    toc: "sekcje tej strony"
    goto: "przejdź do jednej z nich, np. goto 2"
    top: "z powrotem na górę strony"
    lang: "ta strona w innym języku, np. lang en"
    save: "kod z zapisanym postępem, na inną przeglądarkę lub urządzenie"
    load: "przywróć postęp z kodu, np. load lvl1-…"
    whoami: "kim tu jesteś"
    pwd: "gdzie teraz jesteś"
    date: "dzisiejsza data i godzina"
    echo: "powtórz wpisany tekst"
    history: "wpisane polecenia, na każdej stronie (history -c czyści)"
    clear: "wyczyść ekran (Ctrl+L)"
  not_found: "{cmd}: nie znaleziono polecenia. Lista poleceń: help."
  opening: "Otwieranie: {name} …"
  no_such: "{cmd}: {arg}: Nie ma takiego pliku ani katalogu"
  is_dir: "cat: {name}: Jest katalogiem. Otwórz: cd {name}"
  cat_what: "cat: która strona? Spróbuj cat O stronie.md"
  cat_open: "Otwórz: cd {name}"
  home: "Już jesteś w katalogu domowym: ~/lvlulcuma. Spróbuj cd Aktualności."
  whoami: "guest: bez konta i bez ciasteczek, po prostu czytasz."
  pwd: "/home/guest/lvlulcuma"
  sudo: "guest nie jest w pliku sudoers. Ten incydent zostanie zgłoszony."
  rm: "rm: nie można usunąć '{arg}': System plików tylko do odczytu"
  rm_root:
    - "rm: rekurencyjne działanie na '/' jest niebezpieczne"
    - "rm: aby obejść to zabezpieczenie, użyj --no-preserve-root"
  exit: "Nie ma dokąd się wylogować. Wpisz ls, żeby się rozejrzeć."
  search_what: "search: czego szukać? Spróbuj search burp"
  search_none: "search: nic nie znaleziono dla „{q}”. Spróbuj innego słowa"
  search_more: "…i jeszcze {n}. Dodaj słowo, żeby zawęzić wyniki"
  toc_none: "toc: ta strona nie ma sekcji"
  goto_what: "goto: do której sekcji? Lista: toc"
  goto_none: "goto: {arg}: nie ma takiej sekcji. Lista: toc"
  lang_list: "lang: {langs}"   # the site's languages, the current one in [brackets]
  lang_none: "lang: {arg}: tego języka nie ma na stronie. Spróbuj {langs}"
  quick_hint: "Lista poleceń: help. Zamknij: ` lub Esc."   # the drop-down terminal on every other page (opened with the key under Esc)
  quick_open: "Terminal"   # the buttons that open it, in the path bar and the footer
  not_dir: "{cmd}: {name}: Nie jest katalogiem"
  no_page: "{cmd}: {name}: tu nie ma strony, tylko zawartość. Spróbuj ls {name}"   # a folder with no page of its own
  ctf_dir: "8 flag ukrytych na tej stronie. Znajdź wszystkie"   # ls -a: the hidden .ctf/ folder (opens the CTF hunt)
  ctf_file: "tego pliku nie miało być widać"   # ls -a: the hidden .flag file (cat .flag prints a CTF flag)
  console:   # printed to the browser console (a CTF flag): {flag} = the flag, {ctf} = the CTF page's address
    - "Konsola otwarta. Dobry instynkt: strony często zapisują tu więcej, niż pokazują."
    - "Twoja flaga: {flag}"
    - "Kolejnych 7 jest ukrytych na tej stronie: {ctf}"
  save_none: "save: na razie nie ma czego zapisać. Do kodu trafiają flagi znalezione w Capture the flag oraz zrobione części i zaliczone testy na ścieżce bug bounty."   # save: progress lives in this browser only; a save code carries it to another browser or device (src/scripts/saves.ts)
  save_code: "Kod zapisu:"   # printed above the code
  save_holds: "Zawiera: {what}."   # {what} = save_ctf, filled in
  save_ctf: "Capture the flag, {n} z {total} flag"
  save_bb: "ścieżka bug bounty, zrobione części: {n}"
  save_ck: "zaliczone testy na ścieżce bug bounty: {n}"
  save_copied: "Skopiowano. W innej przeglądarce lub na innym urządzeniu wpisz load i wklej kod."
  save_how: "W innej przeglądarce lub na innym urządzeniu wpisz load i ten kod."   # when the browser doesn't allow copying
  load_what: "load: jaki kod? Wpisz save tam, gdzie jest postęp, a potem tutaj load i kod."
  load_bad: "load: {arg}: to nie jest kod zapisu. Sprawdź, czy nie ma literówek."
  load_newer: "load: ten kod pochodzi z nowszej wersji strony. Odśwież stronę i spróbuj ponownie."
  load_blocked: "load: ta przeglądarka nie pozwala stronie niczego przechowywać (okno prywatne albo wyłączone dane witryn)."
  load_ok: "Wczytano. Teraz w tej przeglądarce: {what}."
  history_cleared: "Wyczyszczono historię."   # history -c
year:   # "{year} in articles", the last block: one card per month of this year and the days until the next article
  heading: "Artykuły w {year}"
  intro: "Jeden artykuł w miesiącu, zawsze w ostatni poniedziałek. Każda karta to miesiąc z jego artykułem."
  next: "Następny artykuł"
  in: "za {n}"        # {n} = "23 dni"
  today: "już dziś"
  day_one: "dzień"
  day_few: "dni"
  day_many: "dni"
  day_other: "dnia"
topic_week:   # "Topic of the week" beside the headline: a Roadmap topic that several jobs need, picked automatically (a different one each week, when the site is rebuilt)
  heading: "Temat tygodnia"
  more: "i jeszcze {n}"   # after the first jobs, when more than four jobs need the topic
  all: "Przejdź do Ścieżek kariery"   # link at the bottom, to the Roadmap
spotlight:   # "Job spotlight": one job from the Roadmap, a different one each week (picked automatically)
  heading: "Zawód tygodnia"
  all: "Wszystkie dziedziny"        # link at the top right, to the Roadmap
  go: "Zobacz w Ścieżkach kariery"
  path: "{count} — od pierwszych kroków po poziom ekspercki. Aplikuj po: {level} (tematy 1–{n})."   # under the bar of topics, for jobs with a "what to learn" list: {count} = all topics, {level} = the level employers usually expect, {n} = topics up to it
# "New this week": the box beside the headline (under it on phones). It fills itself with everything published
# or changed on the site in the last 7 days: weekly digests, incident breakdowns, articles, guides, CWE write-ups,
# Roadmap jobs and research, and their `revisions:`. A row drops off 7 days after its date (the site is rebuilt
# every night). Under the list the box adds when the next digest and the next article are due, and the RSS link.
changes:
  heading: "Nowości tygodnia"
  labels:   # the small word above each title, saying what it is (CWE write-ups show their number instead, like CWE-639)
    week: "Przegląd tygodnia"
    incident: "Analiza"
    article: "Artykuł"
    cwe: "CWE"
    guide: "Poradnik"
    roadmap: "Ścieżki kariery"
    research: "Badania"
    lab: "Pomysł na laboratorium"
    writeup: "Write-up"
    step: "Bug bounty"
    finding: "Znalezisko bug bounty"
    site: "Strona"   # the announcements below
  roadmap: "Czego się uczyć: {job}"   # title of a Roadmap row; {job} is the job's name
  roadmap_n: "Czego się uczyć: {jobs}"   # one line for several Roadmap jobs at once; {jobs} is "9 zawodów"
  updated: "Zaktualizowano"           # before the note of something that changed after it was published
  more: "Jeszcze {n}"   # opens the rest when there are more sections than fit (five, three on phones)
  empty: "W ostatnich 7 dniach nic nowego."
  next_digest: "Następny przegląd"
# Announcements: news about the site that the box can't see by itself (a new section, a new feature).
# Each one is in the box for 7 days from its date, like everything else, then drops off. Old ones can stay here.
#   date:   the day it went live (YYYY-MM-DD)
#   title:  a few words
#   text:   optional: one short sentence, shown under the title
#   link:   optional: a page on this site without the language, like "/guides/", or a full https:// address
announcements:
  - date: 2026-12-19
    title: "Nowość: gra Capture the flag"
    text: "Na stronie ukryto osiem flag, a za każdą stoi prawdziwa umiejętność rozpoznania. Z podpowiedziami."
    link: "/ctf/"
  - date: 2026-12-19
    title: "Menu na stronie głównej przyjmuje polecenia"
    text: "Wpisz help w terminalu na stronie głównej: ls, cd, whoami i kilka niespodzianek."
  - date: 2026-12-12
    title: "Nowy dział: Bug bounty"
    text: "Ścieżka do bug bounty opisywana krok po kroku, od stycznia."
    link: "/bug-bounty/"
  - date: 2026-11-01
    title: "Nowy dział: Słabości (CWE)"
    text: "Słabości oprogramowania od strony ataku i obrony."
    link: "/cwe/"
  - date: 2026-10-26
    title: "Nowy dział: Poradniki"
    text: "Instrukcje krok po kroku, jak instalować i zabezpieczać narzędzia. Na start sześć."
    link: "/guides/"
---
