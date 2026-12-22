---
title: "Налаштувати Burp, тестовий браузер і два акаунти"
dek: "Налаштування для всіх наступних кроків: Burp Suite, другий браузер, що працює через нього, навчальна лабораторія і два тестові акаунти."
step: 1
date: 2026-12-17
week: 1
from: 2026-12-14
to: 2026-12-16
hours: 4.33
cwe: []
topics: [web-basics, web-app-testing]
lab: web-app-hacking
visuals:
  # The author's own canvas from this step (Excalidraw), exported as a PNG and converted to WebP.
  traffic:
    kind: drawing
    src: "/bug-bounty/setup/traffic.webp"
    width: 936
    height: 715
    alt: "Намальована від руки схема середовища. Угорі: браузер Firefox «жертви» показує Juice Shop на 127.0.0.1:3000, а його трафік іде до Burp Suite на 127.0.0.1:8080 і назад. Унизу: браузер Burp Suite «зловмисника» робить те саме."
    caption: "«Жертва» в профілі Firefox, «зловмисник» у браузері Burp. Обидва працюють через Burp (<code>127.0.0.1:8080</code>) з Juice Shop (<code>127.0.0.1:3000</code>), тож кожен запит видно в Burp."
  moves:
    kind: cards
    cards:
      - title: "Перехопити"
        text: "Затримати запит, перш ніж він вийде з браузера."
        tags: ["Proxy > Intercept"]
      - title: "Змінити"
        text: "Відредагувати затриманий запит і пропустити далі."
        tags: ["Forward"]
      - title: "Надіслати повторно"
        text: "Надіслати запит ще раз, щоразу зі змінами."
        tags: ["Repeater"]
      - title: "Задати межі"
        text: "Залишити на виду лише трафік цілі."
        tags: ["Add to scope"]
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Поле", "Що ввести"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "Потім натисніть <strong>Save</strong> і виберіть \"Burp\" кнопкою FoxyProxy на панелі."
  localhost:
    kind: window
    title: "about:config"
    head: ["Параметр", "Значення"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Типово у Firefox", value: "false", tone: stop }
      - { label: "Для лабораторії", value: "true", tone: go }
    caption: "Зі значенням <code>false</code> запити до <code>127.0.0.1</code> оминають проксі, тож трафік лабораторії до Burp не доходить."
  journal:
    kind: cards
    layout: rows
    cards:
      - title: "Classes"
        text: "Одна нотатка на клас вразливостей."
        tags: ["Її чек-лист із 5 пунктів"]
      - title: "Labs"
        text: "Одна нотатка на лабораторію."
        tags: ["Що припустив розробник", "Запит, який це зламав", "Виправлення одним рядком"]
      - title: "Reports"
        text: "Одна нотатка на прочитаний звіт і журнал звітів."
        tags: ["дата", "програма", "клас", "функція", "ідея одним рядком", "рівень серйозності"]
      - title: "Targets"
        text: "Одна нотатка на програму, коли дійде до реальних."
        tags: ["Далі на шляху"]
      - title: "Weekly log"
        text: "Одна нотатка на тиждень."
        tags: ["години за блоками", "розв'язані лабораторії", "прочитані звіти", "перевірені ідеї"]
  week:
    kind: cards
    cards:
      - title: "Learn"
        text: "Прочитати тему, потім пройти її лабораторії."
        tags: ["2 год"]
      - title: "Redo"
        text: "Наступного дня: найважчі лабораторії ще раз, з пам'яті."
        tags: ["45 хв"]
      - title: "Read"
        text: "Розкриті звіти, по нотатці на кожен."
        tags: ["45 хв"]
      - title: "Build"
        text: "Навчальні застосунки й власні невеликі інструменти."
        tags: ["2½ год"]
      - title: "Notes"
        text: "Закрити тиждень: журнал і крок."
        tags: ["45 хв"]
  repeater:
    kind: window
    title: "Burp Repeater"
    head: ["Заголовок", "Значення"]
    rows:
      - ["Authorization", "…"]
    mark: 1
    states:
      - { label: "Як надіслано", value: "<code>Bearer</code> + токен «жертви»" }
      - { label: "Повторено", value: "<code>Bearer</code> + токен «зловмисника»" }
    caption: "Натисніть <strong>Send</strong> і порівняйте дві відповіді. Якщо в запиті є ще й cookie <code>token</code>, замініть і його."
  orders:
    kind: window
    title: "Burp Repeater (вигаданий)"
    rows:
      - ["Запит", "<code>GET /orders/1042</code>"]
      - ["Токен", "«зловмисника»"]
      - ["Відповідь", "<code>200 OK</code>"]
      - ["У відповіді", "ім'я та адреса «жертви»"]
    mark: 4
went:
  stats:
    - { n: "4 год 20 хв", label: "витрачено із приблизно 7 запланованих" }
    - { n: "2 год", label: "на Burp і його посібники, найдовша частина" }
    - { n: "1", label: "заминка, виправлена в about:config" }
  hours:
    - { part: "Burp і його посібники", h: 2 }
    - { part: "Журнал і календар", h: 0.5 }
    - { part: "Навчальна лабораторія", h: 1 }
    - { part: "Два акаунти", h: 0.33 }
    - { part: "Нотатки", h: 0.5 }
  snags:
    - problem: "Трафік Juice Shop з тестового профілю Firefox не з'являвся в Burp."
      fix: "<code>network.<wbr>proxy.<wbr>allow_hijacking_localhost</code> досі мав значення <code>false</code>. Перемикання на <code>true</code> в <code>about:config</code> усе виправило."
reports:
  - title: "Редактор міг вмикати функції робочого простору, доступні лише адміністраторам"
    url: "https://hackerone.com/reports/3371414"
    where: "Lovable VDP · HackerOne"
    year: 2025
    paid: "Без винагороди (VDP)"
    line: "Як легко зловжити функцією, коли сервер не перевіряє JWT за запитом."
  - title: "Учасник команди з дозволом Program міг зробити себе адміністратором"
    url: "https://hackerone.com/reports/605720"
    where: "Власна програма HackerOne"
    year: 2019
    paid: "$2 500"
    line: "Незахищені права адміністратора рано чи пізно використають."
  - title: "Звичайний учасник міг видаляти дошки всупереч обмеженню від адміністраторів"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
    where: "Trello · Bugcrowd"
    year: 2025
    paid: "$1 200 · P3"
    line: "Зміна одного ідентифікатора відкриває дію, доступну лише адміністраторові."
checkpoint:
  - kind: "Полагодьте налаштування"
    q: "Juice Shop відкривається у вашому тестовому профілі Firefox. Інші сайти видно в Burp, а Juice Shop — ні. Що перевірити спершу?"
    options:
      - "Сертифікат CA від Burp"
      - "<strong>Intercept</strong>: чи не ввімкнено його"
      - "<code>network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost</code>"
      - "Docker: чи не зупинилася лабораторія"
    answer: 3
    why: "Firefox оминає проксі для <code>127.0.0.1</code>, доки цей параметр не має значення <code>true</code>. Сторінка відкривається, отже лабораторія працює. Сертифікат потрібен лише для HTTPS, а Juice Shop тут працює через звичайний HTTP."
    see: 2
  - kind: "Знайдіть ризик"
    q: "Три рядки з портом для Juice Shop у <code>compose.yaml</code>. Який із них може відкрити застосунок іншим людям у тій самій мережі Wi-Fi?"
    options:
      - "<code>\"3000:3000\"</code>"
      - "<code>\"127.0.0.1:3000:3000\"</code>"
      - "<code>\"127.0.0.1:3001:3000\"</code>"
    answer: 1
    why: "Якщо спереду немає адреси, Docker відкриває порт у кожній мережі, до якої під'єднано комп'ютер. <code>127.0.0.1</code> залишає застосунок лише на вашому комп'ютері. Інше перше число змінює тільки порт, який ви відкриваєте."
    see: 3
  - kind: "Прочитайте відповідь"
    q: "Ви ще раз надіслали один із запитів «жертви», але з токеном «зловмисника». Про що говорить відповідь?"
    pic: orders
    options:
      - "Усе гаразд: токен дійсний, тож <code>200</code> — правильно"
      - "Сервер не перевіряє, чиє це замовлення"
      - "Токен «жертви» витік"
    answer: 2
    why: "Дійсний токен показує лише, хто надсилає запит. Сервер має ще й перевірити, чи належить йому це замовлення. Нічого не витекло: «зловмисник» використав власний токен. Саме про такі вразливості крок 2."
    see: 4
  - kind: "Зі звітів"
    q: "На сайті самої HackerOne учасник команди не бачив меню Group Management. Та все ж зробив себе адміністратором. Як?"
    options:
      - "Вгадав пароль адміністратора"
      - "Адміністратор додав його помилково"
      - "Відкрив сторінку за її адресою, і це спрацювало"
    answer: 3
    why: "Меню було приховане, але сторінка за ним усе одно відкривалася. Приховане меню — це не замок: сервер має перевіряти роль у кожному запиті."
    see: reports
  - kind: "За слідом грошей"
    q: "За звіт про HackerOne заплатили $2 500. Вразливість у Lovable була схожа, але за неї не заплатили нічого. Чому?"
    options:
      - "Звіт надіслали до VDP"
      - "Це не була справжня вразливість"
      - "Хтось повідомив про неї раніше"
    answer: 1
    why: "VDP (програма розкриття вразливостей) зазвичай дає подяку й визнання, а не гроші. Перш ніж тестувати, перевірте, яка саме це програма."
    see: reports
  - kind: "Що далі?"
    q: "Видаляти дошки в цьому робочому просторі можуть лише адміністратори. Ви тестуєте як звичайний учасник, і у видаленні вам відмовлено. Що спробувати далі?"
    options:
      - "Те саме видалення ще кілька сотень разів"
      - "Інший шлях до того самого результату, наприклад перенести дошку у власний робочий простір"
      - "Нічого: перевірка працює, тож вразливості тут немає"
    answer: 2
    why: "Саме так було у звіті про Trello. Видалення блокувалося, але змінений запит переніс дошку у власний робочий простір учасника, де її можна було видалити. За звіт заплатили $1 200. Якщо одні двері зачинено, спробуйте інші, що ведуть до тієї самої кімнати."
    see: reports
revisions:
  - date: 2026-12-18
    note: "Додано 20 хвилин, які забрали два тестові акаунти."
  - date: 2026-12-19
    note: "Коротше й простіше, покрокові дії — в інструкціях. Журнал тепер необов'язковий, у кінці."
  - date: 2026-12-21
    note: "Додано короткий тест: шість запитань про налаштування і звіти."
sources:
  - name: "PortSwigger: Download and install Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install"
  - name: "PortSwigger: Intercepting HTTP traffic with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic"
  - name: "PortSwigger: Modifying HTTP requests with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests"
  - name: "PortSwigger: Setting the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope"
  - name: "PortSwigger: Reissuing requests with Burp Repeater"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests"
  - name: "PortSwigger: Using the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "PortSwigger: Installing Burp's CA certificate in Firefox"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/proxy-setup/certificate/firefox"
  - name: "Mozilla Support: Manage Firefox profiles"
    url: "https://support.mozilla.org/kb/profile-management"
  - name: "Mozilla bug 1535581: proxying localhost needs network.proxy.allow_hijacking_localhost"
    url: "https://bugzilla.mozilla.org/show_bug.cgi?id=1535581"
  - name: "FoxyProxy Standard for Firefox"
    url: "https://addons.mozilla.org/firefox/addon/foxyproxy-standard/"
  - name: "FoxyProxy: browser extension source code (Options, Proxies, Add and Save)"
    url: "https://github.com/foxyproxy/browser-extension"
  - name: "OWASP Juice Shop: frontend source code (register, login, the token in the Authorization header)"
    url: "https://github.com/juice-shop/juice-shop/tree/master/frontend/src/app"
  - name: "Docker: Port publishing and mapping (which addresses a port opens on)"
    url: "https://docs.docker.com/engine/network/port-publishing/"
  - name: "HackerOne: Understanding Public and Private Bug Bounties and Vulnerability Disclosure Programs"
    url: "https://www.hackerone.com/blog/understanding-public-and-private-bug-bounties-and-vulnerability-disclosure-programs"
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Чому цей крок і чому саме зараз

Кожен наступний крок зводиться до одного руху: побачити запит, змінити його, надіслати ще раз і подивитися, що зробить
застосунок. Усе це відбувається в Burp Suite, тому він іде першим. Чимало вразливостей, починаючи з контролю доступу в
кроці 2, видно лише тоді, коли порівнюєш два акаунти, тож цей крок налаштовує два.

## Що робити

Burp Suite — це проксі: він стоїть між браузером і сайтом і показує кожен запит і кожну відповідь. Його безкоштовної
Community Edition вистачить на цьому шляху надовго. Як влаштовані запити, заголовки й cookie, пояснює тема «Як працює
веб» (посилання нижче).

Назви меню, кнопок і налаштувань наведено так, як їх показує англійський інтерфейс.

<!-- pic: traffic -->

### Burp Suite і чотири основні дії

Встановіть Burp і опануйте чотири дії, на яких тримається весь шлях. Усі чотири працюють у безкоштовній редакції, у
власному браузері Burp.

<!-- pic: moves -->

1. Створіть безкоштовний акаунт у [Web Security Academy](https://portswigger.net/web-security). Її лабораторії й
   посібники просять увійти.
2. Встановіть [Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install)
   інсталятором для своєї системи і створіть тимчасовий проєкт із типовими налаштуваннями Burp.
   <!-- guide: install-burp-suite -->
3. Пройдіть перші чотири вступні посібники PortSwigger по порядку, у браузері Burp (**Proxy > Intercept > Open
   browser**). Два наступні пропустіть: вони потребують платної редакції.
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)

> [!TIP]
> Сторінки перестали вантажитися? Увімкнено **Intercept**: він тримає кожен запит, доки ви не натиснете **Forward**.
> Вимикайте його, коли хочете лише спостерігати.

**Готово, коли:** ви вмієте перехопити, змінити, повторно надіслати запит і задати межі.

### Тестовий профіль Firefox

Другий браузер, що теж працює через Burp, щоб у двох акаунтах можна було бути одночасно. Лише для тестів: жодних
особистих входів, жодної синхронізації (Sync).
<!-- guide: set-up-firefox-burp -->

1. Створіть профіль Firefox із назвою "testing".
2. У ньому встановіть [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) і додайте
   Burp як проксі:

   <!-- pic: foxyproxy -->
3. Імпортуйте сертифікат CA від Burp (з `http://burpsuite`, коли Burp запущено), щоб працювали HTTPS-сайти.
4. Firefox оминає проксі для `127.0.0.1`, а лабораторія працює саме там. В `about:config` цього профілю перемкніть
   параметр на `true`:

   <!-- pic: localhost -->
5. Відкрийте кілька сторінок і перевірте, що вони з'являються в Burp у **Proxy > HTTP history**.

**Готово, коли:** HTTPS-сторінки відкриваються без попереджень і видні в Burp.

### Навчальна лабораторія

[Лабораторія для атак на вебзастосунки та API](/ua/lab/web-app-hacking/) запускає чотири навмисно вразливі
застосунки (Juice Shop, WebGoat, VAmPI і DVGA), доступні лише з вашого комп'ютера. Перший запуск завантажує кілька
гігабайтів.

1. Встановіть Docker: Docker Desktop на Windows або Mac, Docker Engine із плагіном Compose на Linux.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. У теці `practice-lab` завантажте `compose.yaml` зі сторінки лабораторії й перевірте, що кожен рядок із портом
   починається з `127.0.0.1`. Запустіть застосунки й зачекайте, доки кожен покаже `Up`:

   ```
   docker compose up -d
   docker compose ps
   ```

   Якщо на Mac з Apple silicon не запускається DVGA, див.
   [Якщо щось пішло не так](/ua/lab/web-app-hacking/#якщо-щось-пішло-не-так) на сторінці лабораторії.
3. Відкрийте кожен застосунок, як описано на сторінці лабораторії. Завдання Juice Shop залиште для кроку 2.
4. Відкрийте Juice Shop (`http://127.0.0.1:3000`) в обох браузерах і перевірте, що обидва з'являються в **Proxy >
   HTTP history**.
5. Додайте Juice Shop до меж (scope) у Burp: у **Target > Site map** клацніть правою кнопкою на
   `http://127.0.0.1:3000`, виберіть **Add to scope** і натисніть **Yes**. Потім у **Proxy > HTTP history** увімкніть
   **Show only in-scope items**. Безкоштовна редакція забуває межі, коли Burp закривається, тож додавайте їх щоразу.

**Готово, коли:** усі чотири застосунки відкриваються, а запити Juice Shop з обох браузерів є в Burp.

### Два акаунти

Два акаунти в Juice Shop: «жертва» в профілі Firefox, «зловмисник» у браузері Burp. Починаючи з кроку 2, ви
порівнюєте, до чого з даних одного акаунта може дістатися інший.

1. Зареєструйте обидва з вигаданими адресами пошти (**Account > Login > Not yet a customer?**) і увійдіть.
2. У Burp, у **Proxy > HTTP history**, перевірте, що запити кожного акаунта мають свій токен: Juice Shop надсилає його
   в заголовку `Authorization`, після `Bearer `.
3. Клацніть правою кнопкою на одному із запитів «жертви», виберіть **Send to Repeater** і замініть токен на токен
   «зловмисника»:

   <!-- pic: repeater -->
4. Коли закінчите, вимкніть лабораторію командою `docker compose down`: вимкнений застосунок атакувати не можна.
   `docker compose up -d` запустить її знову.

> [!TIP]
> Токен сесії діє як пароль, доки не сплине його строк. Не тримайте його в нотатках, якими ділитеся, на знімках
> екрана й у звітах.

**Готово, коли:** запити обох акаунтів видно в Burp, а один запит повторено з токеном іншого акаунта.

### Журнал і розпорядок
<!-- optional -->

Наступним крокам він не потрібен, але допомагає краще запам'ятати: нотатка до кожної лабораторії, звіту й ідеї та
сталий час для навчання. Підійдуть Markdown-файли або програма для нотаток.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Створіть п'ять тек, показаних вище.
2. Створіть два шаблони: для нотаток до лабораторій і для щотижневого журналу.
3. Почніть нотатку класу «Access control» з порожнім чек-листом на п'ять пунктів. Його заповнить крок 2.
4. Почніть журнал звітів: таблицю із шістьма стовпцями, показаними вище.
5. Додайте в календар п'ять навчальних блоків на тиждень як повторювані події:

   <!-- pic: week -->
6. У щотижневому журналі запишіть, скільки часу забрала кожна частина цього кроку, які версії встановлено, що
   зламалося і як це виправлено.

**Готово, коли:** шаблони збережено, блоки повторюються в календарі, а нотатки до цього кроку є в журналі.

## Як це пройшло

Найдовше тривали Burp і посібники, бо по ходу хотілося самому знайти якусь вразливість. Решта пройшла гладко, якщо не
рахувати заминки вище: це пункт 4 частини про профіль Firefox, і його найлегше пропустити.

Усе налаштовано на Burp Suite Community 2026.12.2, Firefox 162 і Docker Desktop 4.74. Поки що нічого не хочеться
робити інакше.

## Ваш чек-лист

Коротка версія, щоразу, коли налаштовуєте все знову:

1. Burp відкривається, а **Proxy > Intercept > Open browser** запускає його браузер.
2. Тестовий профіль Firefox працює через Burp (`127.0.0.1:8080`), сертифікат Burp імпортовано, а
   `network.proxy.allow_hijacking_localhost` має значення `true`.
3. Усі порти лабораторії на `127.0.0.1`, а Juice Shop входить до меж (scope) у Burp.
4. Два акаунти, по одному на браузер, кожен зі своїм токеном у Burp.
5. Лабораторію вимкнено, коли роботу закінчено.

## Звіти, які варто прочитати

Три розкриті звіти, у яких нижча роль зробила те, що дозволено лише вищій. Кожну вразливість знайдено, порівнюючи дві
ролі, — саме для цього й потрібні два акаунти.

## Коли готово

Burp, тестовий профіль, лабораторія й обидва акаунти працюють разом.
