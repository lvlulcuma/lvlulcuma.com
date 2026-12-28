---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/anacron-debian-backdoor/
title: "Бекдор в anacron: рік у коді Debian і зупинений перед стабільним випуском"
dek: "24 грудня 2026 року Google розповіла про бекдор, що рік сидів у пакеті anacron для Debian і міг запустити один файл від імені root."
type: supply-chain
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Комп'ютери з anacron від 2.3-46 до 2.3-53: Debian testing і unstable, Kali Linux, Ubuntu 26.10 і деякі системи на їхній основі. Debian 12 і 13 та LTS-випуски Ubuntu його не отримали."
sector: "Усі, хто користується цими версіями Linux: розробники, тестувальники, команди безпеки й користувачі настільних комп'ютерів"
entry: "Зміна в пакеті anacron для Debian у грудні 2025 року. Учасник проєкту попросив додати перевірку хешів, а потім сам її написав і сховав усередині бекдор. Щоб ним скористатися, нападник уже має вміти покласти файл у /tmp."
impact: "Хто зможе покласти в /tmp той єдиний потрібний файл на 4 КБ, отримає його запуск від імені root, з повним контролем. Про атаки не повідомляли. Який файл до нього пасує, невідомо."
timeline:
  - date: 2025-11
    text: "Учасник проєкту подає в Debian звіт про помилку з проханням, щоб anacron перевіряв хеші своїх завдань."
  - date: 2025-12-18
    text: "Версія 2.3-46 додає цю функцію, а всередині — прихований бекдор. Вона потрапляє в Debian unstable, testing та experimental."
  - date: 2026-10-15
    text: "Виходить Ubuntu 26.10 з anacron 2.3-50ubuntu1, у якому є бекдор. У настільних інсталяціях він стоїть за замовчуванням."
  - date: 2026-12-23
    text: "Під час перевірки пакетів Debian команда безпеки Google знаходить бекдор і конфіденційно повідомляє про нього Debian."
  - date: 2026-12-24
    text: "Команда безпеки Debian прибирає код у версії 2.3-53.1. Google публікує подробиці в розсилці oss-security, а вразливість отримує номер CVE-2026-159651."
  - date: 2026-12-25
    text: "Ubuntu випускає виправлену версію 2.3-50ubuntu1.1. Kali бере виправлену 2.3-53.1 з Debian."
attack:
  - tactic: "Початковий доступ"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Вбудували бекдор у сам пакет anacron під виглядом нової функції, тож дистрибутиви Linux самі доставили його користувачам."
  - tactic: "Прихованість"
    id: T1027
    name: "Obfuscated Files or Information"
    text: "Сховали секретний хеш, закодований у Base64, у повідомлення про помилку у вихідному коді."
detect:
  - "Виконайте `apt-cache policy anacron` і подивіться рядок Installed. Бекдор є у версіях від 2.3-46 до 2.3-53, а «(none)» означає, що anacron не встановлено."
  - "Зважайте на пастку в Ubuntu: 2.3-50ubuntu1 уражена, а 2.3-50ubuntu1.1 — виправлена. Вони різняться лише «.1»."
  - "Пошукайте в /tmp файли з назвою `anacron-` і ще сім символів, розміром рівно 4096 байтів. У дописі Google є SHA-256-хеш файлу, з яким можна порівняти."
  - "Якщо нічого не знайшлося, це мало що доводить. Файл можна видалити після використання, і Tenable каже те саме про інші сліди."
check:
  - "Оновіться до виправленого пакета: 2.3-53.1 у Debian testing, unstable і Kali або 2.3-50ubuntu1.1 в Ubuntu 26.10. Потім ще раз перевірте версію."
  - "Оновлення прибирає бекдор, але не показує, чи ним користувалися. Якщо інші люди чи неперевірені програми могли записувати файли на цей комп'ютер, перевірте його на ознаки зламу."
  - "Перевірте й системи на основі Debian testing. Tenable називає серед уражених версій Raspbian testing, SparkyLinux Rolling і Vanilla OS."
  - "Тримайте сервери на стабільних або LTS-випусках. Новий код спершу потрапляє в тестові версії, а в жоден стабільний випуск цей не потрапив."
unknown:
  - "Хто стоїть за обліковим записом учасника проєкту і навіщо це зроблено."
  - "Чи хтось скористався бекдором. Про атаки не повідомляли, але Tenable зауважує, що це «не означає, що ним ніколи не користувалися»."
  - "Що це за файл. Google припускає, що це невелика перша програма, яка завантажує інший код."
  - "Скільки комп'ютерів працювали з ураженою версією."
jobs: [security-administrator, incident-responder, devsecops-engineer, threat-hunter, malware-analyst, secure-developer]
topics: [software-supply-chain, supply-chain-attacks, linux-hardening, linux-administration, patch-management, secure-code-review]
sources:
  - name: "oss-security: backdoor in upstream anacron since Dec 2025"
    url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
  - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
    url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
  - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
    url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - name: "Security Affairs: CVE-2026-159651: Google Uncovers Hidden Root Backdoor in Linux Anacron"
    url: "https://securityaffairs.com/206448/security/cve-2026-159651-google-uncovers-hidden-root-backdoor-in-linux-anacron.html"
---

Anacron — старий помічник для Linux. Cron запускає завдання в певний час, але лише тоді, коли комп'ютер увімкнений. Anacron надолужує щоденні, щотижневі й щомісячні завдання, коли вимкнений комп'ютер знову стартує. Його початковий проєкт більше не підтримується, тож Debian сама доглядає за своєю копією.

У листопаді 2025 року учасник проєкту попросив нову функцію: перевіряти хеш кожного завдання перед запуском. Звучить як покращення безпеки. Потім той самий учасник написав код. Він потрапив у версію 2.3-46 18 грудня 2025 року, і в нього була друга, прихована мета.

Прихована частина шукає в /tmp файл з назвою `anacron-` і ще сімома символами, узятими з годинника. Якщо файл важить рівно 4096 байтів, а його хеш збігається з тим, що захований у повідомленні про помилку, anacron запускає його вміст від імені root. Пасує лише один файл, і що в ньому, невідомо. Ще одна маленька зміна прибирає все це з виводу журналу anacron.

Команда безпеки Google знайшла бекдор під час перевірки пакетів Debian і 23 грудня повідомила про нього Debian. Наступного дня Debian прибрала код. Як і бекдор у xz 2024 року, він так і не потрапив у стабільний випуск. Але тестові версії, Kali та Ubuntu 26.10 носили його до року. А /tmp — тека, куди звичайні користувачі й програми зазвичай можуть записувати.
