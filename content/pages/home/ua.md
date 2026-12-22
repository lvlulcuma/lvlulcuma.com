---
# Home page → lvlulcuma.com/ua/
title: "Практичні нотатки про кібербезпеку"   # browser tab, Google and RSS title
kicker: "Практичні нотатки · кібербезпека"   # small blue line above the headline
headline: "Чому захист дає збій і як зробити його надійним."
intro: "Один практичний матеріал про кібербезпеку на місяць: дослідження, робота в лабораторії та чек-листи для тих, хто створює, захищає й тестує системи."   # sentence under the headline (also the Google description)
ls:   # the terminal menu under the headline: one short line per section, shown in the order of the header menu (counts are added automatically)
  news: "новини безпеки щотижня і розбори великих атак"
  articles: "один матеріал на місяць"
  guides: "налаштування крок за кроком"
  cwe: "слабкі місця очима атакувальника і захисника"
  roadmap: "новачок у безпеці? почніть тут"
  research: "ґрунтовні дослідження на реальних даних"
  lab: "ідеї для домашньої лабораторії, крок за кроком"
  forensics: "цифрова криміналістика: шлях навчання, лабораторії й розбори"
  bug-bounty: "шлях у bug bounty, крок за кроком"
  about: "що це за сайт і хто його пише"
  contact: "пошта з готовими шаблонами листів"
tree_summary: "{dirs} каталогів, {files} файли"   # last line of the menu on phones (it turns into `tree` output there)
terminal:   # the site's terminal: the home page's menu takes commands, and every other page has a drop-down one (the key under Esc, or the footer's button). Words for both (src/lib/terminal.ts); only with JavaScript on, without it the menu is plain links. {cmd}, {arg} and {name} are filled in; a list prints one line each
  label: "Команда"   # screen readers: the name of the input line
  placeholder: "введіть help і натисніть Enter"   # the hint until the first command has run
  placeholder_next: "введіть команду й натисніть Enter"   # the hint from then on (after the first command, typed or from a "try" button)
  try: "спробуйте"   # before the buttons that run a command with one tap
  examples: ["help", "whoami", "sudo su"]
  intro: "Введіть команду й натисніть Enter. Tab доповнює назви й шляхи, ↑ і ↓ повертають уже введене, Esc — вихід із терміналу."
  commands:   # help's list, one line per command
    help: "цей список"
    ls: "розділи сайту або вміст одного з них, наприклад ls Інструкції"
    cd: "відкрити розділ чи будь-яку сторінку в ньому, наприклад cd Інструкції/check-hash"
    cat: "про що сторінка, наприклад cat Про сайт.md"
    search: "знайти сторінки за назвою, описом чи розділом, наприклад search burp"
    toc: "розділи цієї сторінки"
    goto: "перейти до одного з них, наприклад goto 2"
    top: "назад на початок сторінки"
    lang: "ця сторінка іншою мовою, наприклад lang en"
    save: "код із вашим прогресом — для іншого браузера чи пристрою"
    load: "повернути прогрес із коду, наприклад load lvl1-…"
    whoami: "хто ви тут"
    pwd: "де ви зараз"
    date: "сьогоднішня дата й час"
    echo: "повторити введене"
    history: "уже введені команди, на всіх сторінках (history -c очищає)"
    clear: "очистити екран (Ctrl+L)"
  not_found: "{cmd}: команду не знайдено. Список команд: help."
  opening: "Відкривається {name} …"
  no_such: "{cmd}: {arg}: Немає такого файлу або каталогу"
  is_dir: "cat: {name}: Це каталог. Відкрити: cd {name}"
  cat_what: "cat: яку сторінку? Спробуйте cat Про сайт.md"
  cat_open: "Відкрити: cd {name}"
  home: "Ви вже в домашньому каталозі: ~/lvlulcuma. Спробуйте cd Новини."
  whoami: "guest: без облікового запису й без cookies, просто читаєте."
  pwd: "/home/guest/lvlulcuma"
  sudo: "guest немає у файлі sudoers. Про цей випадок буде повідомлено."
  rm: "rm: неможливо вилучити '{arg}': Файлова система лише для читання"
  rm_root:
    - "rm: рекурсивно працювати з '/' небезпечно"
    - "rm: щоб вимкнути цей запобіжник, додайте --no-preserve-root"
  exit: "Виходити нікуди. Введіть ls, щоб роззирнутися."
  search_what: "search: що шукати? Спробуйте search burp"
  search_none: "search: за запитом «{q}» нічого не знайдено. Спробуйте інше слово"
  search_more: "…і ще {n}. Додайте слово, щоб звузити пошук"
  toc_none: "toc: на цій сторінці немає розділів"
  goto_what: "goto: до якого розділу? Список: toc"
  goto_none: "goto: {arg}: такого розділу немає. Список: toc"
  lang_list: "lang: {langs}"   # the site's languages, the current one in [brackets]
  lang_none: "lang: {arg}: цієї мови на сайті немає. Спробуйте {langs}"
  quick_hint: "Список команд: help. Закрити: ` або Esc."   # the drop-down terminal on every other page (opened with the key under Esc)
  quick_open: "Термінал"   # the buttons that open it, in the path bar and the footer
  not_dir: "{cmd}: {name}: Не є каталогом"
  no_page: "{cmd}: {name}: тут немає сторінки, лише вміст. Спробуйте ls {name}"   # a folder with no page of its own
  ctf_dir: "8 прапорів, схованих на сайті. Знайдіть усі"   # ls -a: the hidden .ctf/ folder (opens the CTF hunt)
  ctf_file: "цей файл не мав потрапити вам на очі"   # ls -a: the hidden .flag file (cat .flag prints a CTF flag)
  console:   # printed to the browser console (a CTF flag): {flag} = the flag, {ctf} = the CTF page's address
    - "Ви відкрили консоль. Добрий інстинкт: сайти часто пишуть сюди більше, ніж показують."
    - "Ваш прапор: {flag}"
    - "Ще 7 сховано на цьому сайті: {ctf}"
  save_none: "save: зберігати поки нічого. У код потрапляють прапори, знайдені в «Захопленні прапора», а також виконані частини й пройдені тести на шляху bug bounty."   # save: progress lives in this browser only; a save code carries it to another browser or device (src/scripts/saves.ts)
  save_code: "Ваш код збереження:"   # printed above the code
  save_holds: "У ньому: {what}."   # {what} = save_ctf, filled in
  save_ctf: "«Захоплення прапора», {n} з {total} прапорів"
  save_bb: "шлях bug bounty, виконано частин: {n}"
  save_ck: "пройдено тестів на шляху bug bounty: {n}"
  save_copied: "Скопійовано. В іншому браузері чи на іншому пристрої введіть load і вставте код."
  save_how: "В іншому браузері чи на іншому пристрої введіть load і цей код."   # when the browser doesn't allow copying
  load_what: "load: який код? Введіть save там, де ваш прогрес, а тоді тут — load і код."
  load_bad: "load: {arg}: це не код збереження. Перевірте, чи немає помилок."
  load_newer: "load: цей код — із новішої версії сайту. Оновіть сторінку й спробуйте ще раз."
  load_blocked: "load: цей браузер не дозволяє сайту нічого зберігати (приватне вікно або вимкнені дані сайтів)."
  load_ok: "Завантажено. Тепер у цьому браузері: {what}."
  history_cleared: "Історію очищено."   # history -c
year:   # "{year} in articles", the last block: one card per month of this year and the days until the next article
  heading: "Статті {year} року"
  intro: "Одна стаття на місяць, завжди в останній понеділок. Кожна картка — це місяць зі своєю статтею."
  next: "Наступна стаття"
  in: "через {n}"     # {n} = "23 дні"
  today: "вже сьогодні"
  day_one: "день"
  day_few: "дні"
  day_many: "днів"
  day_other: "дня"
topic_week:   # "Topic of the week" beside the headline: a Roadmap topic that several jobs need, picked automatically (a different one each week, when the site is rebuilt)
  heading: "Тема тижня"
  more: "і ще {n}"   # after the first jobs, when more than four jobs need the topic
  all: "Перейти до розділу «Кар'єра»"   # link at the bottom, to the Roadmap
spotlight:   # "Job spotlight": one job from the Roadmap, a different one each week (picked automatically)
  heading: "Професія тижня"
  all: "Усі напрями"        # link at the top right, to the Roadmap
  go: "Детальніше в розділі «Кар'єра»"
  path: "{count} — від перших кроків до експертного рівня. Подаватися після: {level} (теми 1–{n})."   # under the bar of topics, for jobs with a "what to learn" list: {count} = all topics, {level} = the level employers usually expect, {n} = topics up to it
# "New this week": the box beside the headline (under it on phones). It fills itself with everything published
# or changed on the site in the last 7 days: weekly digests, incident breakdowns, articles, guides, CWE write-ups,
# Roadmap jobs and research, and their `revisions:`. A row drops off 7 days after its date (the site is rebuilt
# every night). Under the list the box adds when the next digest and the next article are due, and the RSS link.
changes:
  heading: "Нове за тиждень"
  labels:   # the small word above each title, saying what it is (CWE write-ups show their number instead, like CWE-639)
    week: "Огляд тижня"
    incident: "Розбір"
    article: "Стаття"
    cwe: "CWE"
    guide: "Інструкція"
    roadmap: "Кар'єра"
    research: "Дослідження"
    lab: "Ідея для лабораторії"
    writeup: "Розбір кейсу"
    step: "Bug bounty"
    finding: "Знахідка bug bounty"
    site: "Сайт"   # the announcements below
  roadmap: "Що вивчати: {job}"   # title of a Roadmap row; {job} is the job's name
  roadmap_n: "Що вивчати: {jobs}"   # one line for several Roadmap jobs at once; {jobs} is "9 професій"
  updated: "Оновлено"           # before the note of something that changed after it was published
  more: "Ще {n}"   # opens the rest when there are more sections than fit (five, three on phones)
  empty: "За останні 7 днів нічого нового."
  next_digest: "Наступний огляд"
# Announcements: news about the site that the box can't see by itself (a new section, a new feature).
# Each one is in the box for 7 days from its date, like everything else, then drops off. Old ones can stay here.
#   date:   the day it went live (YYYY-MM-DD)
#   title:  a few words
#   text:   optional: one short sentence, shown under the title
#   link:   optional: a page on this site without the language, like "/guides/", or a full https:// address
announcements:
  - date: 2026-12-19
    title: "Нове: гра «Захоплення прапора»"
    text: "На сайті сховано вісім прапорів, і за кожним стоїть справжня навичка розвідки. З підказками."
    link: "/ctf/"
  - date: 2026-12-19
    title: "Меню на головній приймає команди"
    text: "Введіть help у терміналі на головній: ls, cd, whoami і кілька сюрпризів."
  - date: 2026-12-12
    title: "Новий розділ: «Bug bounty»"
    text: "Шлях у bug bounty, описаний крок за кроком, починаючи із січня."
    link: "/bug-bounty/"
  - date: 2026-11-01
    title: "Новий розділ: «Слабкі місця (CWE)»"
    text: "Слабкі місця програм очима атакувальника і захисника."
    link: "/cwe/"
  - date: 2026-10-26
    title: "Новий розділ: «Інструкції»"
    text: "Покрокові інструкції зі встановлення та захисту інструментів. Для початку — шість."
    link: "/guides/"
---
