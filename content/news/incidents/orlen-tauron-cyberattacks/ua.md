---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/orlen-tauron-cyberattacks/
title: "Orlen і Tauron: дві кібератаки на польську енергетику за один день"
dek: "17 грудня 2026 року атака зупинила нафтобази Orlen і порушила оплату карткою, а Tauron повідомила, що дані її клієнтів могли викрасти."
type: ransomware
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-17        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Orlen — найбільша паливна компанія Польщі: її системи транзакцій, логістики й торгівлі в Польщі, Чехії, Литві та Словаччині. Tauron — велика польська енергетична компанія: ІТ-системи двох її збутових компаній, Tauron Sprzedaż і Tauron Sprzedaż GZE. Уряд каже, що ці дві атаки не пов'язані."
sector: "Енергетика: пальне та електроенергія"
entry: "Поки невідомо. Міністр цифровізації Польщі сказав, що є перші відомості про те, як нападники потрапили в Orlen, але їх ще треба перевірити."
impact: "Orlen: на частині заправок не працювала оплата карткою, зупинилися нафтобази, а деякі заправки в Литві та Словаччині зачинилися. Нафтопереробні заводи працювали, а нафтобази відновили роботу наступного дня. Tauron: частину ІТ-функцій обмежили, а персональні дані багатьох клієнтів могли викрасти. У Tauron близько 6 млн клієнтів."
timeline:
  - date: 2026-12-14
    text: "Контекст: МЗС Польщі звинувачує підрозділ російської ФСБ в атаках на польські енергетичні об'єкти в грудні 2025 року. Заява з'являється за три дні до нових атак."
  - date: 2026-12-17
    text: "Orlen повідомляє про серйозну кібератаку, «ймовірно, зі сходу». На частині заправок не працюють картки, нафтобази зупиняються, а компанія призупиняє торгівлю газом на польській енергетичній біржі."
  - date: 2026-12-17
    text: "За кілька годин Tauron повідомляє, що хтось міг отримати доступ до даних у системах двох її збутових компаній. Вона обмежує частину ІТ-функцій і радить клієнтам заблокувати номер PESEL."
  - date: 2026-12-17
    text: "Прем'єр-міністр Дональд Туск проводить термінову нараду. О 21:37 за місцевим часом Orlen повідомляє, що нафтобази знову починають відпускати пальне."
  - date: 2026-12-18
    text: "Міністр цифровізації Кшиштоф Гавковський підтверджує: проти Orlen використали програму-вимагач. В обох компаніях працюють фахівці Агенції внутрішньої безпеки (ABW) та бюро боротьби з кіберзлочинністю (CBZC)."
  - date: 2026-12-18
    text: "Увечері Orlen повідомляє, що всі нафтобази працюють, а на заправках знову приймають картки. Окремі нафтобази працюють довше, щоб надолужити замовлення."
  - date: 2026-12-19
    text: "Заступник міністра цифровізації Даріуш Стандерський каже, що в атак були різні цілі. Дані Tauron зашифрували й вимагали викуп, а атака на Orlen мала знищити якомога більше."
  - date: 2026-12-21
    text: "Міністр державних активів і міністр-координатор спецслужб мають зустрітися з керівниками державних компаній. Тема — загрози для їхніх ІТ-систем."
attack:
  - tactic: "Вплив"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "Посадовці підтвердили програму-вимагач в Orlen і сказали, що дані Tauron зашифрували, вимагаючи викуп."
detect:
  - "Ні компанії, ні влада ще не опублікували технічних ознак цих атак. Щойно це зробить CERT Polska або самі компанії, пошукайте ці ознаки у своїх журналах."
  - "А поки стежте за звичними ознаками перед запуском програми-вимагача. Хтось вимикає захист чи резервне копіювання, з'являються нові облікові записи адміністраторів, з мережі йде багато даних."
  - "Налаштуйте сповіщення, коли за короткий час змінюється чи перейменовується багато файлів. Найважливіше це на файлових серверах і хостах віртуальних машин."
check:
  - "Клієнтам Tauron: заблокуйте номер PESEL у застосунку mObywatel, у банку, в органі місцевої влади (urząd gminy) або на пошті. Про спроби крадіжки особи Tauron просить повідомляти поліцію."
  - "Не давайте паролів, кодів авторизації чи банківських даних тим, хто звертається «від Tauron» або «від Orlen». Новини перевіряйте лише в офіційних каналах компаній."
  - "Якщо пароль від кабінету енергетичної компанії ви використовували деінде, змініть його всюди й увімкніть двофакторну автентифікацію."
  - "Компаніям: вирішіть заздалегідь, які системи ви від'єднаєте першими. За словами урядового джерела Money.pl, Orlen сама вимкнула сервери й пошту, щоб зупинити поширення атаки."
  - "Потренуйтеся продавати, приймати оплату й доставляти без основних ІТ-систем: з готівкою, паперовими замовленнями та списками телефонів."
  - "Зберігайте резервні копії офлайн і перевіряйте повне відновлення. Тримайте системи, що керують заводами й трубопроводами, окремо від офісної мережі."
unknown:
  - "Як нападники потрапили всередину і скільки часу там пробули."
  - "Хто це зробив. Orlen і міністр енергетики вказують на росію. Стандерський каже, що спосіб атаки може вказувати на російські спецслужби. Гавковський вважає, що називати когось зарано."
  - "Чи мала атака на Orlen знищити дані. Стандерський каже, що так. Урядове джерело сказало Money.pl, що атака не була руйнівною."
  - "Скількох клієнтів Tauron це торкнулося і до яких саме даних дісталися."
  - "Скільки грошей вимагали від Tauron. Компанія не підтвердила, що вимога була. Orlen не каже, чи отримала таку."
  - "Чи викрали в Orlen дані клієнтів. Компанія витоку не підтвердила."
jobs: [incident-responder, incident-response-manager, soc-analyst, ot-security-analyst, security-manager, risk-manager]
topics: [ransomware-response, business-continuity, backup-resilience, data-breach-response, crisis-communications, actor-attribution]
sources:
  - name: "Notes from Poland: Polish state energy firms Orlen and Tauron hit by cyberattacks"
    url: "https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/"
  - name: "Money.pl: Nie tylko Orlen. Tauron potwierdza cyberatak. Mówi, co powinni zrobić klienci"
    url: "https://www.money.pl/biznes/nie-tylko-orlen-tauron-potwierdza-cyberatak-jest-zalecenie-dla-klientow-7362654271232224a.html"
  - name: "Rzeczpospolita: Orlen wraca do normalnej pracy po cyberataku. Wszystkie bazy paliwowe działają"
    url: "https://energia.rp.pl/paliwa/art45660161-orlen-wraca-do-normalnej-pracy-po-cyberataku-wszystkie-bazy-paliwowe-dzialaja"
  - name: "Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na rosję"
    url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
  - name: "CyberDefence24: Orlen padł ofiarą ataku ransomware. Gawkowski potwierdza"
    url: "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/orlen-padl-ofiara-ataku-ransomware-gawkowski-potwierdza"
  - name: "CyberDefence24: Służby są w Orlenie i Tauronie. Wiceminister cyfryzacji: nie siejmy paniki"
    url: "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/sluzby-sa-w-orlenie-i-tauronie-wiceminister-cyfryzacji-nie-siejmy-paniki"
  - name: "Money.pl: Hakerzy mieli żądać okupu. Znamy kulisy ataków na Orlen i Tauron"
    url: "https://www.money.pl/gospodarka/hakerzy-mieli-zadac-okupu-znamy-kulisy-atakow-na-orlen-i-tauron-7362947312835040a.html"
  - name: "Satkurier: Cyberataki w Polsce. Co jest faktem, a co tylko medialną plotką?"
    url: "https://satkurier.pl/news/254735/cyberataki-w-polsce-co-jest-faktem-a-co-tylko-medialna-plotka.html"
  - name: "Business Insider Polska: Cyberatak na Orlen. Jest nowy komunikat"
    url: "https://businessinsider.com.pl/gielda/orlen-i-tauron-mierza-sie-z-cyberatakiem-nowe-informacje/k7cg6xq"
  - name: "Rzeczpospolita: Hakerzy, którzy zaatakowali polskie koncerny energetyczne, żądają okupu"
    url: "https://www.rp.pl/bezpieczenstwo/art45658451-hakerzy-ktorzy-zaatakowali-polskie-koncerny-energetyczne-zadaja-okupu"
  - name: "Dark Reading: Hackers Hit 2 Polish Energy Companies, Cause Disruption"
    url: "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption"
---

Orlen має нафтопереробні заводи в Польщі, Чехії та Литві й заправки в усьому регіоні. У четвер, 17 грудня 2026 року, компанія повідомила про серйозну кібератаку на свої системи. Першими це відчули водії: на частині заправок перестали працювати картки. Усередині все було гірше. Нафтобази, де заправляються бензовози, перестали відпускати пальне. У Чехії застрягли гуртові замовлення. Деякі заправки в Литві та Словаччині зачинилися, а літаки у варшавському аеропорту імені Шопена довше чекали на пальне.

Самі нафтопереробні заводи не зупинялися. Відмовили офісні системи навколо них: продажі, логістика, торгівля. Цього досить для клопоту на заправках: без них важко відправити бензовоз чи прийняти оплату карткою. Того ж вечора нафтобази почали оживати. Увечері в п'ятницю Orlen повідомила, що працюють усі, а на заправках знову приймають картки.

За кілька годин після Orlen про власний інцидент повідомила енергетична компанія Tauron. Хтось міг дістатися до персональних даних великої кількості її клієнтів. За словами Tauron, її щоденній роботі нічого не загрожує. Компанія повідомила Управління захисту персональних даних. Клієнтам вона порадила заблокувати PESEL — особистий номер, — щоб ніхто не взяв кредит на їхнє ім'я.

Той самий день, та сама галузь — здавалося, що це одна кампанія. Уряд каже, що ні. Заступник міністра цифровізації Даріуш Стандерський описав дві різні атаки. У Tauron зашифрували дані й просили гроші. В Orlen, за його словами, атака була складною, точно націленою і мала руйнувати. Спосіб може вказувати на російські спецслужби, але хто це зробив, мають установити самі служби, каже він. Міністр цифровізації Кшиштоф Гавковський підтвердив програму-вимагач в Orlen і закликав нікого не звинувачувати, доки факти не перевірено.
