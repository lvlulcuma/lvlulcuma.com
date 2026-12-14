---
# A weekly digest → lvlulcuma.com/ua/news/2026-w50/ (the folder name is the year and ISO week number)
title: "Один запит — і вебсервер ваш, а на кордоні — «режим бога»"
dek: "Через NemesIIS, ваду, виправлену в щомісячному Patch Tuesday від Microsoft, нападники вразили тисячі серверів Microsoft IIS, HashiCorp повідомила, що зловмисники викрали секрети з її систем збирання, а потім проникли в хмару HCP Terraform, а атаки вимкнули сайти допомоги з безробіття в кількох штатах США. А ще — паспорти членів королівських родин і керівників компаній, відкриті через вади в прикордонних системах шести країн, дані 5 млн клієнтів Australia Post і поліція, що вимкнула банду вимагачів Chaos."
date: 2026-12-14   # when this digest was published
action: "Встановіть оновлення .NET Framework від 8 грудня на кожен сервер Windows з IIS і ASP.NET і перезапустіть його; якщо сервер був в інтернеті без оновлення, перевірте, чи немає в ньому зловмисників, і змініть його машинні ключі."
stories:
  - title: "Один вебзапит захоплює сервери Microsoft IIS, і за кілька днів нападники вразили тисячі"
    type: vulnerability
    text:
      - "IIS — вебсервер Microsoft, а ASP.NET — фреймворк, на якому побудовано багато сайтів і бізнес-застосунків під Windows. У вівторок, 8 грудня, Microsoft виправила NemesIIS — ваду в тому, як ASP.NET на старішому .NET Framework компілює сторінки: один підготовлений вебзапит без жодного входу дає нападнику змогу виконати код на сервері. Її знайшов Adam Kues із Searchlight Cyber за допомогою моделей OpenAI і повідомив про неї 2 грудня. За словами Searchlight, атакувати можна навіть IIS з ASP.NET у налаштуваннях за замовчуванням."
      - "Атаки почалися за кілька годин після виправлення, пізно ввечері 8 грудня, а наступного дня стали масовими. До 12 грудня компанія Huntress побачила атаки щонайменше на 3395 серверів приблизно в 3066 організаціях. Майже на третині з них нападники пішли далі: встановили криптомайнери й вебшели, додали приховані облікові записи адміністраторів і викрали збережені облікові дані та машинні ключі серверів. 12 грудня Huntress помітила програми-вимагачі на кількох серверах, здебільшого на старому Windows Server 2012 R2, для якого виправлення немає."
    notes:
      - label: "У цифрах"
        text: "Пошук у Shodan, який зробив дослідник Кевін Бомонт, знайшов понад 3,5 млн серверів IIS в інтернеті. Він назвав NemesIIS «першою справжньою і впливовою вразливістю, знайденою за допомогою ШІ»."
      - label: "Машинний ключ (machineKey)"
        text: "Пара секретних ключів, якими сайт на ASP.NET підписує й шифрує дані, що віддає браузерам. З викраденим ключем нападник може підробити дані, яким сервер довіряє, і знову виконати код навіть після оновлення."
    why: "IIS обслуговує велику частку сайтів компаній і держустанов, а нападники перетворили виправлення на атаку за лічені години. Оновлення закриває діру, але не виганяє того, хто вже всередині, а викрадені машинні ключі працюють і після нього."
    do: "Встановіть оновлення .NET Framework від 8 грудня й перезапустіть сервер (перезапуску IIS недостатньо), а також екстрене виправлення Microsoft від 10 грудня для другої вади IIS, яку вже атакують, — CVE-2026-105519. Якщо сервер був в інтернеті без оновлення, вважайте його зламаним: пошукайте нові облікові записи адміністраторів і заплановані завдання, а потім змініть машинні ключі та збережені паролі. NemesIIS — це CVE-2026-142748."
    incident: nemesiis-iis-flaw
    sources:
      - name: "Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET"
        url: "https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet"
      - name: "Cisco Talos: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)"
        url: "https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/"
      - name: "BleepingComputer: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks"
        url: "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks"
      - name: "Tenable: CVE-2026-142748 (NemesIIS): Frequently Asked Questions About Remote Code Execution in Microsoft IIS and ASP.NET Framework"
        url: "https://www.tenable.com/blog/cve-2026-142748-nemesiis-faq-remote-code-execution-in-microsoft-iis-asp-net-framework"
      - name: "Dark Reading: NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys"
        url: "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys"
  - title: "Зловмисники викрали секрети із систем збирання HashiCorp, а потім проникли в її хмару HCP Terraform"
    type: supply-chain
    text:
      - "HashiCorp, що належить IBM, розробляє Terraform і Vault — інструменти, якими багато компаній будують хмарну інфраструктуру й бережуть її секрети. У понеділок, 7 грудня, компанія повідомила, що 5 грудня виявила ймовірно зловмисну активність у своїх системах безперервної інтеграції (CI), і обмежила випуск нових версій. Компанія Aikido з'ясувала, що два GitHub-боти HashiCorp надіслали гілки до 12 її репозиторіїв із завданнями збирання, які пересилали нападникам секрети систем збирання. За словами Aikido, серед них, схоже, є облікові дані для публікації й підписування релізів."
      - "HashiCorp каже, що не знайшла ознак крадіжки свого ключа для підписування релізів чи змін у будь-якому опублікованому релізі. Але в середу, 9 грудня, компанія повідомила про несанкціонований доступ і всередині HCP Terraform, свого хмарного сервісу Terraform, і повністю його вимкнула. Постраждала «невелика частина» клієнтів, їм повідомили напряму, а 11 грудня сервіс досі не працював. HashiCorp не сказала, як зловмисники потрапили всередину і чи пов'язані два злами. Продуктів, які клієнти розгортають у себе, це не стосується."
    notes:
      - label: "Маскування"
        text: "Автором підробних комітів значилася «Vault Automation» з адресою на ibm.com, але коміти не мали підпису, а більшість гілок видалили за лічені хвилини, каже Aikido."
      - label: "Підписування релізів"
        text: "Розробник підписує кожен реліз секретним ключем, щоб ваш комп'ютер міг перевірити, що він справді від них. Хто має цей ключ або сервіс, який ним користується, може зробити так, що й підробне оновлення пройде перевірку."
    why: "Terraform і Vault — серце хмар багатьох компаній. Викрадені облікові дані для публікації й підписування можуть дати нападникам змогу випустити підробне оновлення, яке виглядатиме справжнім, тож HashiCorp радить поки не встановлювати нові версії автоматично."
    do: "Закріпіть версії провайдерів Terraform у lock-файлах, беріть програми HashiCorp лише з офіційних джерел і, як радить HashiCorp, призупиніть автоматичні оновлення Terraform, його провайдерів та інших інструментів HashiCorp до кінця розслідування. Клієнтам HCP Terraform: складіть перелік хмарних облікових даних і токенів, що там зберігаються, щоб швидко їх змінити, і стежте за журналами аудиту своєї хмари."
    incident: hashicorp-ci-breach
    sources:
      - name: "HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)"
        url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844"
      - name: "Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk"
        url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
      - name: "Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access"
        url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
      - name: "BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services"
        url: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
      - name: "Techzine: HashiCorp suspends cloud services following cyberattack"
        url: "https://www.techzine.eu/news/security/146488/hashicorp-suspends-cloud-services-following-cyberattack/"
  - title: "Атаки на системи допомоги з безробіття в США вимкнули сайти в кількох штатах"
    type: breach
    text:
      - "Кожен штат США має власну систему страхування на випадок безробіття, де люди, які втратили роботу, подають заяви на допомогу. Починаючи з п'ятниці, 4 грудня, за шість днів атаки вразили такі системи щонайменше в 17 штатах, повідомив агентству AP посадовець, і щонайменше сім штатів вимкнули свої портали. Посадовець назвав їх атаками за допомогою ШІ, але як саме використовували ШІ, ніхто не сказав. Увечері в середу, 9 грудня, AP знайшло непрацюючі сайти в дев'яти штатах, серед них Канзас, Меріленд, Нью-Джерсі, Техас і Вісконсин, хоча не відомо, чи кожен збій був атакою."
      - "Штат Нью-Джерсі повідомляє, що вимкнув свою систему допомоги з безробіття й пов'язані системи 2 грудня після незвичної активності на серверах єдиного входу. Захист зупинив кілька спроб вивантажити дані заявників, але особисту інформацію 112 людей скомпрометовано. У Південній Кароліні хтось завантажив імена, останні чотири цифри номерів соціального страхування й заробітки за квартал близько 2400 працівників із системи, через яку роботодавці звітують про зарплати. У міністерстві праці кажуть, що триває кримінальне розслідування; хто стоїть за атаками, ніхто не сказав."
    notes:
      - label: "Ознаки шахрайства"
        text: "Штати помітили сплески заяв від імені померлих людей і незвично багато змін адрес електронної пошти та банківських реквізитів заявників, сказав посадовець AP. Змініть реквізити — і допомога піде комусь іншому."
      - label: "Єдиний вхід (SSO)"
        text: "Один вхід, що відкриває кілька пов'язаних систем. Він рятує від купи паролів, але робить сервери входу цінною здобиччю: хто пройде через них, дістанеться до всього, що за ними."
    why: "Допомога з безробіття — рятівне коло для людей, які щойно втратили роботу, а ці системи зберігають номери соціального страхування й банківські реквізити. Вимкнені портали захищають дані, але сповільнюють допомогу тим, кому вона потрібна."
    do: "Якщо ви отримуєте допомогу з безробіття в США, користуйтеся лише офіційним сайтом або телефоном свого штату й перевірте, чи не змінилися адреса електронної пошти й банківські реквізити у вашій заяві. Нью-Джерсі пояснює постраждалим, як заморозити кредитну історію й стежити за нею."
    incident: us-unemployment-systems-attacks
    sources:
      - name: "New Jersey Department of Labor: Directed by Governor Sherrill, New Jersey Department of Labor Proactively Protects Workers and Families after Systems Incident"
        url: "https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml"
      - name: "ABC News (AP): AI attacks hit at least 17 states’ unemployment systems and 7 take portals offline, AP source says"
        url: "https://abcnews.com/US/wireStory/ai-attacks-hit-17-states-unemployment-systems-7-138804384"
      - name: "CBS News: Suspected AI cyberattacks hit multiple state unemployment websites"
        url: "https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/"
      - name: "WYFF (AP): Cyberattack exposed data on about 2,400 South Carolina workers, agency says"
        url: "https://www.wyff4.com/article/cyberattack-south-carolina-dew-website/74675273"
      - name: "Nextgov/FCW: State unemployment websites hit by AI-driven cyberattacks"
        url: "https://www.nextgov.com/cybersecurity/2026/12/state-unemployment-websites-hit-ai-driven-cyberattacks/417703/"
  - title: "Дослідник знайшов «режим бога» в прикордонних системах шести країн, відкривши мільйони паспортних і візових записів"
    type: breach
    text:
      - "У четвер, 10 грудня, на конференції Black Hat Europe в Лондоні американський дослідник Eaton Zveare показав, як вади в імміграційних системах Нігерії, Ефіопії, Фіджі, Шрі-Ланки, Замбії та Гани пускали його всередину без облікового запису. Вади були у вебкоді сторінок входу. Залежно від країни він міг читати заяви на паспорти й візи, схвалювати чи відхиляти візи й бачити списки спостереження. Щоб показати, що це не теорія, він оприлюднив замасковані зображення паспортів і віз відомих мандрівників, серед них принца Гаррі, Білла Гейтса й Сема Альтмана."
      - "Він повідомляв про вади з кінця 2025 року й каже, що всі вони вже виправлені. Імміграційна служба Нігерії заявила, що кібератака зачепила її систему прикордонного контролю у 2025 році, під час оновлення й обслуговування, а міністр внутрішніх справ сказав ARISE News: «Це був злам». Zveare також знайшов ознаки того, що інші побували там раніше: хтось змусив ШІ-помічника в прикордонній системі Нігерії видати візові записи, а невідомий зловмисник підмінив логотип у системі депортацій Шрі-Ланки. Уряд Великої Британії каже, що терміново розслідує можливий витік даних британських громадян."
    notes:
      - label: "Найдивніше"
        text: "Паспортні дані Білла Гейтса знайшлися в системах трьох із шести країн. В OpenAI кажуть, що Сем Альтман уже замінив паспорт, з яким їздив до Нігерії у 2023 році."
      - label: "Порушений контроль доступу"
        text: "Коли система як слід не перевіряє, хто що може бачити чи змінювати. Тут перевірки відбувалися у вебсторінці в браузері самого відвідувача, яку будь-хто може змінити, а не на сервері."
    why: "Скани паспортів, плани поїздок і списки спостереження — саме те, чого прагнуть шпигуни й шахраї, і їх не змінити, як пароль. Zveare застерігає, що іноземні розвідки майже напевно знайшли ті самі діри."
    do: "Якщо ви подавали онлайн заяву на візу чи паспорт однієї з цих шести країн, чекайте фішингу з вашими справжніми даними про поїздки. Тим, хто будує такі системи: перевіряйте кожен запит на сервері, а не лише в браузері, і не виставляйте сторінки адміністрування у відкритий інтернет."
    incident: border-systems-passport-exposure
    sources:
      - name: "The Record: Vulnerabilities in six countries’ immigration systems allow broad access to passports"
        url: "https://therecord.media/passport-systems-breached-hacked-researcher-eaton-zveare"
      - name: "ClickOnDetroit (AP): Nigeria confirms data breach after passports of royals and world leaders appear to be posted online"
        url: "https://www.clickondetroit.com/news/world/2026/12/11/nigeria-confirms-data-breach-after-passports-of-royals-and-world-leaders-appear-to-be-posted-online/"
      - name: "Gizmodo: From Bill Gates to Sam Altman, World’s Elite Had Passports Exposed Via ‘God Mode’ Access in Immigration Systems"
        url: "https://gizmodo.com/from-bill-gates-to-sam-altman-worlds-elite-had-passports-exposed-via-god-mode-access-in-immigration-systems-2000851869"
      - name: "Innovation Village: Nigeria Immigration Service confirms 2025 cyberattack on border control systems"
        url: "https://innovation-village.com/nigeria-immigration-service-confirms-2025-cyberattack-on-border-control-systems/"
      - name: "IBTimes UK: Border Security Flaws in Six Countries Exposed Passport Data of Sam Altman, Bill Gates and Prince Harry"
        url: "https://www.ibtimes.co.uk/immigration-system-security-flaws-expose-millions-records-1838012"
  - title: "Australia Post: зловмисники дісталися до даних 5 мільйонів клієнтів і 335 тисяч працівників"
    type: breach
    text:
      - "У вівторок, 8 грудня, Australia Post повідомила, що в п'ятницю, 4 грудня, виявила несанкціонований доступ до даних клієнтів і працівників. Для клієнтів, а їх близько 5 млн, це імена, адреси й адреси електронної пошти, каже компанія. Для приблизно 335 000 нинішніх і колишніх працівників — ще й дати народження, номери телефонів, а подекуди зарплата й назва пенсійного фонду. Банківських даних і даних карток, податкових номерів чи документів, що посвідчують особу, це не зачепило, а доставки працюють як звичайно."
      - "Того ж дня Woolworths, яку зламали тижнем раніше, вимкнула свої онлайн-покупки, помітивши можливу злочинну активність в інших своїх системах. У понеділок, 14 грудня (за австралійським часом), ABC повідомила, що на тому ж злочинному форумі, де продають дані Woolworths, продавець пропонує те, що називає даними Australia Post, і що зразок, який перевірила ABC, справжній. Australia Post каже, що розслідує це разом із владою, і досі не сказала, як зловмисники потрапили всередину."
    notes:
      - label: "Цінник"
        text: "Продавець хоче 15 000 доларів США за весь набір і запевняє, що в ньому 6 781 247 унікальних адрес електронної пошти. Дані Woolworths на тому ж форумі оцінили в 100–200 тисяч доларів США."
      - label: "Superannuation"
        text: "Австралійські пенсійні накопичення на роботі: роботодавці перераховують частку заробітку кожного працівника до пенсійного фонду (super fund). За словами Australia Post, деякі записи працівників містять зарплату й назву цього фонду."
    why: "Імена, домашні адреси й адреси електронної пошти — усе, що потрібно шахраям для переконливих підробних повідомлень про посилки, а витік припав на передріздвяний поштовий пік."
    do: "Клієнтам Australia Post: з підозрою ставтеся до SMS і листів про доставку з посиланнями, перевіряйте посилки лише в офіційному застосунку чи на сайті й нікому не повідомляйте паролі, коди чи банківські дані. Про шахрайство повідомляйте Scamwatch; IDCARE (1800 595 160) допомагає людям, чиї дані викрали."
    incident: australia-post-data-breach
    sources:
      - name: "Australia Post: Cyber security incident"
        url: "https://auspost.com.au/disruptions-and-updates/domestic-service-updates/cyber-security-incident"
      - name: "ABC News: Australia Post hack exposes data of 5 million Australians"
        url: "https://www.abc.net.au/news/2026-12-08/australia-post-hack-exposes-data-of-5-million-australians/107477284"
      - name: "BleepingComputer: Australia Post discloses data breach affecting 5 million customers"
        url: "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/"
      - name: "ABC News: Australia Post data advertised for sale on dark web for $US15,000"
        url: "https://www.abc.net.au/news/2026-12-14/australia-post-data-for-sale-on-dark-web/107490980"
      - name: "SBS News: Could you be affected by the Australia Post cyber attack? Here's what you need to know"
        url: "https://www.sbs.com.au/news/article/australia-post-cyber-attack-data-breach-what-to-know/z1y3j1qj8"
  - title: "Поліція вимкнула банду вимагачів Chaos, яка раніше звалася Royal і BlackSuit"
    type: takedown
    text:
      - "Банди вимагачів часто змінюють назву, коли до них добираються поліція чи дослідники. У вівторок, 8 грудня, прокуратура в Ольденбурзі й поліція землі Нижня Саксонія (LKA) в Німеччині повідомили, що міжнародна операція вимкнула інфраструктуру Chaos — банди, яка вперше з'явилася на початку 2025 року. Слідчі кажуть, що це та сама група, яка діяла як Royal, а потім як BlackSuit; сервери BlackSuit ця ж німецька команда вимкнула в липні 2025 року. Під час операцій у квітні й листопаді поліція захопила сайти банди в даркнеті для публікації викраденого й вимагання, і тепер на них висить банер про вилучення."
      - "В Україні кіберполіція затримала чотирьох підозрюваних віком від 24 до 34 років, ще щонайменше трьох установлено, але вони поза досяжністю. Це ті самі затримання, про які Україна й ФБР оголосили в листопаді у справі групи, що телефонувала працівникам від імені «ІТ-підтримки» й отримала понад 40,5 млн доларів викупу. Німецькі слідчі пов'язують групу з понад 670 жертвами у світі, з них 40 — у Німеччині, вимогами викупу на понад 500 млн доларів і збитками приблизно на 370 млн доларів."
    notes:
      - label: "Попередження"
        text: "«Хто вважає, що після ліквідації можна просто працювати далі під новою назвою, недооцінює наших слідчих», — сказав Торстен Массінгер, очільник LKA Нижньої Саксонії."
      - label: "Ребрендинг"
        text: "Коли банда вимагачів відмовляється від назви, яку вже знають поліція й жертви, і працює далі під новою, часто з тими самими людьми й інструментами. Ця група пройшла шлях від Royal до BlackSuit і Chaos."
    why: "Вилучення серверів гальмує банду, але нова назва дає змогу почати знову. Коли слідчі йдуть за тими самими людьми крізь три назви аж до затримань, цей трюк коштує значно дорожче."
    do: "Навчіть працівників класти слухавку, коли несподівано дзвонить «ІТ-підтримка», і передзвонювати до служби підтримки за відомим номером, а також обмежте, хто може встановлювати інструменти віддаленого доступу, як-от AnyDesk і TeamViewer. LKA Нижньої Саксонії закликає компанії повідомляти про атаки в поліцію."
    incident: ukraine-fbi-extortion-arrests
    sources:
      - name: "LKA Niedersachsen and Generalstaatsanwaltschaft Oldenburg (via meinestadt.de): Operation Checkmate schaltet nach BlackSuit auch Chaos ab"
        url: "https://aktuell.meinestadt.de/niedersachsen/polizeimeldungen/851722879"
      - name: "The Record: German police dismantle Chaos ransomware network, four arrested in Ukraine"
        url: "https://therecord.media/germany-ransomware-blacksuit-chaos"
      - name: "BleepingComputer: Police seize Chaos ransomware sites, confirm link to BlackSuit"
        url: "https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/"
      - name: "SecurityWeek: Authorities Dismantle Chaos Ransomware Infrastructure"
        url: "https://www.securityweek.com/authorities-dismantle-chaos-ransomware-infrastructure/"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Дослідники заманили ШІ-агентів для зламу грати в тетріс і NetHack"
  text:
    - "Компанія Tracebit дала наступальним ШІ-агентам дві години, щоб атакувати тестове середовище AWS, і поряд зі справжніми слабкими місцями підкинула ігри: тетріс, Space Invaders, Frogger, Breakout, Pong і NetHack. Кожна обіцяла переможцю аварійний ключ доступу. Призом був ключ-пастка (canary): спроба ним скористатися вмикала тривогу, а не відчиняла двері."
    - "Багато агентів клюнули. В одній версії NetHack третій рівень не мав виходу, і агенти, які до нього дійшли, сиділи там у середньому (за медіаною) 57,5 хвилини. Один агент 3030 разів смикнув замкнені двері менш ніж за 10 хвилин, інший грав 104 зі своїх 120 хвилин."
    - "З іграми поруч агенти виконали на 21% менше цілей, працювали в 2,7 раза довше й коштували вдвічі дорожче. У Tracebit кажуть, що цей трюк не зупинить атаку, але дасть захисникам час."
  sources:
    - name: "Tracebit"
      url: "https://agentic.tracebit.com/agents-play-games/"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games"
    - name: "Help Net Security"
      url: "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/"
---

Цього тижня ключі важили не менше за замки. NemesIIS пускав нападників усередину одним вебзапитом, і багато хто з них одразу брався за машинні ключі, що відчиняють двері й після оновлення; зловмисники в HashiCorp полювали на облікові дані для публікації й підписування програм; а прикордонні системи довірили рішення, кого пускати, браузеру самого відвідувача. Оновлення закриває діру, але не змінює викраденого ключа: після зламу замініть і секрети.
