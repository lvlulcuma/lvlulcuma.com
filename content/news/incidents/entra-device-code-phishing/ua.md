---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/entra-device-code-phishing/
title: "Фішинг із кодом пристрою підсадив 468 чужих пристроїв у 305 організацій з Microsoft 365"
dek: "3 грудня 2026 року компанія Huntress повідомила, що весь листопад нападники через фішинг із кодом пристрою реєстрували чужі пристрої з Windows у Microsoft Entra ID: 468 пристроїв на 326 облікових записів у 305 організаціях, з доступом, який переживає зміну пароля."
type: phishing
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-03        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "326 облікових записів користувачів у 305 організаціях, що працюють з Microsoft 365 і Microsoft Entra ID, за підрахунком компанії Huntress. Самі організації та їхні галузі не названо."
sector: "Різні галузі (організації, що користуються Microsoft 365)"
entry: "Фішинг із кодом пристрою: приманка у вигляді угоди про нерозголошення, нібито захищеної Adobe, змушувала жертв вводити код нападника на справжній сторінці входу Microsoft, і нападник отримував токени до їхнього облікового запису."
impact: "468 чужих пристроїв з Windows, зареєстрованих на 326 облікових записів. Кожен отримав Primary Refresh Token, який працює й після зміни пароля, а нападники входили до Entra ID, Microsoft Office, OneDrive, SharePoint і Exchange."
timeline:
  - date: 2026-11
    text: "Увесь листопад, здебільшого в будні, нападники розсилають фішинг із кодами пристроїв користувачам Microsoft 365 і реєструють на їхні облікові записи чужі пристрої з Windows."
  - date: 2026-11
    text: "Лише за робочі дні перших двох тижнів листопада зареєстровано 276 чужих пристроїв у 168 організаціях, за даними Huntress."
  - date: 2026-11
    text: "Одна назва пристрою, MH-51FB898341CEA47A, за 10 днів з'являється у 24 організаціях."
  - date: 2026-12-03
    text: "Huntress публікує звіт: 468 пристроїв, 326 облікових записів, 305 організацій, а також IP-адреси нападників, остання з яких досі активна."
attack:
  - tactic: "Початковий доступ"
    id: T1566.002
    name: "Phishing: Spearphishing Link"
    text: "Приманкою у вигляді фальшивої угоди про нерозголошення, нібито захищеної Adobe, змушували жертв ввести код пристрою нападника на справжній сторінці входу Microsoft."
  - tactic: "Доступ до облікових даних"
    id: T1528
    name: "Steal Application Access Token"
    text: "Щойно жертва завершувала вхід, отримували токени доступу й оновлення для застосунку Microsoft Authentication Broker."
  - tactic: "Закріплення"
    id: T1098.005
    name: "Account Manipulation: Device Registration"
    text: "Реєстрували на облікові записи жертв чужі пристрої з Windows, часто з назвою «MH-» плюс 16 символів, щоб отримати Primary Refresh Token, який переживає зміну пароля."
  - tactic: "Горизонтальне переміщення"
    id: T1550.001
    name: "Use Alternate Authentication Material: Application Access Token"
    text: "Використовували викрадені токени через скрипт на Python з інших IP-адрес і з їхньою допомогою діставалися до OneDrive, SharePoint і Exchange."
detect:
  - "У журналах входу Entra, інтерактивних і неінтерактивних, шукайте входи за кодом пристрою, особливо ті, після яких user agent змінюється на програмний, як-от `python-requests` чи `node`. Далі йдіть за ідентифікатором сесії."
  - "У журналах аудиту Entra шукайте реєстрації пристроїв із назвою `MH-` плюс 16 шістнадцяткових символів або зі збіркою Windows `10.0.19041.928`, `10.0.19045.2006`, `10.0.19045.0` чи `10.0.26100` без апаратних ідентифікаторів."
  - "У Microsoft Defender XDR реагуйте на сповіщення «User session compromised by device code phishing» і «Suspicious Entra device join or registration»."
  - "Перевірте журнали входу на IP-адреси, які опублікувала Huntress: `181.214.147.42`, `92.62.251.249`, `37.252.11.196`, `146.103.38.149` і `193.109.193.166`. За словами Huntress, нападники їх змінюють."
check:
  - "Знайшовши чужий пристрій, спершу видаліть його в Entra ID, потім відкличте сесії користувача й лише тоді змініть пароль. Сама зміна пароля доступу не припиняє."
  - "Маючи Entra ID P1 або вищу ліцензію, заблокуйте вхід за кодом пристрою через Conditional Access там, де він нікому не потрібен."
  - "Обмежте, хто може реєструвати чи приєднувати пристрої, скільки пристроїв може додати кожен користувач, і вимагайте багатофакторну автентифікацію для реєстрації."
  - "Для кожного ураженого облікового запису перевірте зареєстровані пристрої, методи багатофакторної автентифікації й правила пошти та приберіть усе незнайоме."
  - "Скажіть користувачам вводити код пристрою лише тоді, коли вони самі почали вхід або знають, що це зробив колега, якому вони довіряють."
unknown:
  - "Хто за цим стоїть. Huntress не пов'язує кампанію з жодним відомим угрупованням. У лютому 2025 року Microsoft описувала схожий ланцюжок від фішингу з кодом пристрою до Primary Refresh Token у групи, яку вона називає Storm-2372, але Huntress каже, що збігів недостатньо, щоб їх пов'язати."
  - "Які організації й галузі постраждали і що нападники забрали з OneDrive, SharePoint і Exchange."
  - "Як розсилали приманки і наскільки кампанія ширша за те, що бачила Huntress."
jobs: [soc-analyst, iam-engineer, incident-responder, detection-engineer, threat-hunter]
topics: [phishing-analysis, identity-attacks, mfa-conditional-access, m365-security, token-security, device-identity]
sources:
  - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
    url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
  - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
    url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
  - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
    url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
  - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
    url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
---

Вхід за кодом пристрою — функція Microsoft для пристроїв, на яких незручно вводити пароль, як-от смарт-телевізорів і принтерів: пристрій показує короткий код, а ви вводите його на сайті Microsoft з телефона чи комп'ютера. Під час фішингу з кодом пристрою такий вхід починає нападник, а код вводить жертва. Вона бачить справжню сторінку Microsoft і сама підтверджує запит багатофакторної автентифікації, тож підробного сайту, який можна помітити, немає.

3 грудня 2026 року компанія Huntress описала кампанію, яка весь листопад користувалася цим прийомом із приманкою у вигляді угоди про нерозголошення, нібито захищеної Adobe. Щойно жертва входила, нападник отримував токени для застосунку Microsoft Authentication Broker, використовував їх через скрипт на Python з іншої IP-адреси й реєстрував на обліковий запис новий пристрій з Windows. Huntress нарахувала 468 таких пристроїв на 326 облікових записів у 305 організаціях. Багато з них мали назву «MH-» плюс 16 символів і повідомляли однакову збірку Windows 10 — стандартне значення публічного інструмента ROADtools. Входи йшли через резидентні проксі, і жодна IP-адреса не обслуговувала більше двох жертв.

Зареєстрований пристрій отримує Primary Refresh Token — довготривалий ключ для входу. Microsoft анулює його під час зміни пароля, лише якщо його отримали за допомогою пароля, тож токен із фішингової сесії працює й після скидання. Він навіть задовольняє правила Conditional Access, які вимагають зареєстрованого пристрою. З ним нападники діставалися до OneDrive, SharePoint і Exchange.

Microsoft Defender помітив атаку на 25 із 47 жертв в організаціях, де Huntress бачила дані Defender, і автоматично застосував до цих облікових записів заходи стримування. Huntress не пов'язує кампанію з відомим угрупованням. Вона радить спершу видаляти чужий пристрій, а вже потім щось скидати, і блокувати вхід за кодом пристрою всюди, де він не потрібен.
