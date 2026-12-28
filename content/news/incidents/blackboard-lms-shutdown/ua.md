---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/blackboard-lms-shutdown/
title: "Blackboard: один злам — і навчальну платформу вимкнули в усьому світі"
dek: "26 грудня 2026 року Blackboard вимкнула свою навчальну платформу в усіх регіонах, після того як несанкціонований доступ зачепив частину її клієнтів."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-26        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Blackboard і школи та університети, що користуються її навчальною платформою Blackboard LMS. Компанія каже, що напряму постраждала лише окрема невелика група клієнтів, і не називає їх."
sector: "Освіта"
entry: "Поки невідомо. Blackboard говорить про несанкціонований доступ і про вразливості, які виправляє, але не каже, що це за вразливості."
impact: "Blackboard LMS не працювала в усіх регіонах понад півтори доби, перш ніж почалося відновлення. Студенти втратили доступ до сторінок курсів і матеріалів, а в Європі — просто перед січневими іспитами. Чи забрали якісь дані, Blackboard не каже."
timeline:
  - date: 2026-12-26
    text: "О 04:47 за східним часом США Blackboard повідомляє, що розслідує інцидент безпеки. Про всяк випадок вона вимикає Blackboard LMS."
  - date: 2026-12-26
    text: "О 16:48 сторінку стану виправляють, щоб вона показувала всі уражені регіони. Це Америка, Європа й Близький Схід, Азійсько-Тихоокеанський регіон, Африка, Саудівська Аравія, урядова хмара США та мобільні сервіси."
  - date: 2026-12-27
    text: "О 12:36 Blackboard каже, що досі встановлює, яких клієнтів зачепило. За її оцінкою, це «окрема невелика група» клієнтів."
  - date: 2026-12-27
    text: "Бельгійський KU Leuven відкриває для студентів тимчасовий архів матеріалів курсів і записів лекцій."
  - date: 2026-12-27
    text: "О 13:06 Blackboard уперше згадує «несанкціонований доступ». За її словами, вимкнена платформа допомогла обмежити шкоду й виправити вразливості."
  - date: 2026-12-27
    text: "О 19:00 починається відновлення для більшості клієнтів, спершу тестових систем. Blackboard очікує, що всі сервіси повернуться протягом 24–36 годин."
detect:
  - "Остерігайтеся фальшивих листів і СМС «Blackboard знову працює». KU Leuven попереджає, що ні він, ні Blackboard не проситимуть пароль чи дані через посилання."
  - "Закладам: збережіть записи своєї системи входу про входи в Blackboard до 26 грудня. Вони знадобляться, якщо Blackboard повідомить, що ваші дані зачепило."
check:
  - "Перш ніж вмикати знову, прочитайте нотатки Blackboard. Деяким клієнтам треба змінити налаштування, щоб доступ повернули."
  - "Якщо ви входите в Blackboard через SAML, перевірте налаштування, про які вона просить. Оновлення щодо підписаних тверджень SAML, заплановане на 31 грудня, входить у випуск для відновлення."
  - "Плануйте на день, коли платформи не буде. KU Leuven та Антверпенський університет зробили тимчасові копії матеріалів курсів."
  - "Закладам у ЄС: якщо Blackboard повідомить, що ваші дані зачепило, може діяти 72-годинний строк GDPR для повідомлення регулятора."
unknown:
  - "Як нападник потрапив усередину і які вразливості виправляє Blackboard."
  - "Які заклади постраждали напряму і скільки їх."
  - "Чи скопіювали дані і чиї."
  - "Хто за цим стоїть. Жодну групу ніхто не назвав."
jobs: [incident-responder, iam-engineer, security-administrator, third-party-risk-analyst, soc-analyst, data-protection-officer]
topics: [third-party-incidents, sso-federation, saas-security, business-continuity, data-breach-response, crisis-communications]
sources:
  - name: "Blackboard: Blackboard LMS Service Interruption - Global"
    url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
  - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
    url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
  - name: "N Globe News: Blackboard outage enters day two: company cites 'unauthorized access' for the first time, says fixes nearly done and most schools back within 24–36 hours of restoration"
    url: "https://nglobenews.com/en/article/blackboard-lms-unauthorized-access-restoration-24-36-hours-2026-12-27"
  - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
    url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
---

Blackboard — програма для навчання онлайн. Школи й університети викладають у ній сторінки курсів, матеріали, домашні завдання й тести. Студенти входять туди, часто через обліковий запис свого закладу. Blackboard каже, що обслуговує понад 980 закладів у понад 70 країнах.

Рано-вранці 26 грудня Blackboard повідомила, що розслідує інцидент безпеки. Вона вимкнула не лише уражену частину. Про всяк випадок вона вимкнула всю платформу в усіх регіонах. У Бельгії студенти KU Leuven та Антверпенського університету втратили матеріали курсів за кілька днів до січневих іспитів.

Через день Blackboard уперше заговорила про «несанкціонований доступ». За її словами, напряму постраждала лише невелика кількість клієнтів. Перед увімкненням вона виправляла вразливості, але не сказала, які саме. Випуск для відновлення також приносить раніше оновлення щодо підписаних тверджень SAML. Це повідомлення, якими система входу закладу ручається за користувача.

Відновлення почалося ввечері 27 грудня, а деяким закладам спершу треба змінити налаштування. Blackboard обіцяє зв'язатися з клієнтами, чиї дані зачепило. Поки вона не скаже більше, головні питання лишаються відкритими: як нападник зайшов, хто це був і що він забрав.
