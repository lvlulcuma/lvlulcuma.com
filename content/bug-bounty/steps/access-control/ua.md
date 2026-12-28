---
title: "Контроль доступу та IDOR"
dek: "Навчіться перевіряти, чи питає застосунок, чиї дані він віддає: на дев'яти лабораторіях, у навчальному магазині й у власному маленькому застосунку."
step: 2
date: 2026-12-28
week: 2
from: 2026-12-14
to: 2026-12-23
hours: 10.45
cwe: [639, 862]
topics: [web-app-testing, access-control-in-code]
lab: web-app-hacking
visuals:
  # PortSwigger's access control topic (sources): the two directions.
  directions:
    kind: cards
    cards:
      - title: "Вертикально"
        text: "Звичайний користувач дістається до того, що дозволено лише адміністраторам."
        tags: ["сторінка адміністратора", "зміна ролі"]
      - title: "Горизонтально"
        text: "Користувач дістається до таких самих речей іншого користувача."
        tags: ["чужа сторінка акаунта", "чужі файли"]
    caption: "Коли застосунок бере щось за ID із запиту й не питає, чиє воно, це небезпечне пряме посилання на об'єкт (insecure direct object reference, IDOR)."
  method:
    kind: cards
    cards:
      - title: "Наосліп"
        text: "Прочитайте опис лабораторії й спробуйте самостійно."
        tags: ["У браузері Burp"]
      - title: "Не виходить"
        text: "Відкрийте розв'язок, але не раніше, ніж мине час."
        tags: ["Щонайбільше 45 хвилин"]
      - title: "Чому"
        text: "Скажіть, на що розраховував розробник і що це виправить."
        tags: ["По одному реченню"]
      - title: "Ще раз"
        text: "Повторіть із пам'яті дві лабораторії, що забрали найбільше часу."
        tags: ["Наступного дня"]
  # OWASP WSTG-ATHZ-04 (sources): map every place where user input picks out an object.
  ids:
    kind: cards
    cards:
      - title: "Адреса"
        tags: ["/orders/1042"]
      - title: "Тіло запиту"
        tags: ["\"orderId\": 1042"]
      - title: "Заголовки й cookie"
        tags: ["X-Account-Id: 57"]
      - title: "Назви файлів"
        tags: ["invoice-1042.pdf"]
    caption: "Приклади вигадані. Усе, що вказує на якусь одну річ, — це ID, хоч би який вигляд воно мало."
  # Juice Shop's data/static/challenges.yml (sources): names, stars and goals.
  shop:
    kind: cards
    layout: rows
    cards:
      - title: "Score Board"
        text: "Знайдіть її першою: тут видно, що вже розв'язано."
        tags: ["1 зірка"]
      - title: "View Basket"
        text: "Перегляньте кошик іншого акаунта."
        tags: ["2 зірки"]
      - title: "Admin Section"
        text: "Відкрийте сторінку адміністрування магазину."
        tags: ["2 зірки"]
      - title: "Five-Star Feedback"
        text: "Приберіть усі відгуки на 5 зірок."
        tags: ["2 зірки"]
  # The author's own app, from his notes.
  routes:
    kind: window
    title: "app.py"
    head: ["Запит", "Що робить"]
    rows:
      - ["GET /", "Показує форму входу"]
      - ["POST /login", "Перевіряє пароль і зберігає ім'я користувача в сесії"]
      - ["GET /notes", "Показує номери ваших власних нотаток"]
      - ["GET /notes/&lt;id&gt;", "Перевіряє, що хтось увійшов, і показує нотатку"]
    mark: 4
    caption: "Вразливість у виділеному рядку: застосунок не питає, чия це нотатка."
  fixed:
    kind: window
    title: "Burp Repeater"
    head: ["Запит Боба", "Відповідь застосунку"]
    rows:
      - ["GET /notes/1", "…"]
    mark: 1
    states:
      - { label: "До виправлення", value: "<code>200</code> і нотатка Аліси", tone: stop }
      - { label: "Після виправлення", value: "<code>404</code> Not Found", tone: go }
    caption: "Той самий запит у тій самій сесії. Змінився лише застосунок."
went:
  stats:
    - { n: "10 год 27 хв", label: "витрачено за два тижні плану" }
    - { n: "9 із 9", label: "лабораторій наосліп, разом за годину" }
    - { n: "3 год", label: "у Juice Shop, найдовша частина" }
    - { n: "1 рядок", label: "змінено, щоб виправити власний застосунок на 59 рядків" }
  hours:
    - { part: "Читання й вертикальні лабораторії", h: 1.95 }
    - { part: "Читання й горизонтальні лабораторії", h: 2.5 }
    - { part: "Juice Shop", h: 3 }
    - { part: "Три звіти", h: 1 }
    - { part: "Власний застосунок", h: 1.25 }
    - { part: "Чек-лист і нотатки", h: 0.75 }
  snags:
    - problem: "Застосунок не запускався: у коді стояло <code>Flask(__idor__)</code>."
      fix: "Там завжди <code>Flask(__name__)</code>. <code>__name__</code> вбудовано в Python, це не місце для назви застосунку."
    - problem: "Команда <code>flask --app run --port 5001</code> відповіла <code>No such option: --port</code>."
      fix: "Бракувало назви файлу: <code>flask --app app run --port 5001</code>."
    - problem: "Порт <code>5001</code> уже був зайнятий. Його використовує і VAmPI з навчальної лабораторії."
      fix: "Застосунок перейшов на <code>5005</code>. Підійде будь-який вільний порт."
reports:
  - title: "Чужі вкладені файли можна було відкрити через підсумок звіту"
    url: "https://hackerone.com/reports/2442008"
    where: "Власна програма HackerOne"
    year: 2024
    paid: "Виплачено, суму приховано"
    line: "Інші форми перевіряли, чий це файл. Підсумок не перевіряв, і одного ендпоінта вистачило, щоб відкрити файли всіх."
  - title: "Вебхук іншої компанії можна було змінити й видалити"
    url: "https://hackerone.com/reports/3979217"
    where: "Basecamp · HackerOne"
    year: 2026
    paid: "Виплачено, суму приховано"
    line: "Вебхук надсилає новини проєкту на адресу, яку вибрала компанія. Прочитати його не вдавалося, а змінити й видалити — так, якщо проєкт відкритий для всіх у тій компанії."
  - title: "Пасажир міг побачити поїздку іншого пасажира"
    url: "https://hackerone.com/reports/2374730"
    where: "Bykea · HackerOne"
    year: 2024
    paid: "Виплачено, суму приховано"
    line: "Довгий ID — це не перевірка доступу. Власного входу та ID чужого бронювання вистачило, щоб побачити чужу поїздку."
# The checkpoint before the finish line (docs/claude/bug-bounty-step.md, section 4b). `answer` counts from 1; `see` is the part
# of What to do it goes back to, or a section; "setup:…" goes back to step 1. Both are the same in every language.
checkpoint:
  - kind: "Що далі?"
    q: "Ви увійшли як перший тестовий акаунт і просите проєкт другого за його ID. Відповідь: <code>403</code>. Що спробувати далі?"
    options:
      - "Нічого: перевірка працює"
      - "Змінити й видалити його, з тим самим ID"
      - "Той самий запит, але в тисячу разів частіше"
    answer: 2
    why: "Це звіт про Basecamp. Прочитати не вдавалося, а змінити й видалити — так. Кожна дія потребує власної перевірки, і бракувати може будь-якої."
    see: reports
  - kind: "За лаштунками меню"
    q: "Сторінки адміністратора немає в меню. Якщо її все ж відкриє звичайний користувач, сторінка сховає кнопки. «Тепер безпечно», — каже розробник. Що ви перевірите?"
    options:
      - "Чи знаходить сторінку пошуковик"
      - "Чи важко вгадати її адресу"
      - "Чи відмовляє сервер, коли запити сторінки надсилає звичайний користувач"
      - "Нічого: без кнопок нема що натискати"
    answer: 3
    why: "Сторінка працює в браузері самого користувача, тож сховане там нікого не зупинить. Виконайте дію як адміністратор, а потім надішліть той самий запит у сесії звичайного користувача. Важить лише відповідь сервера."
    see: checklist
  - kind: "Порожня історія"
    q: "Ваш застосунок відкривається на <code>127.0.0.1:5005</code> в обох браузерах. Історія в Burp показує лише те, що в межах (scope), і від нього там нічого немає. Чому?"
    options:
      - "У межах є лише адреса Juice Shop"
      - "Burp не вміє читати застосунки на Flask"
      - "Спершу застосунку потрібен HTTPS"
    answer: 1
    why: "До меж належать адреси, що починаються з доданої вами, а в Juice Shop інший порт. Додайте й <code>http://127.0.0.1:5005</code>. Безкоштовна редакція забуває обидві, коли закривається."
    see: "setup:3"
  - kind: "Напишіть виправлення"
    q: "Боб просить нотатку 1. Вона існує, але належить Алісі. Що має відповісти ваш застосунок?"
    options:
      - "<code>403</code>, «Ця нотатка належить Алісі»"
      - "<code>200</code> і порожню сторінку"
      - "<code>404</code>, ніби нотатки 1 немає"
    answer: 3
    why: "З однаковою відповіддю <code>404</code> в обох випадках ніхто не дізнається, які нотатки справжні. <code>403</code> теж зупиняє Боба, але каже йому, що нотатка 1 існує, та ще й чия вона."
    see: 5
  - kind: "Доведіть вагу"
    q: "Ви повідомили про IDOR. Програма хоче знизити рівень серйозності, бо такі довгі ID не вгадати. Що допоможе вам найбільше?"
    options:
      - "Довший звіт із більшою кількістю знімків екрана"
      - "Місце, де застосунок показує ID інших людей"
      - "Скрипт, що всю ніч вгадує ID"
    answer: 2
    why: "Якщо застосунок сам видає ID, у дописі чи профілі, вгадувати нічого не треба. Bykea теж сказала таке про свої ID бронювань, але залишила рівень High."
    see: checklist
  - kind: "Перед надсиланням"
    q: "У вашому звіті є запит із Repeater, щоб програма могла повторити перевірку. Що прибрати з нього насамперед?"
    options:
      - "Cookie або токен вашої сесії"
      - "ID, який ви змінили"
      - "Назву ендпоінта"
    answer: 1
    why: "Токен сесії діє як пароль, доки не сплине його строк, тож у звітах йому не місце. Змінений ID та ендпоінт лишаються: без них перевірку ніхто не повторить."
    see: "setup:4"
sources:
  - name: "PortSwigger Web Security Academy: Access control vulnerabilities and privilege escalation"
    url: "https://portswigger.net/web-security/access-control"
  - name: "PortSwigger Web Security Academy: All labs (access control)"
    url: "https://portswigger.net/web-security/all-labs#access-control-vulnerabilities"
  - name: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
  - name: "OWASP Web Security Testing Guide: Insecure Direct Object References (WSTG-ATHZ-04)"
    url: "https://wstg.owasp.org/latest/09-Authorization/04-Insecure_Direct_Object_References/"
  - name: "OWASP Cheat Sheet: Insecure Direct Object Reference Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
  - name: "HackerOne: 3 Signals You Can't Ignore from the 2025 Hacker-Powered Security Report (4 Nov 2025)"
    url: "https://www.hackerone.com/blog/ai-security-trends-2025"
  - name: "OWASP Juice Shop: the challenges, with their stars and goals"
    url: "https://github.com/juice-shop/juice-shop/blob/master/data/static/challenges.yml"
  - name: "Flask documentation: Installation"
    url: "https://flask.palletsprojects.com/en/stable/installation/"
  - name: "Flask documentation: Quickstart (sessions, the --host option)"
    url: "https://flask.palletsprojects.com/quickstart/"
  - name: "Flask documentation: Development Server (choosing a port)"
    url: "https://flask.palletsprojects.com/server"
  - name: "PortSwigger: Setting the initial test scope in Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "HackerOne report 2442008: Attachment disclosure via summary report"
    url: "https://hackerone.com/reports/2442008"
  - name: "HackerOne report 3979217: Cross-account webhook takeover (Basecamp)"
    url: "https://hackerone.com/reports/3979217"
  - name: "HackerOne report 2374730: Broken Access Control (IDOR) in Booking Detail and Bids (Bykea)"
    url: "https://hackerone.com/reports/2374730"
---

## Чому цей крок і чому саме зараз

Контроль доступу вирішує, кому що дозволено в застосунку. Він іде першим, бо часто ламається: порушений контроль доступу
очолює OWASP Top 10:2025. У звіті HackerOne за 2025 рік підтверджених звітів про IDOR на 29% більше, ніж роком раніше.
І ви вже готові: для перевірки потрібні два акаунти, а їх налаштував крок 1.

## Що робити

Прочитайте про саму ідею, потренуйтеся на лабораторіях і в Juice Shop, а тоді напишіть цю вразливість самі й виправте
її. Як вона працює і як їй запобігти, пояснює [сторінка про IDOR](/ua/cwe/639/).

Назви меню, кнопок, лабораторій і завдань наведено так, як їх показує англійський інтерфейс.

### Два напрямки, у яких перевірка підводить

Вхід доводить, хто ви. Контроль доступу вирішує, чого вам можна торкатися, і підвести він може у двох напрямках:

<!-- pic: directions -->

1. Відкрийте [тему про контроль доступу](https://portswigger.net/web-security/access-control) від PortSwigger і читайте
   від початку до кінця розділу "Insecure direct object references".
2. Наступні три розділи поки що пропустіть і прочитайте останній, "How to prevent access control vulnerabilities".

**Готово, коли:** про будь-який запит ви можете сказати, чому в ньому довіряє застосунок і в якому напрямку підвела б
відсутня перевірка.

### Вертикальні лабораторії

Чотири лабораторії для початківців (рівень Apprentice), де звичайний користувач дістається до функцій адміністратора.
Кожну лабораторію цього кроку проходьте однаково:

<!-- pic: method -->

1. [Unprotected admin functionality](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality)
2. [Unprotected admin functionality with unpredictable URL](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality-with-unpredictable-url)
3. [User role controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter)
4. [User role can be modified in user profile](https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile)

> [!TIP]
> Не виходить? Читайте те, що надіслав сервер, а не лише те, що показує сторінка. У Burp, у **Proxy > HTTP history**,
> кожна відповідь є повністю.

**Готово, коли:** усі чотири розв'язано, і про кожну ви можете сказати, на що розраховував розробник.

### Горизонтальні лабораторії

Ще п'ять лабораторій рівня Apprentice, де один користувач дістається до даних іншого, змінюючи ID. ID може бути в різних
місцях:

<!-- pic: ids -->

1. [User ID controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter)
2. [User ID controlled by request parameter, with unpredictable user IDs](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-unpredictable-user-ids)
3. [User ID controlled by request parameter with data leakage in redirect](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-data-leakage-in-redirect)
4. [User ID controlled by request parameter with password disclosure](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-password-disclosure)
5. [Insecure direct object references](https://portswigger.net/web-security/access-control/lab-insecure-direct-object-references)

**Готово, коли:** усі п'ять розв'язано, а дві найдовші ще раз пройдено з пам'яті.

### Ті самі вразливості в Juice Shop

Тепер у цілому застосунку, а не в маленькій лабораторії. Знадобляться [навчальна лабораторія](/ua/lab/web-app-hacking/)
і два акаунти з кроку 1.

1. Запустіть лабораторію командою `docker compose up -d`. Якщо її вимикали, дані зникли, тож зареєструйте обидва акаунти
   ще раз.
2. Увійдіть як «жертва» в профілі Firefox і як «зловмисник» у браузері Burp. Якщо Burp закривали, знову додайте Juice
   Shop до меж (scope).
3. Розв'яжіть ці чотири завдання без підказок Juice Shop:

   <!-- pic: shop -->
4. Хочете ще? Forged Feedback, Forged Review, Manipulate Basket і Product Tampering (3 зірки) побудовано на тих самих
   ідеях. Наступним крокам вони не потрібні.
5. Вимкніть лабораторію командою `docker compose down`.

> [!TIP]
> Позначка "Partially solved" на Score Board — це нормально. Лишилося тільки додаткове завдання з кодом: знайти
> вразливість у ньому.

**Готово, коли:** на Score Board розв'язано всі три завдання на 2 зірки.

### Створіть і виправте вразливість

Напишіть цю вразливість самі, і стане видно, чому вона така поширена: код, у якому забули перевірку, здається готовим.
Застосунок — це крихітний нотатник на Flask, невеликому фреймворку для Python 3.9 або новішого. Підготуйте його в новій
теці:

<!-- for: windows -->

```
py -3 -m venv .venv
.venv\Scripts\activate
pip install flask
```

<!-- for: macos, linux -->

```
python3 -m venv .venv
. .venv/bin/activate
pip install flask
```

<!-- /for -->

1. Напишіть `app.py` на 30–80 рядків із двома вигаданими користувачами, `alice` і `bob`. Нотатка 1 належить Алісі,
   нотатка 2 — Бобові. Застосунок відповідає на чотири запити:

   <!-- pic: routes -->

   Ось виділений рядок у коді, разом із вразливістю:

   ```python
   @app.get("/notes/<int:note_id>")
   def show_note(note_id):
       user = session.get("user")
       if user is None:
           abort(401)
       if note_id not in notes:
           abort(404)
       return notes[note_id]["text"]
   ```

   Вхід можна взяти з розділу [Sessions](https://flask.palletsprojects.com/quickstart/#sessions) у вступі до Flask.
2. Запустіть застосунок і відкрийте `http://127.0.0.1:5005`:

   ```
   flask --app app run --port 5005
   ```
3. Додайте цю адресу до меж у Burp. Увійдіть як `alice` в профілі Firefox і як `bob` у браузері Burp.
4. Зламайте: відкрийте нотатку Боба, надішліть запит у Repeater і попросіть замість неї нотатку 1. Нотатка Аліси
   приходить у сесії Боба.
5. Виправте однією додатковою умовою: власником нотатки має бути користувач із сесії. Ніколи не беріть це ім'я із
   запиту.

   ```python
       if note_id not in notes or notes[note_id]["owner"] != user:
           abort(404)
   ```
6. Зупиніть застосунок клавішами **Ctrl+C**, запустіть знову й надішліть той самий запит:

   <!-- pic: fixed -->
7. Перевірте, що Аліса й далі отримує свою нотатку, і зупиніть застосунок.

> [!WARNING]
> Не додавайте `--host=0.0.0.0`: це відкриє застосунок для всієї вашої мережі. Типово до нього має доступ лише ваш
> комп'ютер.

> [!TIP]
> Після перезапуску приходить `401`? Сесія зникла. Задайте `app.secret_key` стале значення, і вхід переживе перезапуск.

**Готово, коли:** запит Боба отримує нотатку Аліси до виправлення й `404` після нього.

### Нотатки і власний чек-лист
<!-- optional -->

Наступним крокам це не потрібно. Якщо ведете журнал, ось що туди записати:
<!-- guide: set-up-hacking-journal -->

1. Нотатку до кожної лабораторії: на що розраховував розробник, який запит це зламав і виправлення в один рядок.
   Додайте, що відтепер перевіряти в будь-якому застосунку.
2. Нотатку до кожного звіту нижче: функція, припущення, запит, наслідки і де ще може спрацювати ця ідея.
3. Власну версію чек-листа нижче, у нотатці «Access control».
4. У щотижневий журнал: години, що тривало найдовше і що зламалося.

**Готово, коли:** до кожної лабораторії й кожного звіту є нотатка, а чек-лист записано вашими словами.

## Як це пройшло

Лабораторії пройшли швидко. Остання спершу збила з пантелику, бо ID був не там, де його шукали. Juice Shop забрав
набагато більше часу: сама лише Admin Section затримала довше, ніж очікувалося.

У власному застосунку найважче було зрозуміти вхід: як працюють разом форма, перевірка пароля і сесія Flask. Сама
вразливість — це одне незадане питання. Код питав, чи хтось увійшов, але не питав, чия це нотатка.

Застосунок працював на Python 3.9 і Flask 3.1.3, а Burp Suite Community був версії 2026.12.2. Наступного разу варто
одразу взяти порт `5005`.

## Ваш чек-лист

П'ять перевірок для будь-якого застосунку, завжди між двома власними акаунтами:

1. Міняйте місцями ID своїх акаунтів усюди, де вони трапляються: в адресі, тілі запиту, заголовках, cookie й назвах
   файлів.
2. Якщо `GET` не показує річ іншого акаунта, усе одно спробуйте змінити чи видалити її через `PUT`, `PATCH` і `DELETE`.
3. Якщо в адресі API є версія, наприклад `/v2/`, надішліть той самий запит на `/v1/`. У старій версії перевірки може
   бракувати.
4. Шукайте місця, де застосунок видає ID користувачів: дописи, профілі, перенаправлення й відповіді. Якщо там видно ID
   вашого другого акаунта, зловмисник знайде чий завгодно.
5. Виконайте дію адміністратора як адміністратор, а потім надішліть той самий запит у сесії звичайного користувача.
   Схована в браузері сторінка чи кнопка — це не перевірка.

## Звіти, які варто прочитати

Та сама вразливість, що й у лабораторіях, але в справжніх продуктах. Кожен хакер довів її за допомогою двох власних
акаунтів. Перш ніж читати, як саме, вгадайте, якої перевірки бракувало.

## Коли готово

Той самий запит з ID іншого акаунта отримує чужу нотатку до вашого виправлення і `404` після нього.
