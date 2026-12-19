---
# Guide → lvlulcuma.com/ua/guides/install-burp-suite/
title: "Встановити Burp Suite Community Edition"
date: 2026-12-18
category: install   # install | quick | configure | use | harden | fix
order: 14   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Безкоштовна редакція Burp Suite на Windows, macOS чи Linux: правильний інсталятор, перевірене завантаження, перший запуск і власний браузер Burp, готовий до тестів."
visuals:
  which:
    kind: cards
    layout: rows
    cards:
      - title: "Windows"
        text: "Відкрийте <strong>Settings > System > About</strong> і подивіться на <strong>System type</strong>."
        tags: ["Windows (x64)", "Windows (ARM)"]
      - title: "macOS"
        text: "Відкрийте меню Apple > <strong>About This Mac</strong> і подивіться на рядок <strong>Chip</strong> або <strong>Processor</strong>."
        tags: ["macOS (Apple silicon)", "macOS (Intel)"]
      - title: "Linux"
        text: "Виконайте <code>uname -m</code>: <code>x86_64</code> — це x64, <code>aarch64</code> або <code>arm64</code> — ARM."
        tags: ["Linux (x64)", "Linux (ARM)"]
    caption: "На сторінці релізу є ще JAR-файл. Пропустіть його: він для власних інсталяцій Java, а на Apple silicon і комп'ютерах з ARM власний браузер Burp із ним не працює."
  project:
    kind: window
    title: "Burp Suite · startup"
    head: ["Проєкт", "У Community Edition"]
    rows:
      - ["Temporary project in memory", "Так"]
      - ["New project on disk", "Лише Professional"]
      - ["Open existing project", "Лише Professional"]
    mark: 1
    caption: "Тимчасовий проєкт живе в пам'яті: усе, що в ньому є, зникає, коли ви закриваєте Burp."
  check:
    kind: route
    stages:
      - where: "У Burp"
        steps: ["<strong>Proxy > Intercept</strong>", "<strong>Open browser</strong>"]
      - where: "У браузері Burp"
        steps: ["Відкрийте <code>https://portswigger.net</code>"]
      - where: "Знову в Burp"
        steps: ["<strong>Proxy > HTTP history</strong> показує запит"]
    caption: "Браузер Burp уже налаштований для роботи з Burp, разом з HTTPS, тож йому не потрібні ні налаштування проксі, ні сертифікат."
  intercept:
    kind: window
    title: "Proxy > Intercept"
    head: ["Параметр", "Що відбувається"]
    rows:
      - ["Intercept", "…"]
    mark: 1
    states:
      - { label: "Intercept off", value: "Запити проходять одразу, а Burp їх записує", tone: go }
      - { label: "Intercept on", value: "Кожен запит чекає, доки ви не натиснете <strong>Forward</strong>", tone: stop }
    caption: "Якщо сторінки ніяк не довантажуються, найчастіше увімкнено Intercept. Натисніть кнопку, щоб його вимкнути."
---

Burp Suite стоїть між браузером і сайтом і показує кожен запит і кожну відповідь між ними. Його безкоштовна Community
Edition має все потрібне, щоб навчитися тестувати вебзастосунки: проксі, Repeater для повторного надсилання запитів і
власний браузер, який не треба налаштовувати. Починаючи з версії 2026.4, один інсталятор ставить обидві редакції, а
Community Edition ви вибираєте під час встановлення. Цю інструкцію написано для версії 2026.12.4.

> [!NOTE]
> Назви кнопок і меню Windows та macOS тут наведено так, як вони виглядають англійською. Якщо ваша система
> українською, вони перекладені, але стоять на тих самих місцях. Інтерфейс Burp — лише англійською.

## Виберіть потрібне завантаження

1. Відкрийте на сайті PortSwigger [останній реліз Community Edition](https://portswigger.net/burp/releases/community/latest).
2. З'ясуйте, яке завантаження потрібне вашому комп'ютеру:

   <!-- pic: which -->
3. Натисніть **Download** біля свого варіанта.
4. Перевірте файл: у розділі **Checksums** сторінка показує хеш SHA-256 для кожного завантаження, у тому самому
   порядку, що й самі завантаження. Обчисліть хеш свого файлу й порівняйте їх. Якщо вони не збігаються, видаліть файл
   і завантажте його знову.
   <!-- guide: check-hash -->

## Встановіть

<!-- for: windows -->
1. Відкрийте завантажений файл `.exe`. Коли Windows спитає, чи дозволити застосунку вносити зміни, виберіть **Yes**.
2. Коли інсталятор спитає, яку редакцію встановити, виберіть **Community Edition**.
3. Пройдіть решту екранів із запропонованими налаштуваннями й завершіть встановлення.
<!-- for: macos -->
1. Відкрийте завантажений файл `.dmg` і запустіть інсталятор усередині.
2. Коли інсталятор спитає, яку редакцію встановити, виберіть **Community Edition**.
3. Пройдіть решту екранів із запропонованими налаштуваннями й завершіть встановлення.
<!-- for: linux -->
1. Відкрийте термінал у теці Downloads і зробіть інсталятор виконуваним. Замініть `FILE.sh` на назву файлу:
   введіть перші літери й натисніть <kbd>Tab</kbd>, щоб доповнити решту.

   ```sh
   chmod +x FILE.sh
   ```
2. Запустіть його від свого звичайного користувача, без `sudo`. Тоді Burp встановиться у вашу домашню теку й
   працюватиме від вашого імені, а це потрібно браузеру Burp: його пісочниця (sandbox) не запускається, коли Burp
   працює від root.

   ```sh
   ./FILE.sh
   ```
3. Коли інсталятор спитає, яку редакцію встановити, виберіть **Community Edition**, потім пройдіть решту екранів із
   запропонованими налаштуваннями й завершіть встановлення.
<!-- /for -->

## Перший запуск Burp

1. Відкрийте **Burp Suite Community Edition** так, як відкриваєте будь-який застосунок у своїй системі.
2. Майстер запуску просить вибрати проєкт. Виберіть **Temporary project in memory** і натисніть **Next**:

   <!-- pic: project -->
3. Залиште конфігурацію за замовчуванням і натисніть **Start Burp**.

> [!NOTE]
> Community Edition щоразу починає новий тимчасовий проєкт. Усе, що хочете зберегти, наприклад цікавий запит,
> перенесіть у власні нотатки, перш ніж закрити Burp.

## Перевірте, що все працює

<!-- pic: check -->

1. У Burp перейдіть до **Proxy > Intercept** і натисніть **Open browser**. Відкриється власний браузер Burp.
2. У цьому браузері відкрийте `https://portswigger.net`. Сторінка завантажиться без попередження про сертифікат.
3. Поверніться в Burp і відкрийте **Proxy > HTTP history**. Запит до `portswigger.net` є в списку. Натисніть на нього,
   щоб побачити запит і відповідь.

Burp працює. Що з ним робити далі, пояснюють
[вступні посібники PortSwigger](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic):
чотири основні дії — перехопити, змінити, надіслати повторно й задати межі (scope). Щоб тестувати ще й у другому
браузері, з двома акаунтами одночасно, налаштуйте тестовий профіль Firefox.
<!-- guide: set-up-firefox-burp -->

## Якщо щось пішло не так

- **Сторінки в браузері Burp ніяк не довантажуються.** Увімкнено **Intercept**, і Burp тримає кожен запит, доки ви не
  натиснете **Forward**. У новій інсталяції він вимкнений, але його легко ввімкнути випадково.

  <!-- pic: intercept -->
- **Браузер Burp не відкривається на Mac з Apple silicon або на комп'ютері з ARM.** Burp запущено з JAR-файлу, а
  з ним браузер Burp на цих чипах не працює. Завантажте інсталятор для своєї системи й встановіть Burp ним.
- **Браузер Burp не відкривається на Linux.** У Burp відкрийте **Help > Health check for Burp's browser** і прочитайте,
  що показує перевірка. Якщо Burp працює від root, пісочниця браузера не запускається: встановіть і запускайте Burp
  від свого звичайного користувача. Не вимикайте пісочницю, щоб обійти проблему: PortSwigger попереджає, що це
  наражає ваш комп'ютер на більший ризик. На Ubuntu 24.04 і новіших причиною часто є обмеження Ubuntu на простори
  імен користувачів (user namespaces), якими користується пісочниця. Команда підтримки PortSwigger дала як
  виправлення профіль AppArmor у
  [цій темі підтримки](https://forum.portswigger.net/thread/burp-s-browser-renderer-is-not-working-how-do-i-fix-this-a1194e46).
