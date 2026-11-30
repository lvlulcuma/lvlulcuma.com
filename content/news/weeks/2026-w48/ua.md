---
# A weekly digest → lvlulcuma.com/ua/news/2026-w48/ (the folder name is the year and ISO week number)
title: "Коли зламують вартових: менеджер паролів, спецслужби й консолі фаєрволів"
dek: "1Password повідомила, що хакер проник через GitHub-акаунт працівника, повідомляють про злами систем американських спецслужб, бюро фінансових розслідувань Мінфіну США та хмари Повітряних сил, а угруповання, яке, імовірно, працює з ШІ, зламало консолі фаєрволів 22 організацій. А ще — атака, через яку у Британії відключили сайти соціальних виплат, 13-хвилинний злам реєстру пакетів Elixir і перші підтверджені атаки ШІ-агентів у Швейцарії."
date: 2026-11-30   # when this digest was published
action: "Встановлюйте критичні оновлення на все, що доступне з інтернету, протягом 24 годин і захистіть вхід до вебпошти, VPN та адмінпанелей багатофакторною автентифікацією або ключами доступу: ШІ-агенти тепер за лічені години знаходять стандартні паролі й старі вади."
stories:
  - title: "1Password: хакер проник через GitHub-акаунт працівника"
    type: accounts
    text:
      - "1Password — менеджер паролів, тобто застосунок, що зберігає паролі людей у зашифрованому сховищі. У середу, 25 листопада, компанія повідомила, що зловмисник дістався до робочого облікового запису працівника на GitHub — сервісі, де 1Password тримає свій код. Розслідування почалося 19 листопада. Нападник скопіював вихідний код, завантажив шкідливий код у серверні сервіси й з його допомогою скопіював облікові дані частини клієнтів: імена, адреси електронної пошти для входу, ідентифікатори облікових записів і дати їх створення та останнього входу."
      - "1Password запевняє, що вміст сховищ нападнику ніколи не був доступний, а паролів облікових записів і Secret Key компанія не зберігає, тож нічого змінювати не потрібно. Скільки клієнтів постраждали і як саме захопили GitHub-акаунт, вона не каже. Компанія відкликала викрадений токен, замінила внутрішні облікові дані, які могли потрапити до нападника, і попереджає: чекайте на фішингові листи, SMS і дзвінки зі згадками про 1Password."
    notes:
      - label: "Запобіжний захід"
        text: "Серед скопійованих записів були токени з деяких листів-запрошень і листів для відновлення доступу. Токен працює лише разом із входом через SSO або шестизначним кодом, тож 1Password подовжила ці коди до десяти літер і цифр і окремо повідомила тих небагатьох користувачів, кого це стосується."
      - label: "CI/CD"
        text: "Безперервна інтеграція та доставка — автоматична система, яка збирає, перевіряє й випускає програмне забезпечення компанії. Нападник дістався і до неї. У ній зберігаються потужні секрети, бо хто керує нею, той може змінити те, що працює на серверах."
    why: "Менеджер паролів береже ключі до всього іншого. Навіть коли сховища в безпеці, список людей, які ним користуються, дає шахраям і ціль, і правдоподібний привід їм написати."
    do: "Користувачам 1Password нічого змінювати не треба, але ставтеся з підозрою до неочікуваних повідомлень про запрошення, відновлення доступу чи «інцидент безпеки». Вводьте пароль і Secret Key лише в застосунку 1Password або на власному сайті компанії."
    incident: 1password-github-breach
    sources:
      - name: "1Password: Update on a security incident involving 1Password's backend systems"
        url: "https://1password.com/blog/update-on-nov-2026-security-incident"
      - name: "SecurityWeek: 1Password Breach Exposes Customer Data, Internal Source Code"
        url: "https://www.securityweek.com/1password-breach-exposes-customer-data-internal-source-code/"
      - name: "Help Net Security: 1Password breached through hijacked employee GitHub account, customer names and emails stolen"
        url: "https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/"
      - name: "The Hacker News: 1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach"
        url: "https://thehackernews.com/2026/11/1password-hacked-customer-data-and.html"
  - title: "Серія зламів зачепила американські спецслужби, фінансове бюро Мінфіну й Повітряні сили США"
    type: breach
    text:
      - "У вівторок, 24 листопада, The New York Times повідомила, що хакери зламали несекретну систему, якою ЦРУ та Офіс директора національної розвідки (ODNI) аналізують відкриту інформацію. Схоже, постраждало і Національне агентство геопросторової розвідки. За кілька годин FinCEN — бюро Мінфіну США, що збирає повідомлення банків про підозрілі фінансові операції, — заявило, що хтось отримав несанкціонований доступ до обмеженої частини його систем, і відключило деякі з них."
      - "У п'ятницю, 27 листопада, Reuters з посиланням на обізнані джерела повідомило, що хакери також проникли в Cloud One — головну хмарну платформу Повітряних сил США. На ній працюють застосунки для кадрових даних, грошового забезпечення й логістики, а також система, що збирає дані радарів протиповітряної оборони з усієї Північної Америки. Вторгнення виявили протягом останнього місяця під час оновлення платформи. Жодне відомство не сказало, хто стоїть за цими атаками і що викрадено, а чи пов'язані вони між собою, невідомо."
    notes:
      - label: "Питання про ШІ"
        text: "За даними The New York Times, ті, хто проник у систему спецслужб, могли користуватися ARTEX — ШІ-інструментом для зламу, про який ФБР попереджало 13 листопада. Жодне відомство цього не підтвердило."
      - label: "Розвідка з відкритих джерел (OSINT)"
        text: "Розвідувальна інформація, зібрана з того, що доступно кожному: новин, соцмереж, комерційних супутникових знімків. Самі дані не секретні, але те, що шукають аналітики, може показати, за чим стежить спецслужба."
    why: "Reuters нараховує щонайменше шість інших недавніх інцидентів в уряді США, крім зламу Повітряних сил, два з них — у ФБР. В ODNI кажуть, що критичні можливості й секретні системи не постраждали, але навіть несекретні системи показують, що цікавить відомства."
    do: "Більшості людей нічого робити не треба. Компаніям, що подають звіти до FinCEN, варто прочитати наказ FIN-2026-R002: частина з них має час до 30 грудня для звітів, строк подання яких настає з 18 листопада."
    sources:
      - name: "Reuters (via The Spokesman-Review): Hackers breach U.S. Air Force flagship Cloud One computing platform"
        url: "https://www.spokesman.com/stories/2026/nov/27/hackers-breach-us-air-force-flagship-cloud-one-com/"
      - name: "BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach"
        url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
      - name: "ABC News: Treasury's FinCEN says 'cybersecurity incident' includes 'unauthorized access' of some systems"
        url: "https://abcnews.com/US/treasurys-fincen-cybersecurity-incident-includes-unauthorized-access-systems/story?id=138432822"
      - name: "eSecurity Planet: CIA and ODNI Hit by Unclassified Intelligence System Breach"
        url: "https://www.esecurityplanet.com/threats/news-cia-odni-unclassified-intelligence-system-breach/"
      - name: "Investing.com (via Yahoo News): Hackers breach unclassified CIA and ODNI intelligence system, reports say"
        url: "https://www.yahoo.com/news/us/articles/hackers-breach-unclassified-cia-odni-232208321.html"
  - title: "Через ваду, закриту ще в липні, хакери зламали консолі фаєрволів 22 організацій"
    type: vulnerability
    text:
      - "Check Point виробляє фаєрволи, а компанії керують ними із сервера Check Point Security Management Server. У понеділок, 23 листопада, компанія GreyNoise, що відстежує кіберзагрози, повідомила: угруповання, яке вона називає GT13, з жовтня до початку листопада зламало 24 такі сервери у 22 організаціях із 17 країн — від Великої Британії й Польщі до Південної Кореї та США. Серед жертв — банки, енергетичні компанії, державні органи й транспортні фірми."
      - "Нападники скористалися вадою, яку Check Point виправила ще в липні, і отримали права адміністратора. Вони скопіювали бази фаєрволів і внутрішній центр сертифікації, випустили собі сертифікат і вивантажили політики безпеки, а це вимикає захист фаєрвола. GreyNoise спостерігала значну частину атаки через свою мережу сенсорів і підозрює, що угруповання виконує багато роботи за допомогою ШІ-агентів. Хто за ним стоїть, вона не каже."
    notes:
      - label: "Найхитріше"
        text: "GreyNoise не чекала, поки жертви проведуть розслідування. Її сенсори зафіксували інструменти нападників, понад 30 скриптів на Python і файли зі списком адрес жертв, тож компанія змогла попередити їх напряму або через уряди."
      - label: "Security Management Server"
        text: "Центральна консоль, яка зберігає правила всіх фаєрволів і розсилає їх. Хто нею керує, той бачить, як захищена мережа, і може непомітно змінити правила."
    why: "Консоль, що керує фаєрволами, — одна з найпотужніших машин у мережі, а виправлення цієї вади існувало вже кілька місяців. Check Point наголошує, що вада не нова, і закликає клієнтів встановити оновлення."
    do: "Клієнтам Check Point: встановіть виправлення CVE-2026-16232 (sk185169), якщо ще не зробили цього, дозвольте доступ до сервера керування лише з довірених мереж і пошукайте сертифікати, адміністраторів і зміни політик, яких ніхто з ваших не створював."
    incident: check-point-gt13-campaign
    sources:
      - name: "GreyNoise: An Active Intrusion Campaign Against Check Point Security Management Servers"
        url: "https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign"
      - name: "The Hacker News: Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign"
        url: "https://thehackernews.com/2026/11/hackers-compromise-24-check-point.html"
      - name: "Security Affairs: GT13: AI-Assisted Hackers Target 22 Organizations Through Check Point Servers"
        url: "https://securityaffairs.com/203946/hacking/gt13-ai-assisted-hackers-target-22-organizations-through-check-point-servers.html"
      - name: "Cybersecurity Dive: AI-enabled campaign targets Check Point Security Management servers"
        url: "https://www.cybersecuritydive.com/news/ai-enabled-campaign-targets-check-point-security-management-servers/875622/"
  - title: "Кібератака відключила британські сайти соціальних виплат і пенсій"
    type: breach
    text:
      - "Міністерство праці та пенсій (DWP) відповідає у Великій Британії за соціальні виплати й державні пенсії. Пізно ввечері в четвер, 26 листопада, воно виявило, як згодом сформулювало, «спробу отримати несанкціонований доступ до наших систем» і відключило майже всі свої онлайн-сервіси, зокрема портали Universal Credit, PIP (виплати людям з інвалідністю) і державної пенсії. Міністр праці та пенсій Пет Макфадден у п'ятницю назвав це «серйозним кіберінцидентом», а в суботу міністерство підтвердило, що атака була навмисною."
      - "Виплати тривають як звичайно, запевняє DWP: їх проводять за кілька днів наперед, а система щодня здійснює близько 2,5 млн виплат. Посадовці кажуть, що доказів витоку персональних даних немає. DWP працює з Національним центром кібербезпеки, а на Даунінг-стріт заявили, що ознак атак на інші міністерства немає. Хто стоїть за атакою і як нападники проникли, ніхто не повідомив, а на вихідних сервіси досі не працювали."
    notes:
      - label: "Будьте пильні"
        text: "DWP наголошує, що ніколи не просить особисті чи фінансові дані в SMS або листах і не просить переходити за посиланнями. Британська організація захисту споживачів Which? радить завершувати будь-яку неочікувану розмову й самостійно зв'язуватися з організацією."
      - label: "Національний центр кібербезпеки (NCSC)"
        text: "Британське державне агентство з кібербезпеки, частина спецслужби GCHQ. Воно допомагає урядовим відомствам і компаніям реагувати на серйозні атаки."
    why: "Саме через ці портали люди подають заяви на виплати й керують своїми справами. А атака на соціальне відомство дає шахраям готову легенду."
    do: "Якщо ви користуєтеся сервісами DWP, не відповідайте на повідомлення, де просять банківські дані або є посилання. Якщо виплата не надійшла, звертайтеся до міністерства як звичайно, у робочий час."
    incident: dwp-cyberattack
    sources:
      - name: "ITV News: DWP confirms it was targeted by cyber attack"
        url: "https://www.itv.com/news/2026-11-28/dwp-confirms-it-was-targeted-by-cyber-attack"
      - name: "BBC News (via Yahoo News): DWP confirms cyber attack forced it to take pension and benefits systems offline"
        url: "https://www.yahoo.com/news/world/articles/dwp-confirms-cyber-attack-pensions-162549293.html"
      - name: "BBC News (via Yahoo News): What we know about Department for Work and Pensions 'cyber incident'"
        url: "https://www.yahoo.com/news/world/articles/know-department-pensions-cyber-incident-101312762.html"
  - title: "Хакери за 13 хвилин зламали реєстр пакетів Elixir"
    type: supply-chain
    text:
      - "Hex — реєстр пакетів для мов програмування Elixir і Erlang: місце, звідки розробники завантажують готові бібліотеки коду. У понеділок, 23 листопада, між 18:16 і 18:29 UTC нападник надіслав 69 спеціально складених запитів, які дали йому змогу виконувати команди на шести вебсерверах hex.pm без жодного входу. Команда Hex заблокувала нападника й замінила всі сервери на виправлену версію приблизно за 15 хвилин після першого запиту."
      - "Hex звірила пакети й файли реєстру, записані того вечора, зі своїми записами й не знайшла жодних змін. Але читання бази даних не журналюється, тож нападник міг бачити адреси електронної пошти, хеші паролів, хеші API-ключів і секрети двофакторної автентифікації. Усіх користувачів розлогінили. У Hex кажуть, що діра існувала з 2016 року і що нападник, схоже, спершу зібрав собі копію hex.pm, щоб на ній потренуватися."
    notes:
      - label: "У цифрах"
        text: "Hex порівняла 23 нові випуски, 62 файли пакетів і 186 файлів реєстру зі своїми журналами й контрольними сумами, а всю базу даних — рядок за рядком — з копією, зробленою за дві хвилини до атаки. Кожну відмінність вдалося пояснити."
      - label: "Реєстр пакетів"
        text: "Онлайн-бібліотека, з якої розробники завантажують готовий код. Інструменти беруть пакети з неї автоматично, тож реєстр, що роздає підмінений код, може за раз поширити шкідливе ПЗ на тисячі проєктів."
    why: "Тисячі проєктів довіряють реєстру автоматично. Цього разу жоден пакет не змінили, але нападник міг прочитати дані, потрібні для атак на облікові записи розробників, які підтримують пакети."
    do: "Якщо у вас є обліковий запис на hex.pm, змініть пароль і заново налаштуйте двофакторну автентифікацію, щоб отримати новий секрет і нові коди відновлення. Поки не вийдуть нові клієнти Hex, завантажуйте пакети лише з repo.hex.pm, а потім виконайте mix local.hex --force. Вада має номер CVE-2026-129514."
    incident: hex-pm-registry-hack
    sources:
      - name: "Hex: Security incident on hex.pm"
        url: "https://hex.pm/blog/security-incident-on-hexpm"
      - name: "Cloud Security Alliance: Hex.pm Registry Server Compromise: When the Registry Is the Target"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hexpm-registry-server-compromise-20261125/"
      - name: "SOCRadar: Hex.pm RCE (CVE-2026-129514) Exploited in Server Attack"
        url: "https://socradar.io/blog/hex-pm-rce-cve-2026-129514-exploited/"
      - name: "Ostorlab: Hex.pm Registry RCE, Exploited in the Wild (CVE-2026-129514)"
        url: "https://blog.ostorlab.co/hexpm-registry-rce-exploited-cve-2026-129514.html"
  - title: "Швейцарія підтвердила перші атаки ШІ-агентів, а Microsoft назвала шість угруповань, що користуються ARTEX"
    type: espionage
    text:
      - "У вівторок, 24 листопада, Федеральне управління кібербезпеки Швейцарії (BACS) повідомило, що вперше отримало повідомлення про атаки за допомогою ШІ-агентів — програм, які самі шукають слабкі місця, добирають інструменти й планують наступний крок. Постраждали компанії й оператори критичної інфраструктури щонайменше з двох галузей, і в усіх відомих BACS випадках агентам вдалося проникнути. За словами BACS, такі агенти користуються стандартними або легкими для вгадування паролями й відомими вадами в системах, доступних з інтернету."
      - "Наступного дня Microsoft повідомила, що ARTEX — ШІ-інструментом для зламу, який у липні виклали у відкритий доступ, — користуються шість угруповань. Серед них китайські Salt Typhoon і Crystal Typhoon та північнокорейські Onyx Sleet і Pearl Sleet. За словами Microsoft, нових трюків ARTEX не додає: він запускає звичайні хакерські інструменти з машинною швидкістю. В одній кампанії Microsoft зафіксувала понад 151 000 невдалих спроб входу — до 2900 за хвилину."
    notes:
      - label: "Найдивніше"
        text: "За даними BACS, кількість доступних в інтернеті ШІ-агентів для атак, як-от ARTEX і CyberStrikeAI, з жовтня майже подвоїлася. Автор ARTEX прибрав код у жовтні, але копії лишилися, а китайська компанія ThreatBook тепер заявляє про свої права на нього й продає «ARTEX Pro»."
      - label: "ШІ-агент"
        text: "Модель ШІ, під'єднана до справжніх інструментів, як-от командного рядка чи браузера, яка крок за кроком іде до мети без того, щоб людина схвалювала кожну дію. В ARTEX агент-«планувальник» роздає завдання агентам-«виконавцям», які запускають сканування й атаки."
    why: "ШІ-агентам не потрібні хитрі нові вади: вони знаходять забуті стандартні паролі й старі вади швидше, ніж багато команд встигають ставити оновлення. Швейцарія тепер просить встановлювати критичні оновлення протягом 24 годин."
    do: "Встановлюйте критичні оновлення на системи, доступні з інтернету, протягом 24 годин, захистіть вебпошту, VPN та інші віддалені входи багатофакторною автентифікацією або ключами доступу й приберіть з інтернету системи, яким там не місце. Стежте за сплесками запитів з машинною швидкістю з одного джерела."
    incident: artex-ai-agent-attacks
    sources:
      - name: "BACS: Cyberangriffe mit KI-Agenten: Erste bestätigte Fälle in der Schweiz"
        url: "https://www.bacs.admin.ch/de/26-ki-agenten-1-de"
      - name: "Microsoft Security Blog: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse"
        url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
      - name: "The Record: Microsoft: China's Salt Typhoon hackers are using Artex"
        url: "https://therecord.media/microsoft-china-salt-typhoon-using-artex-ai-tool"
      - name: "The Next Web: Switzerland confirms first AI agent cyberattacks on critical infrastructure"
        url: "https://thenextweb.com/news/switzerland-ai-agent-cyberattacks-critical-infrastructure"
      - name: "IT Magazine: BACS bestätigt erfolgreiche Hackerangriffe von KI-Agenten"
        url: "https://www.itmagazine.ch/artikel/88560/BACS_bestaetigt_erfolgreiche_Hackerangriffe_von_KI-Agenten.html"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Редактор новин ніколи не шукав вад — і знайшов одну з ШІ"
  text:
    - "Грег Отто, головний редактор новинного сайту CyberScoop, ніколи не шукав уразливостей у програмах. 23 листопада він розповів, як спробував це з двома безплатними ШІ-чатботами — частково під трансляцію футбольного матчу."
    - "Його ціллю став WPIDE — плагін файлового менеджера й редактора коду, встановлений на понад 40 000 сайтів на WordPress. Один чатбот відмовився допомагати, а інший вивчив попереднє виправлення плагіна і знайшов, як його обійти. «Вада була справжня. Жодної ШІ-халтури», — написав він."
    - "Він повідомив про неї через безпекову компанію Patchstack, розробник випустив виправлення, і тепер у вади є власний номер — CVE-2026-124251."
  sources:
    - name: "CyberScoop"
      url: "https://cyberscoop.com/finding-software-vulnerability-with-ai-wordpress-patchstack/"
    - name: "this week in security"
      url: "https://this.weekinsecurity.com/this-week-in-security-november-29-2026-edition/"
---

Цього тижня ціллю стали самі вартові: менеджер паролів, консолі, що керують фаєрволами, реєстр, якому розробники довіряють не дивлячись, і системи, якими користуються спецслужби та фінансовий наглядач. А нападники пришвидшуються: ШІ-агенти за години знаходять стандартні паролі й старі вади, тож виправлення, яке місяцями лежить невстановленим, як липневе від Check Point, залишає двері відчиненими.
