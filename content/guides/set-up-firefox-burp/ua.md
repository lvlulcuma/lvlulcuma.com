---
# Guide → lvlulcuma.com/ua/guides/set-up-firefox-burp/
title: "Налаштувати тестовий профіль Firefox для Burp"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 5   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: [install-burp-suite]   # guides to do first (folder names); shown as "Before you start"
dek: "Окремий Firefox лише для тестів: його трафік іде через Burp завдяки FoxyProxy, HTTPS працює із сертифікатом Burp, а в Burp видно навіть лабораторію на вашому власному комп'ютері."
visuals:
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Поле", "Що ввести"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "127.0.0.1:8080 — це адреса, на якій Burp типово слухає. У списку <strong>Type</strong> у FoxyProxy є й готовий пункт <strong>Burp</strong>, який підставляє ту саму адресу й порт."
  popup:
    kind: window
    title: "FoxyProxy · кнопка на панелі"
    head: ["Вибір", "Що він робить"]
    rows:
      - ["Disable", "Firefox з'єднується напряму, без Burp"]
      - ["Proxy by Patterns", "Через проксі йдуть лише адреси з вашого списку"]
      - ["Burp", "Усе йде через Burp"]
    mark: 3
    caption: "Перемикайте на <strong>Disable</strong>, коли Burp не запущено, інакше сторінки не відкриватимуться."
  cert:
    kind: route
    stages:
      - where: "Коли Burp запущено"
        steps: ["Відкрийте <code>http://burpsuite</code>", "<strong>CA Certificate</strong> завантажує файл"]
      - where: "У налаштуваннях Firefox"
        steps: ["<strong>Privacy & Security > Certificates > View Certificates</strong>", "<strong>Authorities > Import</strong>, потім виберіть файл", "Позначте <strong>This certificate can identify websites</strong>"]
      - where: "Наостанок"
        steps: ["Перезапустіть Firefox"]
    caption: "Burp створює власний сертифікат для кожного HTTPS-сайту, який ви відкриваєте. Firefox приймає їх, щойно довіряє центру сертифікації Burp."
  localhost:
    kind: window
    title: "about:config"
    head: ["Параметр", "Значення"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Типово у Firefox", value: "false", tone: stop }
      - { label: "Для тестів", value: "true", tone: go }
    caption: "Зі значенням <code>false</code> запити до <code>127.0.0.1</code> і <code>localhost</code> оминають будь-який проксі, тож лабораторія на вашому комп'ютері до Burp не доходить."
---

Власний браузер Burp і так надсилає все через Burp. Тестовий профіль Firefox — це другий браузер, який робить те
саме, тож у тестовому сайті можна бути одночасно двома різними користувачами, по одному в кожному браузері. Профіль —
це окремий Firefox зі своїми налаштуваннями, доповненнями й входами, тож усе це не зачіпає Firefox, яким ви
користуєтеся щодня.

> [!NOTE]
> Назви кнопок і меню Firefox тут наведено так, як вони виглядають англійською. Якщо ваш Firefox українською, вони
> перекладені, але стоять на тих самих місцях. Інтерфейси Burp і FoxyProxy — англійською.

> [!TIP]
> Користуйтеся тестовим профілем лише для тестів: жодних особистих акаунтів, збережених паролів і входу в синхронізацію.

## Створіть тестовий профіль

1. На панелі Firefox натисніть значок облікового запису, потім пункт **Profiles**, а тоді **+ New profile**. Firefox
   відкриє новий профіль у другому вікні.
2. Назвіть його "testing" і натисніть **Done editing**.
3. Немає пункту **Profiles**? Mozilla ще поступово його вмикає. Тоді введіть `about:profiles` в адресному рядку,
   натисніть **Create a New Profile**, потім **Next**, назвіть профіль "testing" і натисніть **Finish**. Під новим
   профілем натисніть **Launch profile in new browser**.

Усе, що нижче, робіть у тестовому вікні. Щоб потім відкрити його знову, натисніть значок облікового запису, потім
назву поточного профілю й виберіть "testing".

## Спрямуйте його трафік у Burp

FoxyProxy — безкоштовне доповнення, яке перемикає Firefox між проксі одним кліком, тож тестовий профіль іде через
Burp, коли ви тестуєте, і з'єднується напряму, коли ні.

1. Відкрийте [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) на сайті доповнень
   Firefox, натисніть **Add to Firefox** і підтвердьте.
2. Натисніть кнопку FoxyProxy на панелі й виберіть **Options**. Якщо кнопки не видно, спершу відкрийте кнопку
   розширень (пазл) на панелі.
3. Відкрийте вкладку **Proxies**, натисніть **Add** і заповніть форму:

   <!-- pic: foxyproxy -->
4. Натисніть **Save**.
5. Натисніть кнопку FoxyProxy на панелі й виберіть **Burp**:

   <!-- pic: popup -->

## Довіртеся сертифікату Burp

Без цього кроку кожен HTTPS-сайт показуватиме попередження про безпеку, бо з'єднання встановлює Burp і підписує його
власним сертифікатом.

<!-- pic: cert -->

1. Запустіть Burp, якщо він ще не працює, і залиште FoxyProxy на **Burp**.
2. Відкрийте `http://burpsuite`. З'явиться вітальна сторінка Burp. Натисніть **CA Certificate** у правому верхньому
   куті й збережіть файл.
3. Відкрийте **Settings** у Firefox, перейдіть до **Privacy & Security**, прокрутіть до **Certificates** і натисніть
   **View Certificates**.
4. На вкладці **Authorities** натисніть **Import**, виберіть збережений файл і натисніть **Open**.
5. Позначте **This certificate can identify websites** і натисніть **OK**.
6. Перезапустіть Firefox (тестовий профіль).

> [!WARNING]
> Імпортуйте сертифікат Burp лише в тестовий профіль. Браузер, який йому довіряє, приймає будь-який сертифікат, що
> його створює Burp, тож йому не місце у Firefox, яким ви заходите в банк чи пошту.

## Дозвольте проксі для власного комп'ютера

Навчальні лабораторії зазвичай працюють на вашому ж комп'ютері, за адресою `127.0.0.1`. Firefox ніколи не пропускає
такі запити через проксі, доки цього не дозволить один параметр.

1. Введіть `about:config` в адресному рядку й прийміть попередження.
2. Знайдіть `network.proxy.allow_hijacking_localhost` і натисніть його кнопку перемикання, щоб значення стало `true`:

   <!-- pic: localhost -->

Параметр належить цьому профілю, тож ваш щоденний Firefox зберігає типове значення.

## Перевірте, що все працює

1. Коли Burp запущено, а FoxyProxy стоїть на **Burp**, відкрийте будь-який HTTPS-сайт. Він завантажиться без
   попередження про безпеку.
2. У Burp відкрийте **Proxy > HTTP history**. Запити сайту є в списку.
3. Якщо на вашому комп'ютері працює лабораторія, наприклад
   [лабораторія для атак на вебзастосунки та API](/ua/lab/web-app-hacking/), відкрийте її в тестовому профілі. Її
   запити до `127.0.0.1` теж з'являться в **HTTP history**.

## Якщо щось пішло не так

- **`http://burpsuite` не відкривається або не завантажується жодна сторінка.** Burp не запущено або FoxyProxy не
  стоїть на **Burp**. Якщо з цим усе гаразд, перевірте слухача Burp: у **Settings** у Burp перейдіть до **Tools >
  Proxy**. У **Proxy listeners** біля `127.0.0.1:8080` має бути позначено **Running**.
- **Кожен HTTPS-сайт показує попередження про безпеку.** Сертифікат не імпортовано в цей профіль або не позначено
  **This certificate can identify websites**. Кожна інсталяція Burp створює власний сертифікат, тож після
  перевстановлення Burp видаліть старий і імпортуйте новий.
- **Лабораторія відкривається, але її запитів немає в Burp.** `network.proxy.allow_hijacking_localhost` у цьому
  профілі досі має значення `false`.
- **Щоб згодом видалити сертифікат Burp:** поверніться до **View Certificates > Authorities**, виберіть **PortSwigger
  CA**, натисніть **Delete or Distrust**, потім **OK** і перезапустіть Firefox.
