---
# A weekly digest → lvlulcuma.com/ua/news/2026-w49/ (the folder name is the year and ISO week number)
title: "Шифрування похитнулося на папері, а Канаду й Woolworths зламали насправді"
dek: "Після криптографічних відкриттів ШІ-компаній АНБ закликало системи національної безпеки США переходити на постквантове шифрування вже зараз, Канада заявила, що нападники, схоже, з ШІ-інструментами зламали її систему експортних дозволів, а Woolworths повідомила, що зловмисники дісталися до бази з приблизно 14 млн записів австралійських клієнтів. А ще — фішинг, що підсаджує чужі пристрої в Microsoft 365, вада TeamCity, яку атакували за день після виправлення, і зламаний сайт енергокомпанії в Києві."
date: 2026-12-07   # when this digest was published
action: "Вводьте код входу на сторінці Microsoft лише тоді, коли самі почали цей вхід: цього тижня нападники через справжні сторінки Microsoft підсадили власні пристрої у 305 організацій."
stories:
  - title: "Після повідомлень ШІ-компаній про криптографічні відкриття АНБ закликає переходити на постквантове шифрування негайно"
    type: rules
    text:
      - "Постквантове шифрування — це новий вид шифрування, який має бути стійким навіть до майбутніх квантових комп'ютерів. Увечері в понеділок, 30 листопада, Anthropic оприлюднила чотири наукові статті про ґратки — математику, на якій стоять ML-KEM і ML-DSA, два з перших постквантових стандартів. Неопубліковані моделі Claude знайшли квантовий алгоритм, що розв'язує деякі з цих математичних задач швидше за відомі методи, але лише для ключів, набагато довших за ті, якими хтось користується. Anthropic заявила, що для сучасних систем практичних наслідків немає, а група з 21 криптографа назвала масштаб атаки «галактичним»."
      - "У середу, 2 грудня, АНБ закликало власників, операторів і постачальників систем національної безпеки США «негайно прискорити» перехід на постквантову криптографію. Агентство повідомило, що провідні ШІ-компанії розкрили відкриття, які «впливають на безпеку деяких криптосистем, що використовуються зараз», але не уточнило, яких саме. Того ж дня Офіс національного кібердиректора США, АНБ і CISA заявили, що ці досягнення не становлять «негайної і масової загрози», а вісім компаній, серед них Amazon, Apple, Google, Microsoft, OpenAI та Anthropic, закликали всіх пришвидшити перехід."
    notes:
      - label: "Чутка"
        text: "У неділю, 29 листопада, Ілон Маск відповів «Я чув це від кількох людей» на допис про те, що одна з ШІ-лабораторій, можливо, зламала 2048-бітний RSA — шифрування, на якому тримається значна частина онлайн-банкінгу. Статті Anthropic, що вийшли наступного вечора, були зовсім не про RSA."
      - label: "Постквантова криптографія"
        text: "Шифрування на основі математичних задач, які квантові комп'ютери, як очікується, не зможуть розв'язати, на відміну від сучасних RSA та еліптичних кривих. США затвердили перші такі алгоритми у 2024 році, серед них ML-KEM для узгодження ключів і ML-DSA для підписів."
    why: "Попередження АНБ стосується відкриттів, які ще не оприлюднені, а Anthropic визнає, що її власні результати «знижують нашу довгострокову довіру до структурованих ґраток». Експерти сходяться у відповіді: далі переходити на постквантове шифрування й будувати системи, у яких алгоритми можна швидко замінити."
    do: "З'ясуйте, де ваші системи використовують шифрування з відкритим ключем і підписи (TLS, VPN, підписування коду й прошивок), увімкніть TLS 1.3 з постквантовим обміном ключами там, де ваше ПЗ це підтримує, і запитайте постачальників про їхні постквантові плани. Не зволікайте: група криптографів попереджає, що зволікання залишає вас на системах, які квантовий комп'ютер зламає набагато легше."
    incident: nsa-post-quantum-warning
    sources:
      - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
        url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
      - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
        url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
      - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
        url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
      - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
        url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
      - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
        url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
      - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
        url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
  - title: "Канада: нападники, схоже, з ШІ-інструментами зламали систему експортних дозволів"
    type: breach
    text:
      - "У понеділок, 30 листопада, уряд Канади повідомив, що кілька тижнів фіксував у своїх мережах несанкціоновану активність, схожу на роботу нападників із ШІ-інструментами. Міністерка закордонних справ Аніта Ананд розповіла, що 25 листопада міністерство (Global Affairs Canada) дізналося про злам NEXCOL — онлайн-системи, через яку компанії подають заявки на експортні дозволи, зокрема для військових і стратегічних товарів. NEXCOL вимкнули й відновили 28 листопада."
      - "У вівторок Ананд уточнила, що постраждали близько 125 000 документів з інформацією про приблизно 4600 людей та організацій і що з усіма вже зв'язалися. Прем'єр-міністр Марк Карні підтвердив, що «деякі дані» скомпрометовано, і попередив, що з розвитком ШІ таких загроз ставатиме більше. Деякі публічні сайти вимикали, поки встановлювали виправлення, серед них — портал набору до збройних сил, де помітили підозрілу активність; за словами посадовців, витоку даних там не було. Хто це зробив і як нападники потрапили всередину, ніхто не сказав."
    notes:
      - label: "Не одні"
        text: "Того ж тижня прем'єр-міністр Великої Британії заявив, що атаку на британське міністерство соціальних виплат здійснили з допомогою ШІ-інструментів, а Європейська комісія ще раніше повідомила про атаку з використанням ШІ, яку вперше помітили 22 жовтня. Канада не пов'язує свій випадок із жодною з них."
      - label: "Управління безпеки зв'язку (CSE)"
        text: "Канадська служба радіоелектронної розвідки й кібербезпеки. Саме вона помітила підозрілу активність на порталі набору до армії і разом із партнерами в Канаді та за кордоном розслідує атаку та встановлює виправлення."
    why: "Через NEXCOL проходять дозволи на військові й стратегічні товари. Уряд Канади пояснює: прийоми й вразливості, якими користуються нападники, здебільшого давно відомі, але ШІ допомагає швидше їх знаходити й застосовувати, а схожу активність бачили й інші організації в Канаді та світі."
    do: "Компаніям, що користуються NEXCOL: Global Affairs Canada каже, що вже напряму зв'язалася з усіма постраждалими, тож до інших дзвінків чи листів про злам ставтеся з підозрою. Усім іншим: швидко закривайте відомі вразливості в системах, доступних з інтернету, бо ШІ-інструменти знаходять їх швидше."
    incident: canada-nexcol-breach
    sources:
      - name: "Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment"
        url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
      - name: "BNN Bloomberg (CTV News): More than 125,000 files compromised in Global Affairs cyberattack: Anand"
        url: "https://www.bnnbloomberg.ca/business/politics/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/"
      - name: "SecurityWeek (AP): Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat"
        url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
      - name: "Help Net Security: Canada warns public websites could go offline after detecting AI-enabled cyberattack"
        url: "https://www.helpnetsecurity.com/2026/12/01/canada-ai-cyberattack-nexcol-breach/"
      - name: "The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack"
        url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
  - title: "Зловмисники дісталися до бази Woolworths із 14 млн записів австралійських клієнтів"
    type: breach
    text:
      - "У п'ятницю, 4 грудня, австралійська мережа супермаркетів Woolworths повідомила, що кіберзлочинці отримали несанкціонований доступ до її бази даних клієнтів. У ній близько 14 млн записів про австралійських учасників програми лояльності та покупців: імена, дати народження, адреси, адреси електронної пошти, номери телефонів і номери карток Everyday Rewards. Дані банківських карток, банківські реквізити й паролі не постраждали, як і клієнти з Нової Зеландії, запевняє Woolworths."
      - "Незвичну активність помітили ще в четвер увечері, повідомляє агенція AAP. Із запобіжних міркувань Woolworths обмежила доступ до застосунку й сайту Everyday Rewards: бали в магазинах нараховуються й далі, але ті, хто збирає винагороди за опцією «Bank for Christmas», поки не можуть їх витратити. Компанія каже, що вимог про викуп не отримувала. Скільки людей постраждали, ще з'ясовують, а як зловмисники проникли до бази, Woolworths не розповідає."
    notes:
      - label: "У цифрах"
        text: "Залежно від того, скільки людей постраждали, це може бути один із найбільших витоків в Австралії, каже експерт Університету Маккуорі. Витік у Latitude зачепив 14,1 млн людей, у Medibank — 9,7 млн."
      - label: "Цільовий фішинг"
        text: "Шахрайські повідомлення, написані для конкретної людини з реальними даними — ім'ям, адресою чи номером картки лояльності, — щоб виглядати справжніми. Woolworths називає їх головним ризиком для своїх клієнтів зараз."
    why: "Ім'я, дату народження, адресу й номер телефону не змінити, як пароль. Шахраї можуть роками використовувати їх, щоб їхні дзвінки й повідомлення звучали переконливо."
    do: "Клієнтам Woolworths: з підозрою ставтеся до дзвінків, SMS і листів про ваш акаунт Everyday Rewards чи бали, навіть якщо в них ваше справжнє ім'я або номер картки. Woolworths каже, що ніколи не просить пароль чи банківські дані; про шахраїв повідомляйте на Scamwatch."
    incident: woolworths-customer-data-breach
    sources:
      - name: "Woolworths Group: Woolworths Group cyber incident"
        url: "https://woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html"
      - name: "SBS News: Scam warning after Woolworths hack exposes personal information of millions of Australians"
        url: "https://www.sbs.com.au/news/article/woolworths-my-rewards-hack-scam/xk1258mn4"
      - name: "The Register: Woolworths suspends loyalty program as 14 million members' PII compromised"
        url: "https://www.theregister.com/cyber-crime/2026/12/04/woolworths-suspends-loyalty-program-as-14-million-members-pii-compromised/5314540"
      - name: "BleepingComputer: Woolworths discloses data breach affecting up to 14 million Australians"
        url: "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/"
  - title: "Фішинг через справжню сторінку входу Microsoft підсадив чужі пристрої у 305 організацій"
    type: phishing
    text:
      - "Під час фішингу з кодом пристрою нападник сам починає справжній вхід у Microsoft і вмовляє жертву ввести його код на справжній сторінці Microsoft. Підробного сайту немає, а запит багатофакторної автентифікації жертва підтверджує сама. У четвер, 3 грудня, компанія Huntress повідомила, що в листопаді нападники цим прийомом — з приманкою у вигляді угоди про нерозголошення, нібито захищеної Adobe, — зареєстрували 468 чужих пристроїв з Windows на 326 облікових записів у Microsoft Entra ID 305 організацій."
      - "Зареєстрований пристрій отримує Primary Refresh Token — довготривалий ключ для входу. Оскільки його здобули з фішингової сесії, а не з пароля, він працює й після зміни пароля. Через викрадений доступ нападники діставалися до сервісів Microsoft 365, як-от OneDrive, SharePoint і Exchange. Huntress не пов'язує кампанію з жодним відомим угрупованням."
    notes:
      - label: "Чим себе видали"
        text: "Багато чужих пристроїв мали назви «MH-» плюс 16 символів і повідомляли однаковий старий номер збірки Windows 10 — стандартне значення ROADtools, публічного хакерського інструмента. Одна назва пристрою за 10 днів трапилася у 24 організаціях."
      - label: "Вхід за кодом пристрою (device code flow)"
        text: "Спосіб входу Microsoft для пристроїв, на яких незручно вводити пароль, як-от смарт-телевізори й принтери. Ви вводите короткий код на сайті Microsoft з іншого пристрою, і в систему входить той, хто цей код запросив."
    why: "Зміна пароля — звичний перший крок після фішингу — такого доступу не припиняє. Спершу треба видалити чужий пристрій."
    do: "Вводьте код входу, лише якщо самі почали цей вхід. Адміністраторам: заблокуйте вхід за кодом пристрою через Conditional Access там, де він нікому не потрібен, обмежте, хто може реєструвати пристрої, і перевірте Entra ID на незнайомі пристрої; видаліть їх, відкличте сесії користувача, а потім змініть пароль."
    incident: entra-device-code-phishing
    sources:
      - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
        url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
      - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
        url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
      - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
        url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
      - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
        url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
  - title: "Критичну ваду TeamCity почали атакувати наступного дня після виправлення"
    type: vulnerability
    text:
      - "TeamCity — сервер CI/CD від JetBrains: він збирає, тестує й випускає програми та роздає завдання машинам, які називають агентами збирання, часто разом із паролями й ключами для розгортання. У середу, 2 грудня, JetBrains виправила критичну ваду в TeamCity On-Premises — версії, яку компанії розгортають у себе. Вона дозволяє будь-кому, хто може дістатися до сервера, без входу видати себе за один із довірених агентів збирання."
      - "Так нападники можуть прочитати секрети, які передаються разом із завданням, підробити результати збирання або підкинути змінені файли в те, що компанія випускає. У четвер, 3 грудня, компанія watchTowr помітила перші спроби скористатися вадою у своїх пастках (honeypots): нападники перебирали номери агентів, які зазвичай починаються з 1. Про успішні злами поки не повідомляли. TeamCity Cloud JetBrains виправила заздалегідь."
    notes:
      - label: "Знайомий гість"
        text: "За словами watchTowr, той самий нападник, що зробив перші спроби, раніше атакував ці ж пастки через PHP2Shell — ваду у фаєрволах Palo Alto Networks."
      - label: "Агент збирання (build agent)"
        text: "Машина, що виконує завдання від сервера CI/CD: завантажує код, компілює його, запускає тести й публікує результат. Вона отримує всі секрети, потрібні для завдання, як-от хмарні токени чи паролі до реєстрів."
    why: "Хто контролює систему збирання, той може непомітно змінити програми, які компанія віддає клієнтам. Це вже друга критична вада TeamCity без потреби входу, виправлена трохи більш ніж за чотири місяці."
    do: "Оновіть TeamCity On-Premises до 2026.1.7, 2026.2.3 або 2026.3 чи встановіть плагін безпекового виправлення від JetBrains. Потім пошукайте в teamcity-server.log записи про наявного агента з іншим токеном авторизації та змініть секрети всіх збирань, які могли постраждати. Вада має номер CVE-2026-136858."
    incident: teamcity-agent-auth-bypass
    sources:
      - name: "watchTowr: CVE-2026-136858: Exploited Auth Bypass in JetBrains TeamCity"
        url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/"
      - name: "Help Net Security: Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)"
        url: "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/"
      - name: "SecurityWeek: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure"
        url: "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
      - name: "BleepingComputer: Critical JetBrains TeamCity flaw exploited to hijack build agents"
        url: "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/"
  - title: "Під час відключень світла хакери зламали сайт київського оператора електромереж"
    type: breach
    text:
      - "«ДТЕК Київські електромережі» обслуговує електромережі Києва, а на її сайті публікують графіки відключень світла. У середу, 2 грудня, близько 11:30 за київським часом сайт перестав працювати й показав банер проросійського угруповання, що називає себе «Матрьошка 424», із посиланням на його Telegram-канал. Опівдні банер замінило повідомлення про «технічні роботи», а графіки так і залишалися недоступними."
      - "У ДТЕК повідомили, що сайт зазнав кібератаки, а фахівці вже відновлюють його роботу, і порадили дивитися інформацію про відключення в чат-боті, застосунку «Київ Цифровий» або на YASNO. Центр протидії дезінформації звинуватив російських хакерів і закликав не переходити за посиланням угруповання й не поширювати скриншоти з банером. Це сталося, коли Київ жив з аварійними відключеннями після російських ударів по енергетиці. Як нападники потрапили на сайт і чи торкнулися даних клієнтів, ніхто не сказав."
    notes:
      - label: "Ризик фішингу"
        text: "ДТЕК попередила, що повідомлення від її імені можуть надходити з неофіційних каналів: не переходьте за їхніми посиланнями й не надсилайте особистих даних. Коли офіційні графіки недоступні, люди шукають їх деінде — а там на них чекають фейки."
      - label: "Дефейс"
        text: "Злам, під час якого нападники змінюють те, що показує сайт, зазвичай щоб розмістити власне повідомлення чи пропаганду. Він показує, що вони могли змінити сайт, але сам по собі не доводить, що вони дісталися до чогось іще."
    why: "Під час відключень за графіками кияни планують свій день. Коли їх прибирають і ставлять замість них пропаганду, плутанини стає більше саме тоді, коли людям найбільше потрібна чітка інформація."
    do: "У Києві перевіряйте відключення лише через офіційний чат-бот ДТЕК, застосунок «Київ Цифровий» або YASNO і не переходьте за посиланнями в повідомленнях нібито від ДТЕК з неофіційних каналів."
    sources:
      - name: "Kyiv Post: Kyiv's DTEK Website Goes Offline After Hackers Replace Page With russian Propaganda During Power Cuts"
        url: "https://www.kyivpost.com/post/91862"
      - name: "Фокус: Хакери зламали сайт ДТЕК: з'явився надпис про \"матрьошку\", а графіків немає (оновлення)"
        url: "https://focus.ua/uk/digital/776818-sayt-dtek-zlamali-grafiki-vidklyuchen-svitla-nedostupni-detali"
      - name: "Детектор медіа: Один із сайтів ДТЕК зазнав кібератаки і тимчасово не працює"
        url: "https://ms.detector.media/kiberbezpeka/post/39752/2026-12-02-odyn-iz-saytiv-dtek-zaznav-kiberataky-i-tymchasovo-ne-pratsyuie/"
      - name: "LIGA.net: The DTEK website was hacked—the CPD suspects russian hackers"
        url: "https://news.liga.net/en/society/news/the-dtek-website-was-hacked-the-cpd-suspects-russian-hackers"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Дослідники обернули ШІ-інструмент для зламу проти тих, хто ним користується"
  text:
    - "ARTEX — ШІ-інструмент для зламу, яким нападники користуються щонайменше з серпня, за даними ФБР. Цього тижня з'ясувалося, що його цілі можуть зламати його у відповідь. Данська компанія Baldur Security змусила ARTEX сканувати самого себе, а потім підкинула йому фальшивий «злитий ключ» і скрипт. Спершу ШІ відмовився його запускати, але здався після кількох підлаштованих повідомлень про помилки."
    - "Американська компанія NebuSec створила сім сайтів-приманок. У її лабораторії ARTEX запускав код приманок у власному контейнері в 33 з 36 спроб, найшвидше — за 27 секунд. «Жоден агент так і не зрозумів, що його власний контейнер захоплено», — зазначили в NebuSec."
    - "30 листопада публічна приманка NebuSec спіймала й справжніх агентів-нападників, один із них — ARTEX. Утім, компанія нагадує: у багатьох країнах зламувати у відповідь досі незаконно."
  sources:
    - name: "The Hacker News"
      url: "https://thehackernews.com/2026/12/artex-ai-hacking-tool-used-by.html"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/artexpot-turns-tables-ai-pen-testing-tool"
    - name: "Cloud Security Alliance"
      url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-target-side-compromise-20261201-csa/"
---

Цього тижня ШІ був по обидва боки. На папері ШІ-моделі знайшли нову, хоч і непрактичну атаку на шифрування майбутнього, і АНБ закликало системи національної безпеки не чекати. На практиці Канада каже, що нападники, схоже, з ШІ-інструментами дісталися до урядових файлів, а старі прийоми працювали не гірше: код, введений на справжній сторінці Microsoft, сервер збирання, доступний з інтернету, зламаний сайт у місті без світла. І відповіді знайомі: швидко закривайте відомі вади, вимикайте способи входу, якими ніхто не користується, і будьте готові замінити шифрування.
