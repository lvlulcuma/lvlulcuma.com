---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/nsa-post-quantum-warning/
title: "«Галактична» атака на постквантову математику й застереження АНБ не зволікати"
dek: "30 листопада 2026 року Anthropic оприлюднила теоретичну квантову атаку на математику ґраток, на якій стоять ML-KEM і ML-DSA. 2 грудня АНБ, посилаючись на неоприлюднені відкриття ШІ-компаній, закликало системи національної безпеки США негайно переходити на постквантову криптографію, а відомства США заявили, що негайної й масової загрози немає."
type: rules
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-30        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Власники, оператори й постачальники систем національної безпеки США, яких АНБ закликало діяти першими; у довшій перспективі — кожна організація, що покладається на шифрування з відкритим ключем і цифрові підписи. Про атаки жодна організація не повідомляла."
sector: "Криптографія; уряд і системи національної безпеки"
entry: "Зламу не було. ШІ-компанії розкрили уряду США нові криптографічні відкриття. Публічним стало лише одне: теоретична квантова атака, якій потрібен великий квантовий комп'ютер і яка не працює для сучасних розмірів ключів."
impact: "Жодного відомого зламу шифрування, яке використовується зараз. АНБ хоче, щоб системи національної безпеки пришвидшили перехід на постквантову криптографію вже зараз, Anthropic каже, що її результати знижують довгострокову довіру до структурованих ґраток, а які інші відкриття було зроблено, не оприлюднено."
timeline:
  - date: 2026-11-16
    text: "Anthropic уперше ділиться результатами щодо ґраток із кількома членами Групи з розгляду криптографічних інцидентів (CIRG) — нової групи з 21 криптографа, як вона згодом повідомляє."
  - date: 2026-11-29
    text: "Ілон Маск відповідає «Я чув це від кількох людей» на допис в X про те, що одна з ШІ-лабораторій, можливо, зламала 2048-бітний RSA, підсилюючи чутки, які ширилися кілька днів."
  - date: 2026-11-30
    text: "Увечері Anthropic оприлюднює чотири статті про криптографію на ґратках, результати для яких знайшли неопубліковані моделі Claude. Компанія заявляє, що для сучасних систем практичних наслідків немає. Статті не стосуються RSA."
  - date: 2026-12-01
    text: "MIT Technology Review і Fortune передають першу оцінку CIRG: атаці дуже далеко до зламу стандартів NIST, а її масштаб «галактичний»."
  - date: 2026-12-02
    text: "АНБ радить власникам, операторам і постачальникам систем національної безпеки «негайно прискорити» перехід на постквантову криптографію і публікує технічні рекомендації «Immediate Actions to Push Toward Post-Quantum»."
  - date: 2026-12-02
    text: "Офіс національного кібердиректора США, АНБ і CISA заявляють, що останні досягнення ШІ «не становлять негайної і масової загрози» для криптографії."
  - date: 2026-12-02
    text: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI та Oracle у спільній заяві підтримують швидший перехід на постквантові алгоритми NIST. Британський NCSC каже, що його графік переходу не змінюється."
detect:
  - "З'ясуйте, яку криптографію ви вже використовуєте: TLS, VPN, ключі SSH, сертифікати, ключі для підписування коду й прошивок на основі RSA чи еліптичних кривих. Такий перелік — перший крок за АНБ, перед оцінкою ризику й рішенням, що замінювати першим."
  - "Шукайте системи, які не вміють домовлятися про TLS 1.3 чи постквантовий обмін ключами. У рекомендаціях АНБ радить ізолювати те, що не можна оновити, і стежити в трафіку за слабкою криптографією."
  - "Обережно ставтеся до дописів про те, що RSA чи інший алгоритм «зламано», поки дослідники або відомство не оприлюднять подробиць. Цього тижня чутка про RSA виявилася зовсім про іншу математику."
check:
  - "Увімкніть TLS 1.3 з постквантовим обміном ключами, який підтримує ваше ПЗ. Там, де TLS 1.3 немає, АНБ називає тимчасовим рішенням TLS 1.2 з алгоритмами CNSA 1.0."
  - "Запитайте постачальників, коли їхні продукти підтримуватимуть постквантові алгоритми NIST, і вписуйте це в нові закупівлі, як АНБ вимагає від систем національної безпеки щодо CNSA 2.0."
  - "Почніть із того, що згодом змінити найважче: підписів прошивок і апаратних коренів довіри, які, за словами АНБ, після купівлі пристрою оновити важко або неможливо."
  - "Закладайте криптографічну гнучкість (crypto-agility), щоб алгоритми можна було швидко замінити, і використовуйте найвищий стандартизований рівень безпеки, який підтримує застосунок, як радить CIRG."
unknown:
  - "Які саме відкриття ШІ-компанії розкрили уряду США і яких алгоритмів вони стосуються. Ні оголошення АНБ, ні спільна заява їх не називають."
  - "Чи стосується попередження АНБ статей Anthropic про ґратки, чи чогось іншого. Генеральний директор Cloudflare сказав: «Так, нас про дещо поінформували. Так, це серйозно», — але що саме було на брифінгу, не оприлюднено."
  - "Чому технічні рекомендації АНБ, як їх цитує CSO Online, просять позначати еліптичні криві, крім P-384 і P-521, а також EdDSA. Криптограф Філіппо Вальсорда вважає це ознакою того, що криві на кшталт P-256, X25519 і Ed25519 можуть бути слабшими, ніж думали; АНБ цього не стверджувало."
  - "Чи можна вдосконалити нову квантову атаку настільки, щоб вона мала значення. У CIRG очікують, що її скоро покращать, але ключове питання — чи знизить це вартість зламу стандартів NIST."
jobs: [cryptographer, cryptography-engineer, pki-engineer, security-architect, ciso]
topics: [post-quantum-migration, pqc-cryptanalysis, quantum-cryptanalysis, public-key-crypto, crypto-governance, cryptography-basics]
sources:
  - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
  - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
    url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
  - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
    url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
  - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
    url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
  - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
    url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
  - name: "The Quantum Insider: Anthropic Finds Theoretical Quantum Attack on Math Behind U.S. Security Standards"
    url: "https://thequantuminsider.com/2026/11/30/anthropic-finds-theoretical-quantum-attack-on-math-behind-u-s-security-standards/"
  - name: "Breaking Defense: NSA urges ‘immediate’ shift to post-quantum encryption for National Security Systems"
    url: "https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/"
  - name: "The Hacker News: NSA Urges Immediate Post-Quantum Migration After Undisclosed AI Cryptography Discoveries"
    url: "https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html"
  - name: "CSO Online: NSA urges immediate post-quantum shift after AI labs report cryptography breakthroughs"
    url: "https://www.csoonline.com/article/4256210/nsa-urges-immediate-post-quantum-shift-after-ai-labs-report-cryptography-breakthroughs.html"
  - name: "eWeek: NSA Urges Faster Post-Quantum Migration: What Security Teams Can Check"
    url: "https://www.eweek.com/news/nsa-post-quantum-cryptography-migration/"
  - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
    url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
---

Більшість шифрування в інтернеті сьогодні тримається на RSA або еліптичних кривих, які достатньо великий квантовий комп'ютер зможе зламати. Постквантова криптографія замінює їх математикою, з якою квантові комп'ютери, як очікується, не впораються. Перші стандарти, серед них ML-KEM для узгодження ключів і ML-DSA для підписів, побудовані на ґратках, і уряди та технологічні компанії вже їх впроваджують.

Наприкінці листопада в мережі ширилися чутки, що якась ШІ-лабораторія зламала RSA. Те, що Anthropic оприлюднила ввечері 30 листопада, було іншим: чотири статті з математики ґраток, результати для яких знайшли неопубліковані моделі Claude, а головні з них перевірено системою доведень Lean. Головний результат — квантовий алгоритм, що розв'язує деякі математичні задачі, на яких стоять ML-KEM і ML-DSA, швидше за відомі методи, але лише для ключів, значно довших за ті, якими хтось користується. «Для реальних розмірів ключів метод досі значно повільніший за вже наявні», — заявила Anthropic, додавши, що результати «знижують нашу довгострокову довіру до структурованих ґраток».

Група з розгляду криптографічних інцидентів — 21 криптограф, дехто з яких бачив роботу заздалегідь, — погодилася. Щоб так зламати навіть найменші стандартні параметри, знадобилося б значно більше ніж 2¹⁰⁰⁰ квантових операцій: масштаб атаки «галактичний». Група радить і далі переходити на постквантову криптографію, бо зволікання залишає системи на алгоритмах, які квантовий комп'ютер зламає набагато легше.

2 грудня АНБ пішло далі. Воно закликало власників, операторів і постачальників систем національної безпеки США «негайно прискорити» перехід, бо провідні ШІ-компанії розкрили «нещодавні відкриття, що впливають на безпеку деяких криптосистем, які використовуються зараз». Ні компаній, ні алгоритмів агентство не назвало. Того ж дня кіберофіс Білого дому, АНБ і CISA заявили, що ці досягнення не становлять негайної й масової загрози, а вісім великих технологічних компаній закликали всіх пришвидшитися. Для більшості організацій практична відповідь та сама, що й раніше, тільки швидше: знати, де у вас криптографія, вмикати постквантові варіанти там, де вони є, і бути готовими швидко замінити алгоритми.
