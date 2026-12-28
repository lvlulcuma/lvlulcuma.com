---
# A weekly digest → lvlulcuma.com/ua/news/2026-w52/ (the folder name is the year and ISO week number)
title: "Бекдор, що рік ховався в Linux, і хакери, які працювали на Різдво"
dek: "Нападники забрали ключі, які клієнти зберігали в хмарній службі підтримки Ivanti, і читали ними пошту. Google знайшла бекдор, що рік сидів в інструменті Linux. Blackboard вимкнула свою навчальну платформу в усьому світі після зламу. А ще — крадіжка в Coinbase на Різдво, атаки на сервери друку PaperCut, створені за допомогою ШІ, і кібератака на мерію Кракова."
date: 2026-12-28   # when this digest was published
action: "Якщо ви користувалися хмарною службою підтримки Ivanti (ITSM), вважайте вкраденими всі паролі й ключі, які в ній зберігали. Замініть їх, почавши з пошти й систем входу."
stories:
  - title: "Нападники забрали ключі з хмарної служби підтримки Ivanti, а потім читали пошту клієнтів"
    type: accounts
    text:
      - "Ivanti робить програми для ІТ-відділів. Її хмарний сервіс ITSM веде службу підтримки компаній: заявки, запити й переліки пристроїв. Для цього клієнти під'єднують його до інших своїх систем і зберігають у ньому потрібні паролі та ключі. 17 грудня Ivanti помітила підозрілу активність. З'ясувалося, що хтось дістався до бази даних, де ці облікові дані зберігаються. До 21 грудня компанія вимкнула всю хмару ITSM і не назвала дати, коли її відновить."
      - "22 грудня Microsoft розповіла, що було далі. Нападників вона називає Storm-3429. З 18 грудня вони входили в хмарні облікові записи клієнтів у Microsoft за допомогою вкрадених ключів застосунків. Вони переглядали списки користувачів, груп і ролей адміністраторів. А ще додавали власні ключі до інших застосунків, щоб мати шлях назад. Потім вони шукали в поштових скриньках паролі. Microsoft вважає, що роботу виконував фреймворк для зламу на основі ШІ. За словами Ivanti, про спроби повідомили сотні клієнтів."
    notes:
      - label: "Що шукали"
        text: "Microsoft опублікувала запит, яким нападники шукали в пошті: «password», «secret», «vpn», «sql», «connection string», «api key» і «passwd»."
      - label: "Секрет застосунку (client secret)"
        text: "Пароль не для людини, а для програми. Застосунок входить із ним сам, тож ніхто не бачить запиту на вхід і не вводить код другого кроку."
    why: "Служба підтримки під'єднана майже до всього, тому з часом тримає ключі майже до всього. А ключі застосунків обходять другий крок входу, який захищає облікові записи людей."
    do: "Клієнтам Ivanti: замініть усі облікові дані, які зберігали в її хмарі, починаючи з пошти й систем керування доступом. Ivanti не може зробити це за вас. Потім перегляньте журнали входів цих застосунків з 17 грудня і пошукайте ключі, яких ніхто з вашої команди не додавав."
    incident: ivanti-itsm-cloud-breach
    sources:
      - name: "Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
      - name: "CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools"
        url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
      - name: "CSO Online: Ivanti takes ITSM cloud service offline, urges customers to rotate credentials"
        url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customers-to-rotate-credentials.html"
  - title: "Бекдор рік сидів в інструменті Linux, поки його не знайшла Google"
    type: supply-chain
    text:
      - "Anacron — невеликий інструмент Linux, який запускає регулярні завдання, як-от щоденне прибирання, навіть на комп'ютерах, що не працюють постійно. 24 грудня команда безпеки Google розповіла про бекдор у версії anacron для Debian. Код з'явився в грудні 2025 року під виглядом нової функції, яка перевіряє завдання перед запуском. Один учасник проєкту попросив про цю функцію у звіті про помилку, а потім сам написав для неї код."
      - "Бекдор запускає один певний файл від імені root — облікового запису з повним контролем. Файл має важити рівно 4 КБ, лежати в теці /tmp під назвою, що залежить від часу, і збігатися з прихованим відбитком. Тож нападникові спершу потрібен спосіб покласти файл на комп'ютер. Код потрапив у тестові гілки Debian (testing і unstable), у Kali Linux та Ubuntu 26.10. Debian прибрала його 24 грудня. Хто за цим стоїть, ніхто не сказав, а про атаки не повідомляли."
    notes:
      - label: "Схованка"
        text: "Секретний відбиток не був записаний у коді прямо. Він ховався в повідомленні про помилку, закодований у Base64 — поширений спосіб перетворити дані на літери."
      - label: "Бекдор"
        text: "Прихований вхід у систему, що оминає звичайні перевірки. Хто знає секрет, той ним користується, а решта його навіть не бачить."
    why: "Як і бекдор у xz 2024 року, його впіймали до того, як він потрапив у стабільні випуски, на яких працює більшість серверів. Але цілий рік він лежав у відкритому коді, який міг прочитати будь-хто."
    do: "У Debian testing, Kali чи Ubuntu 26.10 виконайте `apt-cache policy anacron`. Бекдор є у версіях від 2.3-46 до 2.3-53. Оновіться до 2.3-53.1, а в Ubuntu 26.10 — до 2.3-50ubuntu1.1. Вразливість має номер CVE-2026-159651."
    incident: anacron-debian-backdoor
    sources:
      - name: "oss-security: backdoor in upstream anacron since Dec 2025"
        url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
      - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
        url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
      - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
        url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - title: "Blackboard вимкнула свою навчальну платформу в усьому світі після зламу"
    type: breach
    text:
      - "Blackboard веде онлайн-класи для шкіл і університетів: сторінки курсів, домашні завдання й тести. О 04:47 за східним часом США 26 грудня компанія повідомила, що розслідує інцидент безпеки. Про всяк випадок вона вимкнула платформу в усіх регіонах. Університети від США до Бельгії та Гонконгу втратили доступ."
      - "27 грудня Blackboard уперше заговорила про «несанкціонований доступ». За її словами, напряму постраждала лише окрема невелика група клієнтів. Як нападник потрапив усередину і чи забрав дані, компанія не каже. Відновлення почалося того ж вечора, і Blackboard очікувала, що воно триватиме від 24 до 36 годин. Деяким закладам спершу треба змінити налаштування, щоб доступ повернули."
    notes:
      - label: "Невдалий час"
        text: "Іспити в Антверпенському університеті починаються 4 січня. KU Leuven виклав матеріали курсів і записи лекцій у тимчасовий архів."
      - label: "Єдиний вхід (SAML)"
        text: "Один шкільний логін для багатьох сервісів. Система входу закладу ручається за вас підписаним повідомленням. Виправлення Blackboard приносить раніше оновлення, що стосується цих підписів."
    why: "Одна платформа тримає навчання сотень університетів, тож один злам зупинив їх усіх просто перед іспитами. А студенти — легка мішень для фальшивих повідомлень «Blackboard знову працює»."
    do: "Студентам і викладачам: не входьте й не змінюйте пароль за посиланням у листі про збій. KU Leuven каже, що ні він, ні Blackboard про таке не просять. ІТ-командам: перед увімкненням прочитайте нотатки Blackboard про зміни в SAML."
    incident: blackboard-lms-shutdown
    sources:
      - name: "Blackboard: Blackboard LMS Service Interruption - Global"
        url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
      - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
        url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
      - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
        url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
  - title: "Coinbase каже, що на Різдво злодії через помилку забрали частину її власних грошей"
    type: breach
    text:
      - "Coinbase — одна з найбільших криптобірж у США. 25 грудня її директор із безпеки Jeff Lunglhofer написав, що хтось скористався «помилкою в обробці депозитів». За його словами, злодії забрали «невелику суму наших корпоративних коштів». Coinbase каже, що гроші клієнтів не постраждали, а помилку виправлено. Компанія розшукує винних."
      - "Відстежувачі блокчейну розповідають про більшу суму. Lookonchain пов'язала 40 гаманців із виведенням приблизно $85,6 млн. Гроші обміняли на 42 454 ether і 18,68 млн DAI. Coinbase цієї суми не підтвердила, як і того, що це виведення пов'язане з помилкою. Як саме працювала помилка, вона теж не пояснила."
    notes:
      - label: "У цифрах"
        text: "Якщо відстежувачі мають рацію, втрата більша за операційний прибуток Coinbase за третій квартал — $61,7 млн."
      - label: "Стейблкоїн"
        text: "Криптовалюта, яка має коштувати один долар США, як-от USDC чи DAI. За даними одного з відстежувачів, більшість грошей пройшла через USDC."
    why: "Біржа створена, щоб швидко переказувати гроші. Тож помилка в тому, як вона рахує депозити, за кілька годин перетворюється на справжні втрати."
    do: "Клієнтам Coinbase: ігноруйте повідомлення про крадіжку, які просять перевести криптовалюту чи підтвердити обліковий запис. Шахраї люблять користуватися такими новинами."
    sources:
      - name: "Fox Business: Hackers exploit Coinbase platform bug to steal 'small amount' of corporate cash, exchange says"
        url: "https://www.foxbusiness.com/technology/hackers-exploit-coinbase-platform-bug-steal-small-amount-corporate-cash-exchange-says"
      - name: "Yahoo Finance (BeInCrypto): Coinbase Hacked on Christmas Day, Loss Could Exceed Q3 Profit"
        url: "https://finance.yahoo.com/markets/crypto/articles/coinbase-hacked-christmas-day-loss-160237940.html"
      - name: "Benzinga: Coinbase Calls Christmas Day Hack 'Small' as Blockchain Trackers Flag More Than $86 Million in Withdrawals"
        url: "https://benzinga.com/crypto/cryptocurrency/26/12/64442211/coinbase-calls-christmas-day-hack-small-as-blockchain-trackers-flag-more-than-86-million-in-withdrawals"
  - title: "PaperCut попереджає про атаки на сервери друку, створені за допомогою ШІ і приурочені до свят"
    type: vulnerability
    text:
      - "PaperCut робить програми, які керують друком у школах і офісах. Її сервери NG і MF стежать, хто що друкує. 24 грудня компанія попередила, що нападники зламують сервери PaperCut, до яких можна дістатися з інтернету. Вона називає це «складними багатокроковими атаками, згенерованими ШІ», які поєднують кілька вад. За словами PaperCut, активність помітили дослідники безпеки Anthropic. За допомогою Claude, ШІ-моделі Anthropic, вони знайшли ймовірні експлойти й відтворили їх."
      - "Виправлення має вийти 28 грудня о 23:00 UTC, у версіях 26.0.8 і 25.0.15. Усі клієнти отримають його одночасно. Версії 24 і старші виправлень не отримають, тож їх треба оновити до версії 26. PaperCut не назвала вад і не сказала, скільки серверів зламано. До виправлення вона радить заблокувати весь трафік з інтернету до сервера."
    notes:
      - label: "Вибір часу"
        text: "PaperCut вважає, що атаку «навмисно приурочили до цієї пори року, щоб скористатися нестачею персоналу»."
      - label: "Ланцюжок експлойтів"
        text: "Кілька вад, використаних одна за одною. Кожна окремо може робити небагато, але разом вони віддають цілий сервер."
    why: "Про сервери друку легко забути, але вони стоять усередині мережі й часто з'єднані з каталогом працівників. PaperCut також попереджає, що боти перетворюють опубліковане виправлення на робочу атаку за 24–48 годин."
    do: "Якщо у вас PaperCut NG чи MF, заблокуйте зараз вхідний трафік з інтернету до сервера або сховайте його за VPN. Встановіть 26.0.8 чи 25.0.15, щойно вони вийдуть. Пошукайте облікові записи адміністраторів, яких ніхто не впізнає."
    incident: papercut-ai-built-attacks
    sources:
      - name: "PaperCut: Advance notice: PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
        url: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
      - name: "Cloud Security Alliance: PaperCut Again: AI Exploit Chains and the Offline-Until-Patched Decision"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-papercut-second-ai-exploit-wave-20261226-c/"
  - title: "Кібератака вимкнула більшість міських послуг Кракова на Різдво"
    type: breach
    text:
      - "Краків — друге за величиною місто Польщі. 23 і 24 грудня нападники проникли в ІТ-системи мерії. Місто відключило свою мережу від інтернету, погодивши це з CSIRT NASK — однією з національних команд реагування Польщі. Більшість онлайн-послуг для мешканців зупинилася. Мерія не могла видавати документи, приймати оплату в касах чи відповідати на листи й дзвінки. У застосунку mKraków не можна було оплатити паркування чи купити проїзний."
      - "Поки що, за словами міста, зашифрованих чи масово знищених даних не знайшли. Більшість систем справні, але залишаються вимкненими про всяк випадок. Місто співпрацює з поліцією, зокрема з її бюро боротьби з кіберзлочинністю (CBZC). Створено кризовий штаб. Місто ще перевіряє, чи не витекли персональні дані. 27 грудня воно не могло сказати, коли все запрацює."
    notes:
      - label: "Обхідний шлях"
        text: "Проїзні, куплені в застосунку, залишаються чинними. З 28 грудня під час перевірки квитків достатньо підтвердження покупки."
      - label: "CSIRT"
        text: "Команда реагування на комп'ютерні інциденти. У Польщі їх три національних; CSIRT NASK працює, серед іншого, з органами місцевого самоврядування."
    why: "Мерії зберігають найособистіші записи про мешканців, а піти до іншої мерії люди не можуть. Вимкнення всього обмежує шкоду, але й зупиняє щоденне життя — від паркування до довідок."
    do: "Мешканцям Кракова: приходьте до мерії лише в нагальних справах, як просить місто. Обережно з дзвінками, СМС і листами, які згадують атаку й просять дані чи гроші."
    incident: krakow-city-hall-cyberattack
    sources:
      - name: "Kraków.pl: Cyberatak na Urząd Miasta Krakowa"
        url: "https://krakow.pl/aktualnosci/351190,29,komunikat,cyberatak_na_urzad_miasta_krakowa___informacje_o_funkcjonowaniu_urzedu_od_28_grudnia_i_dostepnosci_uslug_miejskich.html"
      - name: "RMF24: Cyberatak w Krakowie. Urząd miasta został odłączony od internetu, usługi nie działają"
        url: "https://www.rmf24.pl/regiony/krakow/news-cyberatak-w-krakowie-urzad-miasta-zostal-odlaczony-od-intern,nIdn,1031854"
      - name: "Gazeta Krakowska: Cyberatak w Krakowie. Część usług aplikacji mKraków wciąż jest niedostępna. Urzędnicy zwrócili się z apelem do mieszkańców"
        url: "https://gazetakrakowska.pl/cyberatak-na-urzad-miasta-krakowa-trzy-dni-po-incydencie-czesc-uslug-aplikacji-mkrakow-wciaz-jest-niedostepna/ar/c1p2-29639863"
      - name: "Onet: Cyberatak na Urząd Miasta Krakowa. Mieszkańcy bez dostępu do usług online"
        url: "https://wiadomosci.onet.pl/kraj/cyberatak-na-urzad-miasta-krakowa-mieszkancy-bez-dostepu-do-uslug-online/tw0f8fx"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Одне слово в записі домену — і всі картинки на X зникли"
  text:
    - "22 грудня на X перестали завантажуватися фото й відео. Дописи були на місці, а замість зображень — порожнеча."
    - "Імовірна причина — один статус домену twimg.com, з якого X роздає фото й відео. З 18:07 до 19:08 UTC записи домену показували «clientHold». Домен на утриманні випадає з адресної книги інтернету."
    - "Статуси, що починаються з «client», ставлять через реєстратора домену — тут це CSC. Ні X, ні CSC не пояснили, чому так сталося. Одне слово в одному записі — і один із найбільших сайтів світу лишився без картинок."
  sources:
    - name: "The Cyber Sec Guru"
      url: "https://thecybersecguru.com/analysis/x-images-not-loading-twimg-clienthold/"
    - name: "Pasquale Pillitteri"
      url: "https://pasqualepillitteri.it/en/news/45430/x-down-twimg-registrar-block"
    - name: "Tom's Guide"
      url: "https://www.tomsguide.com/news/live/x-outage-december-22-2026"
---

Цього тижня атаки йшли через те, чому люди довіряють і на що рідко дивляться: ключі в службі підтримки, маленький інструмент Linux, сервер друку. Кілька з них припали на свята, коли пильнувало менше людей. Тож знайте, що зберігають ваші інструменти, що доступне з інтернету і хто відповість на тривогу 25 грудня.
