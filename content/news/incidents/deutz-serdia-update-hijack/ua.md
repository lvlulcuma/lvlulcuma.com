---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/deutz-serdia-update-hijack/
title: "DEUTZ SerDia: інструмент оновлення, якому довіряли, заніс у майстерні крадіїв паролів"
dek: "У грудні 2026 року нападники захопили сервіс оновлень програми для діагностики двигунів і дісталися до понад 1000 комп'ютерів у сотнях організацій."
type: supply-chain
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Користувачі SerDia — програми, яка шукає несправності у двигунах DEUTZ: дистриб'ютори, дилери, ремонтні майстерні, виробники техніки та її власники."
sector: "Промислова техніка: будівництво, сільське господарство, транспорт, енергетичне обладнання"
entry: "Нападники зламали хостинг, на якому тримається канал оновлень SerDia; для DEUTZ його обслуговує зовнішня компанія. Після цього інструмент оновлення сам заніс їхні файли на комп'ютери користувачів. Ознак зламу сайту самої DEUTZ Microsoft не знайшла."
impact: "Файли отримали понад 1000 комп'ютерів у сотнях організацій. Скрипти шукають збережені паролі, файли cookie браузера, налаштування VPN, ключі SSH і ключі до хмар. Підтвердити, що якісь дані справді надіслали, Microsoft не змогла."
timeline:
  - date: 2026-12-02
    text: "Приблизно о 19:00 UTC інструмент оновлення SerDia починає записувати на комп'ютери користувачів перші скрипти нападників."
  - date: 2026-12-03
    text: "Приблизно з 01:00 UTC файли масово розходяться. Між 01:34 і 03:17 UTC нападники випускають сім версій свого скрипта для збору даних."
  - date: 2026-12-03
    text: "Компанії Field Effect і Blackpoint знаходять шкідливе ПЗ у своїх клієнтів. DEUTZ домагається вимкнення його джерела, а SerDia далі працює без оновлень."
  - date: 2026-12-07
    text: "Blackpoint публікує аналіз і називає шкідливе ПЗ ZZStealer. DEUTZ підтверджує, що інцидент стався в одного з її постачальників послуг, і ділиться ознаками для пошуку."
  - date: 2026-12-14
    text: "Microsoft публікує звіт: понад 1000 пристроїв у сотнях організацій і ознаки того, що працював ШІ-фреймворк для зламу."
attack:
  - tactic: "Початковий доступ"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Захопили сервіс, з якого SerDia отримує оновлення, тож справжній інструмент оновлення доставив їхні файли."
  - tactic: "Виконання"
    id: T1059.005
    name: "Command and Scripting Interpreter: Visual Basic"
    text: "Запускали файли VBScript, які збирали дані з комп'ютера."
  - tactic: "Виконання"
    id: T1059.001
    name: "Command and Scripting Interpreter: PowerShell"
    text: "Запускали прихований скрипт PowerShell, вимкнувши перевірку скриптів."
  - tactic: "Закріплення"
    id: T1547.001
    name: "Boot or Logon Autostart Execution: Registry Run Keys / Startup Folder"
    text: "Клали файли в теку автозапуску для всіх користувачів, щоб Windows відкрила їх під час наступного входу."
  - tactic: "Прихованість"
    id: T1218.011
    name: "System Binary Proxy Execution: Rundll32"
    text: "Запускали шкідливу DLL через rundll32.exe — звичайну частину Windows."
  - tactic: "Доступ до облікових даних"
    id: T1555.003
    name: "Credentials from Password Stores: Credentials from Web Browsers"
    text: "Полювали на паролі та cookie, збережені в браузерах, і ключі для їх розшифрування."
  - tactic: "Доступ до облікових даних"
    id: T1552.001
    name: "Unsecured Credentials: Credentials In Files"
    text: "Шукали налаштування AWS, Git, Kubernetes і npm, ключі SSH, збережені підключення VPN і віддаленого доступу."
  - tactic: "Збір даних"
    id: T1074.001
    name: "Data Staged: Local Data Staging"
    text: "Складали все в одну теку, C:\\ProgramData\\zz9911probe, готуючи до надсилання."
detect:
  - "Пошукайте теку `C:\\ProgramData\\zz9911probe` і будь-які файли з `zz9911` у назві."
  - "Перевірте два місця, звідки Windows запускає файли: теку автозапуску для всіх користувачів і теку сценаріїв запуску групової політики, `GroupPolicy\\Machine\\Scripts\\Startup` у `C:\\Windows\\SysWOW64`."
  - "У журналах вебпроксі шукайте POST-запити до `deutz-diagnose[.]de/zz9911b/c.php`. Це ознака, що комп'ютер намагався надіслати дані."
  - "Налаштуйте сповіщення, коли інструмент оновлення якоїсь програми записує скрипти в теку автозапуску або запускає `wscript.exe` чи PowerShell."
check:
  - "Заблокуйте інструмент оновлення SerDia, зокрема на спільних дисках, з яких встановлюєте програми, доки DEUTZ не випустить перевірену версію."
  - "Перевірте кожен комп'ютер, що отримав файли, навіть якщо здається, що нічого не запускалося. Скрипти чекають на наступний вхід."
  - "Перевстановіть систему на заражених комп'ютерах. Оновлення чи перевстановлення SerDia шкідливе ПЗ не прибирає."
  - "З чистого комп'ютера змініть усі паролі й ключі, які були на зараженому, і завершіть усі відкриті сеанси. Почніть з акаунтів адміністраторів, VPN і хмар."
  - "Перегляньте входи до хмари, сховищ коду й систем віддаленого доступу, починаючи з 2 грудня."
  - "На майбутнє: складіть список інструментів оновлення на спеціалізованих комп'ютерах. Обмежте там скрипти через AppLocker чи App Control і не зберігайте паролів у браузері."
unknown:
  - "Хто це зробив. Жодної групи не назвали."
  - "Чи дісталися викрадені дані до нападників. Microsoft бачила код для надсилання, але саме надсилання не підтвердила."
  - "Яку частину роботи зробив ШІ. Microsoft підозрює фреймворк на основі ARTEX, але каже, що ці ознаки нічого не доводять."
  - "Які організації та країни постраждали."
  - "Що саме змінили в сервісі оновлень і чи перевіряє інструмент оновлення підписи."
jobs: [malware-analyst, detection-engineer, incident-responder, threat-hunter, endpoint-security-engineer, third-party-risk-analyst]
topics: [supply-chain-attacks, software-supply-chain, script-malware, credential-exposure, application-control, ai-enabled-threats]
sources:
  - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
    url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
  - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
  - name: "HOL: DEUTZ SerDia update channel breached, over 1,000 devices infected"
    url: "https://hol.org/blog/deutz-serdia-updater-supply-chain"
  - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
    url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
---

Двигуни DEUTZ працюють в екскаваторах, тракторах, навантажувачах і генераторах. Коли двигун ламається, механік під'єднує ноутбук із SerDia — програмою діагностики від DEUTZ. Як і більшість програм, SerDia має інструмент оновлення, який сам завантажує нові файли. 2 грудня 2026 року він почав завантажувати дещо інше.

Нападники зламали хостинг, де лежать оновлення і який обслуговує зовнішня компанія. Після цього справжній інструмент оновлення скопіював їхні скрипти на понад 1000 комп'ютерів у сотнях організацій. Файли чекали в теці автозапуску. Під час наступного входу вони обшукували комп'ютер: паролі й cookie в браузерах, налаштування VPN, ключі SSH, ключі до хмар, дані пошти. Microsoft наголошує: це список того, що скрипти могли забрати, а не доказ того, що вони забрали.

Вражає швидкість. У ніч на 3 грудня нападники випустили сім версій того самого скрипта за 1 годину й 43 хвилини. Microsoft каже, що такий темп схожий на ШІ-фреймворк для зламу, який сам пише, перевіряє й переписує код. Була й інша підказка. Числом 9911 позначено теку, скрипти й адресу сервера — так само нумерує свої завдання ARTEX. Microsoft підозрює родича ARTEX, але не впевнена й каже, що самі такі збіги нічого не доводять.

Дві компанії, які знайшли шкідливе ПЗ, зробили це першого ж дня, і того ж дня DEUTZ домоглася вимкнення його джерела. Але урок стосується не лише двигунів. Інструмент оновлення має довіру, якої вже ніхто не перевіряє, а тут він залежав від постачальника постачальника. Запитайте розробників своїх програм, хто обслуговує їхні оновлення і чи підписано кожен файл.
