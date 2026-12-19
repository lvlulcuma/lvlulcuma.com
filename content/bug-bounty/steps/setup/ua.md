---
title: "Налаштувати Burp, тестовий браузер і два акаунти"
dek: "Burp Suite Community, другий браузер, що пропускає трафік через нього, журнал, навчальна лабораторія на власному комп'ютері і два тестові акаунти: робоче середовище для всіх наступних кроків шляху."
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
    caption: "«Жертва» працює в тестовому профілі Firefox, «зловмисник» — у власному браузері Burp. Обидва надсилають трафік через Burp на <code>127.0.0.1:8080</code> до Juice Shop на <code>127.0.0.1:3000</code>, тож кожен запит потрапляє в HTTP history у Burp."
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
revisions:
  - date: 2026-12-18
    note: "Додано 20 хвилин, які забрали два тестові акаунти."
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
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Чому цей крок і чому саме зараз

Кожен наступний крок зводиться до одного руху: побачити запит, змінити його, надіслати ще раз і подивитися, що з ним
зробить застосунок. Усе це відбувається в Burp Suite, тому він іде першим. Чимало вразливостей на цьому шляху,
починаючи з контролю доступу в кроці 2, видно лише тоді, коли порівнюєш два акаунти: до чиїх даних може дістатися
інший користувач або що звичайний користувач може зробити замість адміністратора. Тому цей крок також налаштовує два
тестові акаунти, кожен у своєму браузері, і обидва працюють через Burp.

## Що робити

Burp Suite — це проксі: він стоїть між браузером і сайтом і показує кожен запит і кожну відповідь. Його безкоштовної
Community Edition вистачить на цьому шляху надовго. Крок налаштовує чотири речі в такому порядку: Burp, другий
браузер, що теж пропускає трафік через Burp, журнал для нотаток і навчальну лабораторію із застосунків, вразливих
навмисно, яка працює лише на вашому комп'ютері. Потім — два акаунти в цій лабораторії, по одному на браузер. Як
влаштовані запит, його заголовки й cookie, пояснює тема «Як працює веб» (посилання нижче).

Назви меню, кнопок і налаштувань наведено так, як їх показує англійський інтерфейс.

<!-- pic: traffic -->

### Burp Suite і чотири основні дії

Встановіть Burp і опануйте чотири дії, на яких тримається весь шлях. Усі чотири працюють у безкоштовній Community
Edition і у власному браузері Burp, який не потребує налаштування.

<!-- pic: moves -->

1. Створіть безкоштовний акаунт у [Web Security Academy](https://portswigger.net/web-security). Лабораторії й
   навчальні посібники нижче просять увійти.
2. [Завантажте й встановіть Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install),
   потім створіть тимчасовий проєкт із типовими налаштуваннями Burp. Беріть інсталятор для своєї системи, а не
   JAR-файл: на Mac з Apple silicon браузер Burp працює, лише якщо Burp встановлено інсталятором (чип видно в меню
   Apple > **About This Mac**).
   <!-- guide: install-burp-suite -->
3. Пройдіть вступні посібники PortSwigger по порядку, у браузері Burp (**Proxy > Intercept > Open browser**):
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)
     (Burp Repeater)

   Серія має ще два посібники. Пропустіть їх: вони потребують платної редакції Professional.

> [!TIP]
> Якщо сторінки перестали вантажитися, увімкнено **Intercept**: він тримає кожен запит, доки ви не натиснете
> **Forward**. Вимикайте його, коли хочете лише спостерігати.

**Готово, коли:** ви вмієте перехопити, змінити, повторно надіслати запит і задати межі.

### Тестовий профіль Firefox

Другий браузер, що теж пропускає трафік через Burp, щоб у двох акаунтах можна було бути одночасно. Тримайте його лише
для тестів: жодних особистих входів, жодної синхронізації (Sync).
<!-- guide: set-up-firefox-burp -->

1. Створіть профіль: натисніть значок облікового запису на панелі Firefox, потім **Profiles > + New profile**, і
   назвіть його "testing". Якщо пункту Profiles ще немає (Mozilla вмикає його поступово), введіть `about:profiles` в
   адресному рядку, натисніть **Create a New Profile**, а потім **Launch profile in new browser**.
2. У цьому профілі встановіть [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/). У
   його **Options**, на вкладці **Proxies**, натисніть **Add** і заповніть форму:

   <!-- pic: foxyproxy -->
3. Встановіть сертифікат Burp, щоб HTTPS-сайти працювали через Burp: коли Burp запущено, відкрийте
   `http://burpsuite` і натисніть **CA Certificate**. Потім у Firefox відкрийте **Settings > Privacy & Security >
   Certificates > View Certificates > Authorities > Import**, виберіть файл і позначте **This certificate can
   identify websites**. Перезапустіть Firefox і відкрийте будь-який HTTPS-сайт: немає попередження — усе працює.
4. Дозвольте йому пропускати через Burp і трафік вашого власного комп'ютера. Firefox типово оминає проксі для
   `127.0.0.1`, а навчальна лабораторія працює саме там. Лише в цьому профілі відкрийте `about:config`, знайдіть
   параметр і перемкніть його на `true`:

   <!-- pic: localhost -->
5. Відкрийте кілька сторінок і подивіться, як вони з'являються в Burp у **Proxy > HTTP history**.

**Готово, коли:** HTTPS-сторінки відкриваються в профілі без попереджень і видні в Burp.

### Журнал і ваші щотижневі блоки

Журнал — місце для кожної лабораторії, кожного звіту й кожної ідеї відтепер: звичайні Markdown-файли або програма
для нотаток, як-от Obsidian. Створіть його каркас зараз, щоб наступні кроки його лише заповнювали.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Створіть п'ять тек, показаних вище.
2. Створіть два шаблони з рядками, показаними вище: для нотаток до лабораторій і для щотижневого журналу.
3. Почніть нотатку класу «Access control» лише із заголовком для чек-листа з п'яти пунктів (його заповнює крок 2).
4. Почніть журнал звітів: таблицю із шістьма стовпцями, показаними вище.
5. Додайте в календар п'ять навчальних блоків на тиждень як повторювані події:

   <!-- pic: week -->

**Готово, коли:** шаблони збережено, а блоки повторюються в календарі.

### Навчальна лабораторія

[Лабораторія для атак на вебзастосунки та API](/ua/lab/web-app-hacking/) запускає чотири навмисно вразливі
застосунки (Juice Shop, WebGoat, VAmPI і DVGA), доступні лише з вашого комп'ютера. Дійте за тією сторінкою; перший
запуск завантажує кілька гігабайтів.

1. Встановіть Docker, якщо його ще немає: Docker Desktop на Windows або Mac, Docker Engine із плагіном Compose на
   Linux.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. У теці `practice-lab` завантажте `compose.yaml` зі сторінки лабораторії й прочитайте його: кожен рядок із портом
   починається з `127.0.0.1`. Запустіть застосунки й перевірте їх:

   ```
   docker compose up -d
   docker compose ps
   ```

   Зачекайте, доки кожен застосунок покаже `Up`. На Mac з Apple silicon Juice Shop, WebGoat і VAmPI зібрано для його
   чипа; якщо DVGA не запускається, скористайтеся виправленням у розділі
   [Якщо щось пішло не так](/ua/lab/web-app-hacking/#якщо-щось-пішло-не-так) на сторінці лабораторії.
3. Відкрийте кожен застосунок, як описано на сторінці лабораторії: Juice Shop за адресою `http://127.0.0.1:3000`,
   WebGoat (створіть його локальний акаунт), VAmPI (один раз `/createdb`), DVGA у режимі для початківців. Завдання
   Juice Shop залиште для кроку 2.
4. Відкрийте Juice Shop і в браузері Burp, і в тестовому профілі Firefox та перевірте, що запити з обох з'являються в
   **Proxy > HTTP history**.
5. Додайте Juice Shop до меж (scope) у Burp: у **Target > Site map** клацніть правою кнопкою на
   `http://127.0.0.1:3000`, виберіть **Add to scope** і натисніть **Yes**, коли Burp спитає про трафік поза межами.
   Потім натисніть фільтр відображення над списком у **Proxy > HTTP history** і виберіть **Show only in-scope
   items**. Community Edition забуває межі, коли Burp закривається, тож додавайте їх щоразу знову.

**Готово, коли:** усі чотири застосунки відкриваються, а запити Juice Shop з обох браузерів є в Burp.

### Два акаунти

Два акаунти в Juice Shop, кожен у своєму браузері, обидва через Burp. Починаючи з кроку 2, перевірки контролю доступу
порівнюють, до чого з даних одного акаунта може дістатися інший.

1. Створіть два акаунти з вигаданими адресами пошти, «зловмисника» і «жертву»: у Juice Shop **Account > Login > Not
   yet a customer?**, заповніть форму й натисніть **Register**, потім увійдіть. «Жертва» працює в тестовому профілі
   Firefox, «зловмисник» — у браузері Burp.
2. Перевірте, що в HTTP history у Burp є запити з обох, кожен зі своїм токеном сесії. Juice Shop надсилає токен у
   заголовку `Authorization` кожного запиту, після `Bearer `.
3. Повторіть один запит із сесією іншого акаунта: клацніть правою кнопкою на одному із запитів «жертви» в **Proxy >
   HTTP history** і виберіть **Send to Repeater**. На вкладці **Repeater** замініть токен після `Bearer ` на токен
   «зловмисника» (скопіюйте його з будь-якого його запиту):

   <!-- pic: repeater -->
4. Коли закінчите, вимкніть лабораторію командою `docker compose down`. Вимкнений вразливий застосунок атакувати не
   можна. Наступного разу `docker compose up -d` у тій самій теці запустить її знову.

> [!TIP]
> Токен сесії діє як пароль до свого акаунта, доки не сплине його строк. Тримайте токени в лабораторії: не в
> нотатках, якими ділитеся, не на знімках екрана, а згодом і не у звітах.

**Готово, коли:** запити обох акаунтів видно в HTTP history у Burp, а один запит повторено в Repeater із сесією іншого
акаунта.

### Запишіть

1. У щотижневому журналі запишіть: скільки годин забрала кожна частина; встановлені версії (Burp: **Help > About**;
   Firefox: **Help > About Firefox**, а на Mac **Firefox > About Firefox**; Docker: виконайте `docker version` і
   прочитайте рядок `Server:`); що забрало найбільше часу; що зламалося і як це виправлено.

**Готово, коли:** нотатки збережено. З ними наступне налаштування піде значно швидше.

## Як це пройшло

Найдовше тривали Burp і посібники, бо по ходу хотілося самому знайти якусь вразливість. Решта пройшла гладко, якщо не
рахувати заминки вище: це пункт 4 частини про профіль Firefox, і його найлегше пропустити.

Усе налаштовано на Burp Suite Community 2026.12.2, Firefox 162 і Docker Desktop 4.74. Поки що нічого не хочеться
робити інакше.

## Ваш чек-лист

Коротка версія, щоб пройтися нею щоразу, коли налаштовуєте все знову:

1. Burp Suite Community відкривається, а **Proxy > Intercept > Open browser** запускає власний браузер Burp.
2. Тестовий профіль Firefox надсилає трафік через FoxyProxy у Burp на `127.0.0.1:8080`, сертифікат CA від Burp
   імпортовано, а `network.proxy.allow_hijacking_localhost` має значення `true`.
3. Лабораторія працює з усіма портами на `127.0.0.1`, Juice Shop відкривається на `http://127.0.0.1:3000` і входить
   до меж (scope) у Burp.
4. Два акаунти, по одному на браузер, кожен зі своїм токеном в HTTP history у Burp.
5. Лабораторію вимкнено, коли роботу закінчено.

## Звіти, які варто прочитати

Три розкриті звіти, у яких нижча роль зробила те, що дозволено лише вищій. Кожну вразливість знайдено, порівнюючи, що
можуть дві ролі, — саме для цього й потрібні два акаунти.

## Коли готово

Burp, тестовий профіль, лабораторія й два акаунти працюють разом: запити обох акаунтів видно в HTTP history у Burp, а
один запит повторено в Repeater із сесією іншого акаунта.
