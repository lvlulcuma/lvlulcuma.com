---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/canada-nexcol-breach/
title: "Kanadyjski system pozwoleń eksportowych zhakowany przez napastników najpewniej używających AI"
dek: "30 listopada 2026 roku Kanada poinformowała, że napastnicy, najpewniej korzystający z narzędzi AI, od tygodni działali w sieciach rządowych i włamali się do NEXCOL, systemu pozwoleń eksportowych Global Affairs Canada; chodzi o około 125 000 dokumentów o mniej więcej 4600 osobach i organizacjach."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-30        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Global Affairs Canada, kanadyjskie ministerstwo spraw zagranicznych, oraz około 4600 osób i organizacji, których informacje były w systemie NEXCOL. Inne strony rządowe, w tym portal rekrutacyjny Kanadyjskich Sił Zbrojnych, wyłączono dla ostrożności."
sector: "Administracja publiczna (sprawy zagraniczne i kontrola eksportu)"
entry: "Na razie nieznane. Rząd mówi, że aktywność wygląda na dzieło napastników korzystających z narzędzi AI, ale nie podał, przez jaki system czy podatność dostali się do środka."
impact: "Około 125 000 dokumentów z informacjami o mniej więcej 4600 osobach i organizacjach; NEXCOL niedostępny do 28 listopada; niektóre publiczne strony wyłączone na czas instalowania poprawek. Rząd nie podał, jakie informacje zawierają dokumenty."
timeline:
  - date: 2026-11-25
    text: "Global Affairs Canada dowiaduje się o włamaniu do NEXCOL, swojego systemu pozwoleń eksportowych online, po wykryciu nieuprawnionej aktywności w sieciach rządowych."
  - date: 2026-11-28
    text: "NEXCOL, wyłączony na czas wdrażania zabezpieczeń, zostaje w pełni przywrócony."
  - date: 2026-11-30
    text: "Główny dyrektor ds. informacji rządu informuje, że od kilku tygodni w sieciach rządowych wykrywano nieuprawnioną aktywność, najpewniej napastników z narzędziami AI, i że niektóre publiczne strony mogą być wyłączane na czas instalowania poprawek."
  - date: 2026-11-30
    text: "Ministra spraw zagranicznych Anita Anand ujawnia włamanie do NEXCOL i poleca skontaktować się z poszkodowanymi użytkownikami."
  - date: 2026-12-01
    text: "Anand podaje, że chodzi o około 125 000 dokumentów z informacjami o mniej więcej 4600 osobach i organizacjach i że skontaktowano się ze wszystkimi. Premier Mark Carney mówi, że „część danych” została naruszona."
  - date: 2026-12-01
    text: "Minister obrony David McGuinty mówi, że kilka stron, w tym stronę rekrutacyjną wojska, trzeba było tymczasowo zamknąć, a Communications Security Establishment (CSE) prowadzi dochodzenie z partnerami w kraju i za granicą."
  - date: 2026-12-03
    text: "Kanadyjskie Centrum Cyberbezpieczeństwa podaje, że poważne włamanie potwierdził jeden resort, NEXCOL działa normalnie, a portal rekrutacyjny wyłączono dla ostrożności po wykryciu przez CSE podejrzanej aktywności; nie znaleziono tam wycieku danych."
detect:
  - "Obserwuj zautomatyzowane serie działań: kanadyjskie Centrum Cyberbezpieczeństwa mówi, że napastnicy coraz częściej używają narzędzi automatycznych i AI, by łączyć i powtarzać etapy ataku na wielu celach."
  - "W portalach z wnioskami lub pozwoleniami ustaw alert, gdy jedno konto lub jedna sesja pobiera dużo więcej dokumentów niż zwykle."
  - "Jeśli dostajesz powiadomienie o włamaniu do NEXCOL: spodziewaj się phishingu wykorzystującego szczegóły twoich wniosków i potwierdzaj wszelkie prośby przez oficjalne kontakty Global Affairs Canada."
check:
  - "Szybko łataj systemy dostępne z internetu. Rząd Kanady mówi, że większość technik i podatności jest dobrze znana, ale AI pomaga napastnikom szybciej je znajdować i wykorzystywać."
  - "Wiedz, które publiczne strony możesz szybko i bezpiecznie wyłączyć na czas łatania, tak jak zrobiła Kanada."
  - "Prowadź logi tego, kto co czyta i pobiera w systemach z wrażliwymi danymi, żeby szybko powiadomić poszkodowanych. Global Affairs Canada skontaktowało się ze wszystkimi w niecały tydzień od wykrycia włamania."
unknown:
  - "Jak napastnicy dostali się do środka i z jakiej podatności skorzystali."
  - "Jakie informacje zawiera 125 000 dokumentów. Minister obrony nie odpowiedział, czy naruszono dane osobowe Kanadyjczyków."
  - "Kto za tym stoi. Według urzędników trudno ocenić, czy to państwo, czy grupa przestępcza, a wskazanie sprawcy zależy głównie od CSE."
  - "Ile resortów ucierpiało. Centrum Cyberbezpieczeństwa mówi, że poważne włamanie potwierdził jeden, minister obrony mówił o „kilku”."
  - "Kiedy aktywność się zaczęła i jakie dowody wskazują na narzędzia AI."
jobs: [incident-responder, threat-hunter, soc-analyst, vulnerability-analyst, threat-intelligence-analyst]
topics: [ai-enabled-threats, incident-scoping, patch-management, attack-surface-management, data-breach-response]
sources:
  - name: "Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment"
    url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
  - name: "BNN Bloomberg (CTV News): More than 125,000 files compromised in Global Affairs cyberattack: Anand"
    url: "https://www.bnnbloomberg.ca/business/politics/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/"
  - name: "CTV News: Canada targeted in cyberattack, PM Carney says some data compromised"
    url: "https://www.ctvnews.ca/politics/article/canada-targeted-in-cyberattack-pm-carney-says-some-data-compromised/"
  - name: "SecurityWeek (AP): Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat"
    url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
  - name: "Help Net Security: Canada warns public websites could go offline after detecting AI-enabled cyberattack"
    url: "https://www.helpnetsecurity.com/2026/12/01/canada-ai-cyberattack-nexcol-breach/"
  - name: "The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack"
    url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
---

NEXCOL (New Export Controls Online) to strona, przez którą kanadyjskie firmy składają wnioski o pozwolenia na eksport i pośrednictwo w handlu, także towarami wojskowymi i strategicznymi. 25 listopada 2026 roku Global Affairs Canada, kanadyjskie ministerstwo spraw zagranicznych, dowiedziało się, że system został zhakowany. Wyszło to przy okazji szerszego alarmu: nieuprawnionej aktywności w sieciach rządowych, która według rządu wygląda na dzieło napastników korzystających z narzędzi AI.

NEXCOL wyłączono, a 28 listopada znów zaczął działać. 30 listopada rząd ujawnił sprawę. Główny dyrektor ds. informacji powiedział, że aktywność trwała kilka tygodni i że niektóre publiczne strony mogą być wyłączane na czas instalowania poprawek. Tego samego dnia ministra spraw zagranicznych Anita Anand ujawniła włamanie do NEXCOL, a 1 grudnia podała, że chodzi o około 125 000 dokumentów z informacjami o mniej więcej 4600 osobach i organizacjach. Ze wszystkimi się skontaktowano. Premier Mark Carney potwierdził, że „część danych” została naruszona, i powiedział, że wraz z rozwojem AI takich zagrożeń będzie przybywać.

Ucierpiały też inne części administracji. Portal rekrutacyjny Kanadyjskich Sił Zbrojnych wyłączono po tym, jak Communications Security Establishment zauważyło tam podejrzaną aktywność, choć 3 grudnia Kanadyjskie Centrum Cyberbezpieczeństwa podało, że nie znaleziono tam wycieku danych. Minister obrony mówił o „kilku” poszkodowanych resortach, a Centrum Cyberbezpieczeństwa, że poważne włamanie potwierdził na razie tylko jeden.

Rząd nie podał, jak napastnicy dostali się do środka, co zawierają dokumenty ani kto za tym stoi. Reszcie świata tłumaczy, że AI nie tyle wymyśla nowe ataki, ile przyspiesza stare: techniki i podatności są w większości dobrze znane, a AI pomaga napastnikom szybciej je znajdować i wykorzystywać.
