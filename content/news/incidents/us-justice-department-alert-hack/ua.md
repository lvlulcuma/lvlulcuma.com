---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/us-justice-department-alert-hack/
title: "Злам Міністерства юстиції США: від вади на сервері до списку наступних цілей"
dek: "16 грудня 2026 року міністерство підтвердило злам старої системи; дослідники кажуть, що нападники з ШІ-інструментами скопіювали її бази даних."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-16        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Міністерство юстиції США: стара система, яку воно вже виводило з роботи. Forbes писав, що вона розсилає працівникам екстрені сповіщення."
sector: "Державні установи"
entry: "Міністерство цього не каже. Компанія Gambit вважає, що це NemesIIS (CVE-2026-142748) — вада вебплатформи Microsoft, для якої не потрібен вхід. Microsoft виправила її 8 грудня, а злам Gambit датує 10 грудня."
impact: "Систему вимкнули, а про значні перебої міністерство не повідомляє. Gambit каже, що бази даних скопіювали, і вважає, що в них є номери телефонів і текстові повідомлення. Крадіжку даних міністерство не підтвердило."
timeline:
  - date: 2026-12-08
    text: "Microsoft виправляє NemesIIS — ваду в ASP.NET, через яку один вебзапит може виконати код на сервері. Перші атаки починаються за кілька годин."
  - date: 2026-12-10
    text: "Нападники виконують код на сервері Міністерства юстиції й копіюють його файли, йдеться у звіті Gambit."
  - date: 2026-12-10
    text: "Контекст: менш ніж за 13 годин один нападник розмістив вебшели на 81 сервері державних установ США, виявила компанія Infrawatch. Жертв вона не називає."
  - date: 2026-12-13
    text: "Forbes бачить, що система сповіщень уже вимкнена. Наприкінці того тижня Gambit попередила міністерство."
  - date: 2026-12-14
    text: "Reuters повідомляє, що зламано десятки федеральних, штатних і місцевих установ. Серед них — NASA, Міністерство енергетики та Відомство з патентів і торговельних марок."
  - date: 2026-12-16
    text: "Forbes пише про злам. Міністерство підтверджує: інцидент торкнувся «застарілої системи, яку виводили з експлуатації», триває розслідування."
  - date: 2026-12-17
    text: "Контекст: у внутрішньому листі, який бачило Reuters, сказано, що Держдепартамент вимкнув частину систем після «потенційного інциденту безпеки». Причина невідома."
attack:
  - tactic: "Підготовка ресурсів"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "Використали для атаки ШІ: Gambit знайшла журнали фреймворку ARTEX і файл з інструкціями для ШІ-моделі нападників."
  - tactic: "Розвідка"
    id: T1595.002
    name: "Active Scanning: Vulnerability Scanning"
    text: "Просканували 5620 публічних адрес міністерства, перевірили близько 3200 і знайшли два вразливі сервери, каже Gambit."
  - tactic: "Початковий доступ"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "За даними Gambit, через NemesIIS виконали код на сервері, пов'язаному із системою сповіщень."
  - tactic: "Підвищення привілеїв"
    id: T1078.004
    name: "Valid Accounts: Cloud Accounts"
    text: "Скористалися роллю адміністратора в AWS GovCloud — хмарі Amazon для державних установ США."
  - tactic: "Збір даних"
    id: T1213.006
    name: "Data from Information Repositories: Databases"
    text: "Забрали бази даних платформи й вивчали список користувачів із хешами паролів."
detect:
  - "У журналах IIS від 8 грудня шукайте дивні запити, після яких з'явилися нові файли .aspx, яких ви не додавали."
  - "Налаштуйте сповіщення, коли процес вебсервера `w3wp.exe` запускає інструменти командного рядка, як-от `cmd.exe`."
  - "У журналах хмари шукайте незвичні дії від ролі сервера: перелік інших серверів, читання баз даних, користування правами адміністратора."
  - "Стежте, хто відкриває звіти про вразливості. Якщо їх читає обліковий запис сервера, це тривожний знак."
check:
  - "Встановіть оновлення .NET Framework від 8 грудня й перезапустіть сервер. Окреме оновлення Windows від 10 грудня виправляє другу ваду, CVE-2026-105519."
  - "Змініть машинні ключі ASP.NET, навіть якщо нічого не знайшли. З викраденим ключем нападники можуть повернутися й після оновлення."
  - "Прибирайте старі системи з інтернету того дня, коли вирішили їх списати, а не тоді, коли закінчиться проєкт."
  - "Давайте кожному хмарному серверу лише ті права, які йому потрібні. Вебсервер не повинен мати роль адміністратора."
  - "Тримайте звіти про вразливості окремо від систем, які в них описано, й обмежте коло тих, хто може їх читати."
unknown:
  - "Чи справді дані викрали і скільки. Міністерство крадіжки не підтвердило."
  - "Чи є серед них дані працівників федеральних правоохоронних органів. Джерело Forbes каже, що є, але Reuters не змогло це перевірити."
  - "Чи зайшли саме через NemesIIS. Міністерство причини не назвало."
  - "Хто ці нападники. Жоден уряд нікого не назвав."
  - "Чи входить цей сервер до 81, які нарахувала Infrawatch, і чи пов'язаний з ним інцидент у Держдепартаменті."
jobs: [incident-responder, cloud-security-engineer, vulnerability-analyst, threat-intelligence-analyst, soc-analyst, security-administrator]
topics: [patch-management, vulnerability-prioritization, ai-enabled-threats, cloud-iam, data-exfiltration, attack-surface-management]
sources:
  - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
    url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
  - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
    url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
  - name: "Forbes: Justice Department Hit In Massive AI-Powered Cyberattack Wave"
    url: "https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/"
  - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
    url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
  - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
    url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - name: "HOL: Justice Department alert system hit in NemesIIS CVE-2026-142748 wave"
    url: "https://hol.org/blog/doj-emergency-alert-system-nemesiis-breach"
  - name: "Hackaday: This Week In Security: MediaTek Wi-Fi, Dirty Wrap, NemesIIS Fallout, AI Hulud"
    url: "https://hackaday.com/2026/12/18/this-week-in-security-mediatek-wi-fi-dirty-wrap-nemesiis-fallout-ai-hulud/"
---

16 грудня 2026 року Міністерство юстиції США підтвердило, що кібератака зачепила одну з його систем. За словами міністерства, це стара система, яку вже виводили з роботи, і тепер вона вимкнена. Forbes, який першим про це написав, повідомив, що система розсилає працівникам екстрені сповіщення.

Нападники видали себе самі. Вони працювали з ARTEX — фреймворком, у якому зламують ШІ-агенти, — і залишили його журнали відкритими в інтернеті. Їх знайшла компанія Gambit і попередила міністерство. Її звіт, який бачило видання Cybersecurity Dive, описує всі кроки. Нападники просканували тисячі публічних адрес міністерства й знайшли два слабкі сервери. 10 грудня вони зайшли через [NemesIIS](/ua/news/incidents/nemesiis-iis-flaw/) — ваду, яку Microsoft виправила за два дні до того.

Звідти вони дісталися до ролі адміністратора в урядовій хмарі міністерства й забрали бази даних. Gambit вважає, що там є номери телефонів і текстові повідомлення. А далі — деталь, яка має стривожити кожну команду безпеки. З правами адміністратора нападники могли читати щотижневі звіти міністерства про вразливості. Їм «не треба було сканувати мережу», пише Gambit: у звітах був готовий упорядкований список наступних серверів для атаки.

Цей випадок — частина більшої хвилі. Infrawatch виявила, що одна кампанія, імовірно з ARTEX, 9 і 10 грудня розмістила вебшели на 81 сервері установ США. 14 грудня Reuters назвало серед жертв NASA й Міністерство енергетики. За три дні Держдепартамент вимкнув частину систем, не пояснивши чому. Більшість цих чисел дослідники взяли з файлів самих нападників, і жодна установа їх не підтвердила.
