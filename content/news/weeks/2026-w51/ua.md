---
# A weekly digest → lvlulcuma.com/ua/news/2026-w51/ (the folder name is the year and ISO week number)
title: "На заправці лише готівка, а хакери читають список того, що не залатано"
dek: "Кібератаки в один день вдарили по польському паливному гіганту Orlen та енергетичній компанії Tauron. Міністерство юстиції США підтвердило, що одну з його систем зламали. Британія й Польща звинуватили той самий підрозділ російської спецслужби в атаках на свою енергетику. А ще — вада Cisco на 10 з 10, удар поліції по вимагачах Akira і підмінені оновлення програми для двигунів."
date: 2026-12-21   # when this digest was published
action: "Якщо ваш фаєрвол Cisco ASA чи FTD приймає віддалені VPN-підключення, оновіть його зараз: вадою вже користуються, а обхідного шляху немає."
stories:
  - title: "Кібератаки в один день вдарили по польських Orlen і Tauron, і на частині заправок не працювали картки"
    type: ransomware
    text:
      - "Orlen — найбільша паливна компанія Польщі, з нафтопереробними заводами й заправками в кількох країнах. 17 грудня вона повідомила про серйозну кібератаку. На частині заправок не працювала оплата карткою, а нафтобази перестали відпускати пальне. Деякі заправки в Литві та Словаччині на якийсь час зачинилися. Літаки у варшавському аеропорту імені Шопена довше чекали на заправлення. Нафтопереробні заводи працювали без зупинки. Увечері 18 грудня Orlen повідомила, що всі нафтобази знову працюють, а на заправках можна платити карткою."
      - "Через кілька годин після Orlen енергетична компанія Tauron повідомила, що хтось міг дістатися до персональних даних багатьох її клієнтів. Міністр цифровізації Польщі Кшиштоф Гавковський підтвердив, що в Orlen діяла програма-вимагач. Його заступник Даріуш Стандерський сказав, що дані Tauron зашифрували, а нападники вимагали викуп. Сама Tauron цього не коментує. За словами Стандерського, ці дві атаки не пов'язані. Атака на Orlen мала завдати якомога більше шкоди й може вказувати на російські спецслужби, каже він. Офіційно поки нікого не звинуватили."
    notes:
      - label: "У цифрах"
        text: "У якийсь момент у Литві працювали лише 7 із 30 заправок Orlen. На початок другої половини дня — уже 25."
      - label: "Номер PESEL"
        text: "Особистий номер жителя Польщі, щось на зразок українського ідентифікаційного коду. Його можна безкоштовно заблокувати в застосунку mObywatel, щоб банк не видав кредит на ваше ім'я. Саме це Tauron радить своїм клієнтам."
    why: "Одна атака на офісні та платіжні системи за кілька годин відчулася на заправках у кількох країнах, хоча заводи не зупинялися. А Tauron постачає струм приблизно 6 млн клієнтів, тож витік може місяцями живити шахраїв."
    do: "Клієнтам Tauron: заблокуйте свій номер PESEL. Не вірте дзвінкам, СМС і листам про атаку, у яких просять коди, паролі чи гроші. Компаніям: перевірте, як ви продаватимете й возитимете товар, якщо ІТ-системи вимкнено."
    incident: orlen-tauron-cyberattacks
    sources:
      - name: "Notes from Poland: Polish state energy firms Orlen and Tauron hit by cyberattacks"
        url: "https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/"
      - name: "Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na rosję"
        url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
      - name: "Rzeczpospolita: Orlen wraca do normalnej pracy po cyberataku. Wszystkie bazy paliwowe działają"
        url: "https://energia.rp.pl/paliwa/art45660161-orlen-wraca-do-normalnej-pracy-po-cyberataku-wszystkie-bazy-paliwowe-dzialaja"
      - name: "Money.pl: Nie tylko Orlen. Tauron potwierdza cyberatak. Mówi, co powinni zrobić klienci"
        url: "https://www.money.pl/biznes/nie-tylko-orlen-tauron-potwierdza-cyberatak-jest-zalecenie-dla-klientow-7362654271232224a.html"
      - name: "Dark Reading: Hackers Hit 2 Polish Energy Companies, Cause Disruption"
        url: "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption"
  - title: "Міністерство юстиції США підтвердило злам за кілька днів після виправлення NemesIIS"
    type: breach
    text:
      - "16 грудня Міністерство юстиції США підтвердило кібератаку на стару систему, яку вже збиралися списати, і вимкнуло її. Forbes писав, що ця система розсилає працівникам екстрені сповіщення. Злам помітила компанія Gambit, бо нападники залишили власні журнали відкритими в інтернеті. За словами Gambit, вони зайшли 10 грудня через NemesIIS — ваду вебсервера Microsoft, яку виправили за два дні до того. За її даними, вони скопіювали бази даних, у яких, імовірно, є номери телефонів і текстові повідомлення. Саме міністерство крадіжки даних не підтвердило."
      - "Воно не єдине. 14 грудня Reuters повідомило, що зламано десятки федеральних, штатних і місцевих установ, серед них NASA та Міністерство енергетики. 17 грудня стало відомо, що Держдепартамент вимкнув частину систем після «потенційного інциденту безпеки». Причина невідома, а відомство каже, що його дані захистило швидке встановлення оновлень. У багатьох атаках через NemesIIS дослідники бачать сліди ARTEX — інструмента, у якому зламують ШІ-агенти."
    notes:
      - label: "Що вражає"
        text: "Усередині нападники читали щотижневі звіти самого міністерства про вразливості, каже Gambit. Так вони отримали «впорядкований список наступних серверів для атаки»."
      - label: "ARTEX"
        text: "Безкоштовний фреймворк для зламу, який роздає завдання ШІ-агентам: знайти ціль, написати атаку, спробувати ще раз. У жовтні його прибрали з GitHub, але копії й далі ходять мережею."
    why: "Від виправлення до зламу минуло лише два дні. Коли чорнову роботу робить ШІ, оновлення, яке чекає на вікно обслуговування наступного тижня, може вже запізнитися."
    do: "Якщо у вас IIS з ASP.NET, встановіть грудневі оновлення Microsoft, перезапустіть сервер і змініть його машинні ключі. Потім пошукайте сліди зламу, починаючи з 8 грудня. Звіти про вразливості бережіть так само, як паролі."
    incident: us-justice-department-alert-hack
    sources:
      - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
        url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
      - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
        url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
      - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
        url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
      - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
        url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - title: "Британія й Польща назвали підрозділ російських шпигунів, який атакував їхню енергетику"
    type: espionage
    text:
      - "14 грудня Велика Британія заявила, що підрозділ російської ФСБ «майже напевно» атакував у червні об'єкт британської енергетики. Цей підрозділ називають Центром 16. Лондон каже, що це перша відома наступальна кібератака росії на Британію. Наслідки були обмеженими, а постачанню енергії нічого не загрожувало. Того ж дня Британія внесла підрозділ до санкційного списку. Який саме об'єкт атакували, вона не сказала."
      - "Того ж дня висловилося і Міністерство закордонних справ Польщі. За його словами, Центр 16 дуже ймовірно організував і здійснив атаки на польську енергетику 29 грудня 2025 року. Тоді вдарили щонайменше по 30 вітрових і сонячних електростанціях та великій теплоелектроцентралі. Світло ні в кого не зникло. Британія каже, що якби атака вдалася, 500 000 людей у Польщі могли б залишитися без струму серед зими. Москва назвала звинувачення безпідставними."
    notes:
      - label: "Багато імен"
        text: "Фірми з кібербезпеки роками стежать за Центром 16, але називають його по-різному. Energetic Bear, Berserk Bear, Dragonfly, Static Tundra і Ghost Blizzard — усі ці назви є в британському списку."
      - label: "Атрибуція"
        text: "Публічно сказати, хто стоїть за атакою. Уряди зазначають, наскільки вони впевнені: «майже напевно» — найвищий щабель у Британії, приблизно від 95%."
    why: "Обидві атаки мали ламати, а не красти секрети. А шлях усередину в Польщі був простий: фаєрволи в інтернеті зі стандартними паролями й без другого кроку входу."
    do: "Змініть усі стандартні паролі на фаєрволах, роутерах і промислових пристроях. Увімкніть багатофакторну автентифікацію для віддаленого доступу. Британія закликає енергетичні компанії посилити захист уже зараз."
    incident: fsb-centre-16-energy-attacks
    sources:
      - name: "GOV.UK: UK sanctions russian spies behind cyber-attack on Britain"
        url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
      - name: "Ministerstwo Spraw Zagranicznych: Oświadczenie MSZ ws. wrogich działań rosji w cyberprzestrzeni"
        url: "https://www.gov.pl/web/dyplomacja/oswiadczenie-msz-ws-wrogich-dzialan-rosji-w-cyberprzestrzeni"
      - name: "ComplexDiscovery: UK names FSB Centre 16 in June energy-sector cyberattack and sanctions the unit"
        url: "https://complexdiscovery.com/uk-names-fsb-centre-16-in-june-energy-sector-cyberattack-and-sanctions-the-unit/"
      - name: "SecurityWeek: Default ICS Credentials Exploited in Destructive Attack on Polish Energy Facilities"
        url: "https://www.securityweek.com/default-ics-credentials-exploited-in-destructive-attack-on-polish-energy-facilities/"
  - title: "Вада на 10 з 10 у фаєрволах Cisco віддає нападникам пристрій, який охороняє мережу"
    type: vulnerability
    text:
      - "Багато компаній ставлять фаєрвол Cisco між своєю мережею та інтернетом, а працівники підключаються через нього з дому. 16 грудня Cisco попередила про ваду саме в тій частині, що приймає ці підключення. Будь-хто з інтернету може без входу надіслати підготовлені вебзапити й виконувати команди з повним контролем над фаєрволом. Cisco дала ваді найвищу можливу оцінку — 10 з 10."
      - "Нападники дізналися першими. Cisco каже, що в листопаді, допомагаючи клієнтові зі зверненням у підтримку, виявила: вадою вже користуються. Хто це робить і скільки компаній постраждало, вона не повідомляє. Дивно те, що виправлення вже було в оновленнях, які Cisco випустила у вересні. Американське агентство CISA дало федеральним установам три дні, щоб оновитися."
    notes:
      - label: "Фора"
        text: "Компанії, які встановили вересневі оновлення Cisco, були захищені за кілька місяців до того, як хтось розповів їм про цю ваду."
      - label: "SSL VPN"
        text: "Спосіб дістатися до офісної мережі звідусіль — через зашифроване з'єднання з вебсторінкою на фаєрволі. Ця сторінка має бути відкрита в інтернет, тож дістатися до неї можуть і нападники."
    why: "Фаєрвол бачить увесь трафік і часто зберігає паролі та ключі VPN. Хто керує ним, той уже всередині мережі, не торкнувшись жодного комп'ютера."
    do: "Оновіть ASA та FTD до виправленої версії. Cisco радить новіші версії з окремого бюлетеня про SSL VPN, бо вони закривають більше дірок. Потім перевірте, чи не було з листопада незрозумілих збоїв і перезапусків. Номер вади — CVE-2026-131524."
    incident: cisco-asa-ftd-vpn-flaw
    sources:
      - name: "Cisco: Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability"
        url: "https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html"
      - name: "BleepingComputer: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks"
        url: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
      - name: "Canadian Centre for Cyber Security: Cisco security advisory (AV26-1273) – Update 1"
        url: "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273"
  - title: "Поліція 12 країн вдарила по Akira, одній з найбільших груп вимагачів"
    type: takedown
    text:
      - "Akira проникає в компанії, краде їхні файли, шифрує системи й вимагає гроші. Група з'явилася 2023 року і, за даними агентства ЄС Євроюст, вразила понад 12 000 жертв у світі. 14 грудня поліція оголосила про першу велику спільну операцію проти неї — «Дистопія» (Dystopia). 9 грудня правоохоронці вилучили або вивели з ладу понад 300 серверів і доменів. Вони також забрали понад €3 млн у криптовалюті та інших грошах."
      - "У Румунії затримали одну людину. Її підозрюють у тому, що вона здавала групі сервери, за якими та ховалася. Про затримання ватажків не повідомляють. Американські судові документи описують групу з росії, яку очолюють люди з Conti, старішої банди вимагачів. Слідчі встигли й випередити групу. ФБР попередило понад 1000 організацій, що їх можуть атакувати, і десятки з них уникли шифрування. В операції брало участь і польське бюро боротьби з кіберзлочинністю."
    notes:
      - label: "Робота в офісі"
        text: "Akira працювала як бізнес, кажуть слідчі. Новачків перевіряли, давали їм посаду й платили зарплату, а з викупів оплачували офіси."
      - label: "Подвійне вимагання"
        text: "Перш ніж шифрувати файли, нападники їх крадуть. А потім вимагають гроші двічі: за розблокування систем і за те, щоб не публікувати викрадене."
    why: "Без серверів і грошей групі доведеться відбудовуватися, а на це потрібен час. Але вимагачі часто повертаються під новою назвою, а безкоштовного дешифратора ніхто не оголосив."
    do: "Akira часто заходила з викраденими паролями VPN або через старі вади у фаєрволах і програмах резервного копіювання. Оновіть насамперед їх і ввімкніть багатофакторну автентифікацію для кожного VPN-акаунта. Якщо вас атакували, повідомте поліцію: це робить менш як одна жертва з п'яти."
    incident: akira-ransomware-takedown
    sources:
      - name: "US Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks"
        url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
      - name: "Eurojust (via EuropaWire): Eurojust and Europol coordinate 12-country crackdown on Akira ransomware network"
        url: "https://news.europawire.eu/eurojust-and-europol-coordinate-12-country-crackdown-on-akira-ransomware-network/2026/12/16/00/23/05/194939/"
      - name: "The Hacker News: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown"
        url: "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html"
      - name: "Cybersecurity Dive: Akira ransomware group disrupted in sweeping global crackdown"
        url: "https://www.cybersecuritydive.com/news/akira-ransomware-disruption/877323/"
  - title: "Підмінені оновлення програми для двигунів занесли крадіїв паролів на понад 1000 комп'ютерів"
    type: supply-chain
    text:
      - "DEUTZ виробляє двигуни для тракторів, екскаваторів та іншої важкої техніки. Щоб знайти несправність, механік під'єднує ноутбук із програмою SerDia. 14 грудня Microsoft описала, як нападники обернули оновлення SerDia проти її користувачів. Вони зламали хостинг, з якого ці оновлення надходять. З 2 грудня інструмент оновлення заніс їхні скрипти на понад 1000 комп'ютерів у сотнях компаній."
      - "Під час наступного входу в систему скрипти шукали збережені паролі, файли cookie браузера, налаштування VPN і ключі до хмар. Microsoft не змогла підтвердити, що файли справді надіслали нападникам. Але вразив темп: свій скрипт нападники змінили сім разів менш ніж за дві години. Microsoft вважає, що працював ШІ-фреймворк для зламу, можливо, копія ARTEX. Який саме, вона до кінця не певна."
    notes:
      - label: "Що їх видало"
        text: "Число 9911 було всюди: у назві теки, скриптів і в адресі, на яку вони звітували. За словами Microsoft, ARTEX так само нумерує свої завдання."
      - label: "Атака на ланцюг постачання"
        text: "Замість атакувати кожну компанію окремо, нападники проникають у те, чому всі вони довіряють, — наприклад, в оновлення програми. Один злам тоді дістається до всіх її користувачів."
    why: "Інструменти оновлення працюють самі, і їм довіряють за задумом. А на ноутбуці майстерні часто лежать ключі не лише до її мережі, а й до мереж і машин клієнтів."
    do: "Якщо ви користуєтеся SerDia, заблокуйте її інструмент оновлення, доки DEUTZ не скаже, що він безпечний. Пошукайте файли з «zz9911» у назві. Якщо знайдете, перевстановіть систему на комп'ютері й змініть усі паролі та ключі, які на ньому були. Перевстановити SerDia недостатньо."
    incident: deutz-serdia-update-hijack
    sources:
      - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
      - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
      - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
        url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Xbox сама публікує ваше досягнення, а потім за нього ж вас блокує"
  text:
    - "Пройдіть низку головних місій у Grand Theft Auto VI — і отримаєте досягнення з дуже непристойною назвою. Її вигадали розробники гри, а не ви. Далі Xbox сама показує його вашим друзям."
    - "Дехто, побачивши це, натискав «Поскаржитися». Автоматична модерація Xbox читала лайливі слова й блокувала гравців. На Reddit розповідали, що блокування тривало два дні, а оскаржити його було ніяк."
    - "14 грудня Xbox визнала, що частину акаунтів «помилково заблокували наші системи». Помилку виправили, а блокування почали знімати. Гарне нагадування: робот із кнопкою скарги робить те, що йому сказали, а не те, що справедливо."
  sources:
    - name: "Shacknews"
      url: "https://www.shacknews.com/article/151666/xbox-ai-moderation-fail-gta-6"
    - name: "TechSpot"
      url: "https://www.techspot.com/news/114951-xbox-suspended-players-unlocking-gta-vi-achievement-containing.html"
---

Цього тижня нападники заходили через те, чому компанії довіряють: фаєрвол, інструмент оновлення, вебсервер, який оновили запізно. А атаки на енергетику показали інший бік: коли стають офісні системи, зупиняються й колонки, і платежі. Тож спершу оновлюйте те, що відкрите в інтернет, і вчіться працювати без комп'ютерів. А поліція показала, що сервери можуть втратити й нападники.
