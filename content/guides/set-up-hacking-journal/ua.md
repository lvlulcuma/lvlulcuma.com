---
# Guide → lvlulcuma.com/ua/guides/set-up-hacking-journal/
title: "Налаштувати хакерський журнал"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 6   # position within its category
time: 20   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Шість тек і три шаблони для кожної лабораторії, кожного звіту й кожного тижня практики — у звичайних Markdown-файлах, які відкриває будь-який редактор, а Obsidian, якщо ви ним користуєтеся, заповнює шаблони сам."
visuals:
  folders:
    kind: cards
    layout: rows
    cards:
      - title: "Labs"
        text: "Одна нотатка на кожну розв'язану лабораторію."
        tags: ["Що припустив розробник", "Запит, який це зламав", "Виправлення одним рядком"]
      - title: "Reports"
        text: "Одна нотатка на кожен прочитаний розкритий звіт, а ще журнал звітів."
        tags: ["П'ять запитань", "Рядок у журналі"]
      - title: "Classes"
        text: "Одна нотатка на клас вразливостей, як-от контроль доступу."
        tags: ["Її чек-лист із 5 пунктів"]
      - title: "Targets"
        text: "Одна нотатка на програму, коли дійде до реальних."
        tags: ["Згодом"]
      - title: "Weekly log"
        text: "Одна нотатка на тиждень."
        tags: ["Години за блоками", "Розв'язані лабораторії", "Прочитані звіти", "Перевірені ідеї"]
      - title: "Templates"
        text: "Три шаблони нижче. Скопіюйте один, щоб почати нотатку."
        tags: ["lab note", "report note", "weekly log"]
    caption: "Шоста тека, Templates, містить заготовку для кожного виду нотаток."
  week:
    kind: route
    stages:
      - where: "Learn"
        steps: ["Нотатка до кожної лабораторії, з полями вгорі"]
      - where: "Redo"
        steps: ["Три рядки в кожній нотатці до лабораторії"]
      - where: "Read"
        steps: ["Нотатка до кожного звіту", "Рядок для кожного в журналі звітів"]
      - where: "Build"
        steps: ["Чек-лист у нотатці класу"]
      - where: "Кінець тижня"
        steps: ["Щотижневий журнал"]
    caption: "Тиждень практики і нотатка, яку залишає кожна його частина."
  obsidian:
    kind: window
    title: "Obsidian · Settings > Core plugins > Templates"
    head: ["Параметр", "Значення"]
    rows:
      - ["Template folder location", "Templates"]
      - ["Date format", "YYYY-MM-DD"]
    mark: 1
    caption: "Коли теку вказано, <code>{{date}}</code> у шаблоні під час вставлення стає сьогоднішньою датою, наприклад <code>2027-01-05</code>."
---

Журнал перетворює практику на вміння, яке залишається з вами. Кожна лабораторія, кожен прочитаний звіт і кожна
перевірена ідея отримують коротку нотатку, а за кілька тижнів ці нотатки показують закономірності, які інакше
забулися б: припущення, яких розробники раз у раз припускаються, і перевірки, що раз у раз знаходять вразливості.
Звичайних Markdown-файлів достатньо, і їх відкриває будь-який текстовий редактор. Програма для нотаток, як-от
Obsidian, читає ті самі файли й може заповнювати шаблони за вас.

## Створіть теки

1. Створіть теку для журналу там, де зберігаєте свою роботу, наприклад `journal`.
2. Усередині неї створіть ці шість тек:

   <!-- pic: folders -->

## Напишіть шаблони

Кожен шаблон — це Markdown-файл у теці **Templates**. Частина між рядками `---` містить відомості про нотатку (в
Obsidian це її властивості), а решту ви заповнюєте самі. `{{date}}` — для Obsidian, який підставляє сьогоднішню
дату; в іншому редакторі просто впишіть дату замість нього. Шаблони наведено англійською; заголовки можна перекласти
своєю мовою.

1. **lab note** — для кожної розв'язаної лабораторії. `solved` — це `blind` (самостійно) або `with the solution`
   (з розв'язком):

   ```markdown
   ---
   date: {{date}}
   lab:
   level:
   class:
   solved:
   minutes:
   ---

   ## What the developer assumed

   ## The request that broke it

   ## The one-line fix
   ```
2. **report note** — для кожного прочитаного розкритого звіту. Коротку відповідь на запитання 1 запишіть у
   `feature`, на запитання 5 — в `idea`. `severity` — це оцінка самої програми:

   ```markdown
   ---
   date: {{date}}
   program:
   platform:
   class:
   feature:
   idea:
   severity:
   paid:
   link:
   ---

   1. What feature was it in?
   2. What did the developer assume?
   3. What was the exact request that broke the assumption?
   4. What could an attacker do with it (the impact), and does that fit its severity?
   5. Where else could the same idea work? Write it as a test idea.
   ```
3. **weekly log** — один на тиждень. Змініть блоки під свій тиждень:

   ```markdown
   ---
   week:
   dates:
   hours:
   labs_blind:
   labs_with_solution:
   reports_read:
   ideas_tried:
   ---

   ## Hours per block

   | Block | Planned | Actual |
   | --- | --- | --- |
   | Learn | 2 | |
   | Redo | 0.75 | |
   | Read | 0.75 | |
   | Build | 2.5 | |
   | Notes | 0.75 | |

   ## Ideas tried

   | Idea | Where | What happened |
   | --- | --- | --- |

   ## Notes

   - What went wrong or took longer than planned:
   - Next week's labs:
   ```

## Почніть два списки

1. У теці **Reports** створіть нотатку `reports log` з такою таблицею. Кожна нотатка до звіту отримує в ній рядок:

   ```markdown
   | Date | Program | Class | Feature | One-line idea | Severity |
   | --- | --- | --- | --- | --- | --- |
   ```
2. У теці **Classes** створіть нотатку для класу, який вивчаєте першим, як-от `access control`, лише із
   заголовком. Чек-лист у ній ви пишете, коли пройдете його лабораторії:

   ```markdown
   ## 5-item checklist
   ```

## Шаблони в Obsidian

Пропустіть цю частину, якщо користуєтеся іншим редактором: тоді копіюйте файл шаблону в потрібну теку й
перейменовуйте копію.

1. Відкрийте журнал як сховище (vault). Під час першого запуску Obsidian натисніть **Open** біля **Open folder as
   vault** і виберіть теку журналу. Якщо в Obsidian уже відкрите якесь сховище, виберіть профіль сховища внизу лівої
   бічної панелі, потім **Manage Vaults...** і зробіть те саме.
2. Відкрийте **Settings** (значок шестірні внизу ліворуч), перейдіть до **Core plugins** і ввімкніть **Templates**.
3. У **Core plugins > Templates** вкажіть `Templates` у полі **Template folder location**:

   <!-- pic: obsidian -->
4. Щоб почати нотатку, створіть її в потрібній теці, відкрийте палітру команд і виконайте **Templates: Insert
   template**, а тоді виберіть шаблон.

## Тиждень у журналі

<!-- pic: week -->

Пишіть нотатки коротко: три правильні рядки кращі за сторінку, яку ви ніколи не перечитаєте.

> [!WARNING]
> Журнал про реальні програми містить те, що має залишатися приватним: ще не розкриті вразливості, будь-що про
> приватну програму, дані реальних користувачів, чинні токени й паролі. Не додавайте такі нотатки до того, чим
> ділитеся чи що публікуєте, а що тестувати взагалі, визначають [правила лабораторії](/ua/lab/rules/).

## Якщо щось пішло не так

- **`{{date}}` так і лишається.** Нотатку набрано або вставлено вручну, а не створено через **Templates: Insert
  template**, або вимкнено core plugin **Templates**.
- **Templates: Insert template не показує жодного шаблону.** **Template folder location** не збігається з назвою
  теки. Перевірте написання, зокрема великі літери.
