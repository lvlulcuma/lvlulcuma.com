---
# An incident breakdown → lvlulcuma.com/ua/news/incidents/hashicorp-ci-breach/
title: "HashiCorp: захоплені боти викрали секрети збирання, а потім згасла HCP Terraform"
dek: "7 грудня 2026 року HashiCorp повідомила про зловмисну активність у своїх системах безперервної інтеграції, де два GitHub-боти запускали завдання збирання, що пересилали секрети нападникам. 9 грудня компанія виявила несанкціонований доступ у HCP Terraform, своєму хмарному сервісі Terraform, і призупинила його."
type: supply-chain
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-07        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "HashiCorp, компанія IBM, та її клієнти: організації, що користуються HCP Terraform, і всі, хто встановлює Terraform, Vault, Packer, Consul чи інші програми HashiCorp і власні провайдери Terraform від HashiCorp. За словами HashiCorp, злам HCP Terraform не стосується продуктів, які клієнти розгортають у себе."
sector: "Програмне забезпечення (інструменти для хмарної інфраструктури й керування секретами)"
entry: "У системах збирання: два GitHub-боти HashiCorp надсилали гілки із завданнями збирання, що крали секрети, з'ясувала Aikido. Як захопили ці облікові записи, невідомо. У HCP Terraform: поки невідомо."
impact: "Секрети із систем збирання потрапили до нападників. За словами Aikido, серед них, схоже, облікові дані для публікації й підписування релізів, токени для Artifactory, реєстру Terraform, GitHub і сайту для розробників, а також хмарні ключі. HashiCorp не знайшла ні викраденого ключа підписування, ні зміненого релізу. HCP Terraform не працює з 9 грудня, постраждала невелика частина клієнтів."
timeline:
  - date: 2026-12-05
    text: "Aikido: о 13:59 за UTC бот hc-github-team-secure-vault-core надсилає до репозиторію Vault гілку із завданням збирання, яке пересилає вісім секретів на сторонній тунель. Того ж дня з'являються нові гілки — від нього й від другого бота, hashibot-web."
  - date: 2026-12-05
    text: "HashiCorp виявляє ймовірно зловмисну активність у своїх системах безперервної інтеграції (CI)."
  - date: 2026-12-07
    text: "Aikido публікує свій аналіз. HashiCorp публікує бюлетень безпеки HCSEC-2026-64, обмежує випуск нових версій, починає замінювати скомпрометовані облікові дані й ділиться індикаторами компрометації."
  - date: 2026-12-08
    text: "HashiCorp каже, що не знайшла доказів компрометації опублікованих релізів чи крадіжки свого ключа підписування Signore1 і не виявила несанкціонованого підписування релізів з 4 по 8 грудня. Клієнтам радять закріпити версії залежностей Terraform і призупинити автоматичні оновлення."
  - date: 2026-12-09
    text: "HashiCorp повідомляє про несанкціонований доступ усередині HCP Terraform і призупиняє сервіс. Компанія каже, що її релізи на releases.hashicorp.com та в IBM Passport Advantage перевірено й вони справжні."
  - date: 2026-12-11
    text: "HashiCorp повідомляє, що HCP Terraform і далі призупинено на час посилення захисту перед відновленням, а постраждала невелика частина клієнтів, яким повідомили напряму."
attack:
  - tactic: "Початковий доступ"
    id: T1078
    name: "Valid Accounts"
    text: "Використали два власні GitHub-боти HashiCorp, щоб надсилати код до її репозиторіїв. Як отримали ці облікові записи, невідомо."
  - tactic: "Виконання"
    id: T1677
    name: "Poisoned Pipeline Execution"
    text: "Надіслали до 12 репозиторіїв гілки з воркфлоу GitHub Actions і тестовими файлами Go, які запускалися під час push або через пул-реквести й читали секрети, доступні збиранню."
  - tactic: "Витік даних"
    id: T1567.004
    name: "Exfiltration Over Web Service: Exfiltration Over Webhook"
    text: "Надсилали викрадені секрети на адреси webhook.site і тунелі lhr.life."
detect:
  - "Перевірте свої журнали й мережевий трафік на індикатори від HashiCorp: `154.192.25[.]245`, `32.197.127[.]15`, `84.75.40[.]249`, `euploading[.]com` і `app.lhr[.]life`."
  - "У своїй організації на GitHub шукайте в журналі аудиту ботів чи службові облікові записи, які надсилають гілки, відкривають пул-реквести чи запускають воркфлоу не так, як зазвичай, особливо гілки, що з'являються й зникають за лічені хвилини."
  - "Налаштуйте сповіщення, коли машини збирання надсилають дані на webhook.site чи в тунельні сервіси на кшталт lhr.life: звичайним збиранням вони рідко потрібні."
  - "Клієнтам HCP Terraform: перегляньте AWS CloudTrail, Azure Activity Log і Google Cloud Audit Logs на дії з обліковими даними Terraform, які не збігаються з вашими власними запусками."
check:
  - "Закріпіть версії провайдерів Terraform у файлі `.terraform.lock.hcl`, доданому до репозиторію, і беріть програми й провайдери HashiCorp лише з офіційних джерел, як-от реєстр Terraform."
  - "Призупиніть автоматичні оновлення Terraform, його провайдерів та інших програм HashiCorp (Dependabot, Renovate, `terraform init -upgrade`, теги `latest`), доки HashiCorp не завершить розслідування."
  - "Перш ніж переходити на новий реліз HashiCorp, перевірте, чи є для нього відповідний тег, список змін і оголошення. Коли облікові дані для підписування опинилися в чужих руках, самого чинного підпису замало, каже Aikido."
  - "Клієнтам HCP Terraform: складіть перелік облікових даних, що там зберігаються (змінні робочих просторів, набори змінних, стан, токени користувачів, команд і агентів, під'єднані репозиторії), і того, як швидко можна змінити кожне. Якщо HashiCorp підтвердить, що ваші секрети викрали, спершу змініть хмарні облікові дані."
  - "Обмежте, звідки можна користуватися секретами вашого збирання. Власний Vault HashiCorp відмовляв у вході з машин GitHub, і це зупинило частину атаки, каже Aikido."
unknown:
  - "Як нападники захопили два облікові записи ботів."
  - "Як вони потрапили в HCP Terraform і чи пов'язано це зі зламом CI. HashiCorp не сказала."
  - "До чиїх секретів чи стану Terraform у HCP Terraform дісталися, крім «невеликої частини» клієнтів, яким повідомили напряму."
  - "Якими з викрадених облікових даних скористалися і чи всі їх уже замінили. HashiCorp каже, що замінює їх."
  - "Коли HCP Terraform запрацює знову."
  - "Хто за цим стоїть. Жодного угруповання не назвали."
jobs: [devsecops-engineer, cloud-security-engineer, incident-responder, appsec-engineer, threat-intelligence-analyst]
topics: [ci-cd-security, software-supply-chain, secrets-management, supply-chain-attacks, cloud-incident-response, third-party-incidents]
sources:
  - name: "HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)"
    url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844"
  - name: "Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk"
    url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
  - name: "Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access"
    url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
  - name: "BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services"
    url: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
  - name: "Cloud Security Alliance: Exposed Release Credentials: HashiCorp CI Bot Compromise and Signature Trust"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hashicorp-ci-bot-signing-key-theft-2026121/"
  - name: "Techzine: HashiCorp suspends cloud services following cyberattack"
    url: "https://www.techzine.eu/news/security/146488/hashicorp-suspends-cloud-services-following-cyberattack/"
---

HashiCorp, що належить IBM, робить одні з найпоширеніших інструментів для хмарної інфраструктури. Terraform описує сервери, мережі й облікові записи компанії у вигляді коду й створює їх; Vault зберігає й видає секрети, як-от паролі та ключі. Системи безперервної інтеграції (CI) HashiCorp збирають, тестують і публікують ці програми, тож у них є облікові дані, якими публікують і підписують релізи.

5 грудня 2026 року два GitHub-боти HashiCorp почали надсилати гілки до 12 її репозиторіїв, з'ясувала компанія Aikido. У гілках були завдання збирання, які запускалися автоматично й пересилали всі секрети, до яких діставали, на адреси webhook.site і тунелі lhr.life. Автором комітів значилася «Vault Automation» з адресою на ibm.com, але коміти не мали підпису, а більшість гілок видалили за лічені хвилини. За даними Aikido, серед секретів, що вийшли назовні, — облікові дані для публікації й підписування релізів, токени для Artifactory, реєстру Terraform, GitHub і сайту для розробників, а також хмарні ключі. Деякі спроби не вдалися: власний Vault HashiCorp відмовляв у вході з машин GitHub, а GitHub затримав частину підозрілих запусків.

HashiCorp розкрила інцидент 7 грудня й обмежила випуск нових версій. Наступного дня компанія заявила, що не знайшла доказів компрометації опублікованих релізів чи крадіжки свого ключа підписування Signore1 і не виявила несанкціонованого підписування релізів з 4 по 8 грудня. Відтоді вона перевірила свої офіційні релізи, власні провайдери Terraform і плагіни Vault. До кінця розслідування HashiCorp просить клієнтів закріпити версії залежностей Terraform, користуватися офіційними джерелами й не вмикати автоматичних оновлень, бо викраденими обліковими даними для публікації можна випустити підробне оновлення.

9 грудня HashiCorp повідомила про несанкціонований доступ усередині HCP Terraform, свого хмарного сервісу Terraform, і вимкнула його. Компанії зберігають там хмарні облікові дані, змінні й стан Terraform, тож цей сервіс — ласа ціль. HashiCorp не сказала, як нападники потрапили всередину і чи пов'язано це зі зламом CI. 11 грудня сервіс досі був призупинений, а HashiCorp повідомила, що постраждала невелика частина клієнтів, яким уже сказали напряму. Продуктів Vault, Terraform та інших програм HashiCorp, які клієнти розгортають у себе, злам HCP Terraform не стосується, каже компанія.
