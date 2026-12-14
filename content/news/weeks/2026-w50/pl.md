---
# A weekly digest → lvlulcuma.com/pl/news/2026-w50/ (the folder name is the year and ISO week number)
title: "Jedno żądanie i serwer przejęty, a na granicy „tryb boga”"
dek: "Przez NemesIIS, lukę załataną w comiesięcznym Patch Tuesday Microsoftu, napastnicy zaatakowali tysiące serwerów Microsoft IIS, HashiCorp podaje, że intruzi wykradli sekrety z jej systemów kompilacji, a potem dostali się do chmury HCP Terraform, a ataki wyłączyły strony z zasiłkami dla bezrobotnych w kilku stanach USA. Do tego paszporty członków rodzin królewskich i prezesów odsłonięte przez luki w systemach granicznych sześciu krajów, dane 5 mln klientów Australia Post i policja, która wyłączyła gang ransomware Chaos."
date: 2026-12-14   # when this digest was published
action: "Zainstaluj aktualizację .NET Framework z 8 grudnia na każdym serwerze Windows z IIS i ASP.NET i uruchom go ponownie; jeśli serwer był w internecie bez poprawki, sprawdź, czy nie ma w nim intruzów, i zmień jego klucze maszynowe."
stories:
  - title: "Jedno żądanie przejmuje serwery Microsoft IIS, a napastnicy w kilka dni zaatakowali tysiące"
    type: vulnerability
    text:
      - "IIS to serwer WWW Microsoftu, a ASP.NET to framework, na którym zbudowano wiele stron i aplikacji biznesowych pod Windows. We wtorek, 8 grudnia, Microsoft załatał NemesIIS, lukę w tym, jak ASP.NET na starszym .NET Framework kompiluje strony: jedno spreparowane żądanie, bez logowania, pozwala napastnikowi uruchomić kod na serwerze. Znalazł ją Adam Kues z Searchlight Cyber z pomocą modeli OpenAI i zgłosił 2 grudnia. Według Searchlight zaatakować da się nawet IIS z ASP.NET w ustawieniach domyślnych."
      - "Ataki ruszyły kilka godzin po poprawce, późnym wieczorem 8 grudnia, a następnego dnia były już masowe. Do 12 grudnia firma Huntress widziała ataki na co najmniej 3395 serwerów w około 3066 organizacjach. Na prawie jednej trzeciej z nich napastnicy poszli dalej: zainstalowali koparki kryptowalut i webshelle, dodali ukryte konta administratorów i wykradli zapisane poświadczenia oraz klucze maszynowe serwerów. 12 grudnia Huntress zauważyła ransomware na kilku serwerach, głównie na starym Windows Server 2012 R2, dla którego poprawki nie ma."
    notes:
      - label: "W liczbach"
        text: "Wyszukiwanie w Shodanie, które przeprowadził badacz Kevin Beaumont, pokazało ponad 3,5 mln serwerów IIS w internecie. Nazwał on NemesIIS „pierwszą prawdziwą i poważną podatnością znalezioną z pomocą AI”."
      - label: "Klucz maszynowy (machineKey)"
        text: "Para tajnych kluczy, którymi strona w ASP.NET podpisuje i szyfruje dane wysyłane do przeglądarek. Z wykradzionym kluczem napastnik może podrobić dane, którym serwer ufa, i znów uruchomić kod, nawet po poprawce."
    why: "Na IIS działa duża część stron firm i instytucji publicznych, a napastnicy zamienili poprawkę w atak w ciągu kilku godzin. Aktualizacja zamyka lukę, ale nie usuwa kogoś, kto już jest w środku, a wykradzione klucze maszynowe działają i po niej."
    do: "Zainstaluj aktualizację .NET Framework z 8 grudnia i uruchom serwer ponownie (restart samego IIS nie wystarczy), a także awaryjną poprawkę Microsoftu z 10 grudnia na drugą atakowaną lukę w IIS, CVE-2026-105519. Jeśli serwer był w internecie bez poprawki, uznaj go za przejęty: poszukaj nowych kont administratorów i zaplanowanych zadań, a potem zmień jego klucze maszynowe i zapisane hasła. NemesIIS to CVE-2026-142748."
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
  - title: "Intruzi wykradli sekrety z systemów kompilacji HashiCorp, a potem weszli do jej chmury HCP Terraform"
    type: supply-chain
    text:
      - "HashiCorp, należąca do IBM, tworzy Terraform i Vault, narzędzia, którymi wiele firm buduje infrastrukturę chmurową i strzeże jej sekretów. W poniedziałek, 7 grudnia, firma podała, że 5 grudnia wykryła prawdopodobnie złośliwą aktywność w swoich systemach ciągłej integracji (CI), i ograniczyła wydawanie nowych wersji. Firma Aikido ustaliła, że dwa boty HashiCorp na GitHubie wypchnęły gałęzie do 12 jej repozytoriów, z zadaniami kompilacji, które wysyłały napastnikom sekrety systemów kompilacji. Według Aikido są wśród nich najpewniej poświadczenia do publikowania i podpisywania wydań."
      - "HashiCorp twierdzi, że nie znalazła śladów kradzieży swojego klucza do podpisywania wydań ani zmian w żadnym opublikowanym wydaniu. Ale w środę, 9 grudnia, firma podała, że doszło też do nieuprawnionego dostępu w HCP Terraform, jej usłudze Terraform w chmurze, i całkowicie ją wyłączyła. Dotknęło to „niewielkiej części” klientów, których powiadomiono bezpośrednio, a 11 grudnia usługa wciąż nie działała. HashiCorp nie podała, jak intruzi weszli do środka ani czy oba włamania są ze sobą powiązane. Produktów instalowanych samodzielnie u klientów to nie dotyczy."
    notes:
      - label: "Przebranie"
        text: "Jako autora fałszywych commitów podano „Vault Automation” z adresem w domenie ibm.com, ale commity nie były podpisane, a większość gałęzi usunięto w ciągu kilku minut, podaje Aikido."
      - label: "Podpisywanie wydań"
        text: "Producent podpisuje każde wydanie tajnym kluczem, żeby twój komputer mógł sprawdzić, że naprawdę pochodzi od niego. Kto ma ten klucz albo usługę, która go używa, może sprawić, że i fałszywa aktualizacja przejdzie kontrolę."
    why: "Terraform i Vault to serce chmur wielu firm. Wykradzione poświadczenia do publikowania i podpisywania mogłyby pozwolić napastnikom wydać fałszywą aktualizację, która wygląda na prawdziwą, dlatego HashiCorp radzi na razie nie instalować nowych wersji automatycznie."
    do: "Przypnij wersje providerów Terraform w plikach blokad (lock), pobieraj oprogramowanie HashiCorp tylko z oficjalnych źródeł i, jak radzi HashiCorp, wstrzymaj automatyczne aktualizacje Terraform, jego providerów i innych narzędzi HashiCorp do końca dochodzenia. Klienci HCP Terraform: spiszcie poświadczenia chmurowe i tokeny tam przechowywane, żeby dało się je szybko zmienić, i obserwujcie logi audytowe swojej chmury."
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
  - title: "Ataki na systemy zasiłków dla bezrobotnych w USA wyłączyły strony w kilku stanach"
    type: breach
    text:
      - "Każdy stan USA ma własny system ubezpieczenia na wypadek bezrobocia, w którym osoby tracące pracę składają wnioski o zasiłek. Od piątku, 4 grudnia, w ciągu sześciu dni ataki uderzyły w takie systemy w co najmniej 17 stanach, powiedział agencji AP urzędnik, a co najmniej siedem stanów wyłączyło swoje portale. Urzędnik nazwał je atakami z użyciem AI, ale nikt nie wyjaśnił, jak tej AI użyto. W środę wieczorem, 9 grudnia, AP znalazła niedziałające strony w dziewięciu stanach, m.in. w Kansas, Maryland, New Jersey, Teksasie i Wisconsin, choć nie wiadomo, czy każda awaria była atakiem."
      - "Stan New Jersey podaje, że wyłączył swój system zasiłków i powiązane systemy 2 grudnia po nietypowej aktywności na serwerach pojedynczego logowania. Zabezpieczenia zatrzymały kilka prób wyeksportowania danych wnioskodawców, ale dane osobowe 112 osób zostały naruszone. W Karolinie Południowej ktoś pobrał imiona i nazwiska, ostatnie cztery cyfry numerów ubezpieczenia społecznego i kwartalne zarobki około 2400 pracowników z systemu, w którym pracodawcy zgłaszają wynagrodzenia. Departament Pracy mówi o toczącym się śledztwie karnym; nikt nie wskazał, kto stoi za atakami."
    notes:
      - label: "Oznaki oszustw"
        text: "Stany zauważyły skoki liczby wniosków składanych w imieniu zmarłych i nietypowo wiele zmian adresów e-mail i danych bankowych wnioskodawców, powiedział AP urzędnik. Zmienione dane bankowe oznaczają, że zasiłek trafia do kogoś innego."
      - label: "Pojedyncze logowanie (SSO)"
        text: "Jedno logowanie, które otwiera kilka powiązanych systemów. Oszczędza żonglowania hasłami, ale czyni serwery logowania cennym łupem: kto przez nie przejdzie, dostaje się do wszystkiego, co za nimi."
    why: "Zasiłek dla bezrobotnych to koło ratunkowe dla ludzi, którzy właśnie stracili pracę, a te systemy przechowują numery ubezpieczenia społecznego i dane bankowe. Wyłączone portale chronią dane, ale opóźniają pomoc dla tych, którzy jej potrzebują."
    do: "Jeśli pobierasz zasiłek dla bezrobotnych w USA, korzystaj tylko z oficjalnej strony lub infolinii swojego stanu i sprawdź, czy adres e-mail i dane bankowe we wniosku się nie zmieniły. New Jersey wyjaśnia poszkodowanym, jak zamrozić historię kredytową i ją monitorować."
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
  - title: "Badacz znalazł „tryb boga” w systemach granicznych sześciu krajów, odsłaniając miliony danych paszportowych i wizowych"
    type: breach
    text:
      - "W czwartek, 10 grudnia, na konferencji Black Hat Europe w Londynie amerykański badacz Eaton Zveare pokazał, jak luki w systemach imigracyjnych Nigerii, Etiopii, Fidżi, Sri Lanki, Zambii i Ghany wpuszczały go do środka bez konta. Luki tkwiły w kodzie stron logowania. Zależnie od kraju mógł czytać wnioski paszportowe i wizowe, zatwierdzać lub odrzucać wizy i przeglądać listy obserwacyjne. Żeby pokazać, że to nie teoria, opublikował zamazane zdjęcia paszportów i wiz znanych podróżnych, m.in. księcia Harry'ego, Billa Gatesa i Sama Altmana."
      - "Luki zgłaszał od końca 2025 roku i mówi, że wszystkie są już naprawione. Nigeryjska służba imigracyjna przyznała, że cyberatak dotknął jej systemu kontroli granicznej w 2025 roku, w czasie aktualizacji i prac serwisowych, a minister spraw wewnętrznych powiedział ARISE News: „To było włamanie”. Zveare znalazł też ślady, że ktoś był tam wcześniej: ktoś skłonił asystenta AI w nigeryjskim systemie granicznym do wydania danych wizowych, a nieznany intruz podmienił logo w systemie deportacji Sri Lanki. Rząd Wielkiej Brytanii mówi, że pilnie bada możliwy wyciek danych obywateli brytyjskich."
    notes:
      - label: "Najdziwniejsze"
        text: "Dane paszportowe Billa Gatesa znalazły się w systemach trzech z sześciu krajów. OpenAI podaje, że Sam Altman wymienił już paszport, z którym w 2023 roku pojechał do Nigerii."
      - label: "Błędna kontrola dostępu"
        text: "Gdy system porządnie nie sprawdza, kto może co oglądać lub zmieniać. Tutaj kontrole działały na stronie w przeglądarce samego odwiedzającego, którą każdy może zmienić, a nie na serwerze."
    why: "Skany paszportów, plany podróży i listy obserwacyjne to dokładnie to, czego szukają szpiedzy i oszuści, a nie da się ich zmienić jak hasła. Zveare ostrzega, że zagraniczne wywiady niemal na pewno znalazły te same dziury."
    do: "Jeśli twój wniosek o wizę lub paszport w jednym z tych sześciu krajów trafił do ich systemu online, spodziewaj się phishingu z prawdziwymi danymi o twoich podróżach. Twórcy takich systemów: sprawdzajcie każde żądanie na serwerze, nigdy tylko w przeglądarce, i nie wystawiajcie paneli administracyjnych do otwartego internetu."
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
  - title: "Australia Post: intruzi dotarli do danych 5 milionów klientów i 335 tysięcy pracowników"
    type: breach
    text:
      - "We wtorek, 8 grudnia, Australia Post podała, że w piątek, 4 grudnia, wykryła nieuprawniony dostęp do danych klientów i pracowników. W przypadku klientów, około 5 mln osób, chodzi o imiona i nazwiska, adresy i adresy e-mail, podaje firma. W przypadku około 335 000 obecnych i byłych pracowników także o daty urodzenia, numery telefonów, a czasem o pensję i nazwę funduszu emerytalnego. Danych bankowych i kart, numerów podatkowych ani dokumentów tożsamości to nie objęło, a doręczenia działają normalnie."
      - "Tego samego dnia Woolworths, zaatakowana tydzień wcześniej, wyłączyła zakupy online, gdy zauważyła możliwą działalność przestępców w kolejnych swoich systemach. W poniedziałek, 14 grudnia (czasu australijskiego), ABC podała, że na tym samym forum przestępczym, gdzie sprzedawane są dane Woolworths, sprzedawca oferuje coś, co nazywa danymi Australia Post, i że próbka sprawdzona przez ABC jest prawdziwa. Australia Post mówi, że bada sprawę razem z władzami, i wciąż nie podała, jak intruzi dostali się do środka."
    notes:
      - label: "Cena"
        text: "Sprzedawca chce 15 000 dolarów amerykańskich za cały zbiór i twierdzi, że zawiera on 6 781 247 unikalnych adresów e-mail. Dane Woolworths wyceniono na tym samym forum na 100–200 tysięcy dolarów amerykańskich."
      - label: "Superannuation"
        text: "Australijskie pracownicze oszczędności emerytalne: pracodawcy wpłacają część zarobków każdego pracownika do funduszu (super fund). Według Australia Post część rekordów pracowników zawiera pensję i nazwę tego funduszu."
    why: "Imiona, adresy domowe i adresy e-mail to wszystko, czego oszuści potrzebują do przekonujących fałszywych wiadomości o paczkach, a wyciek trafił w przedświąteczny szczyt przesyłek."
    do: "Klienci Australia Post: traktujcie SMS-y i e-maile o doręczeniach z linkami jako podejrzane, sprawdzajcie paczki tylko w oficjalnej aplikacji lub na stronie i nigdy nie podawajcie haseł, kodów ani danych bankowych. Oszustwa zgłaszajcie do Scamwatch; IDCARE (1800 595 160) pomaga osobom, którym wykradziono dane."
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
  - title: "Policja wyłączyła gang ransomware Chaos, działający wcześniej jako Royal i BlackSuit"
    type: takedown
    text:
      - "Gangi ransomware często zmieniają nazwę, gdy policja lub badacze wpadną im na trop. We wtorek, 8 grudnia, prokuratura w Oldenburgu i policja kryminalna Dolnej Saksonii (LKA) w Niemczech podały, że międzynarodowa operacja wyłączyła infrastrukturę Chaos, gangu, który pojawił się na początku 2025 roku. Śledczy mówią, że to ta sama grupa, która działała jako Royal, a potem jako BlackSuit; serwery BlackSuit ten sam niemiecki zespół wyłączył w lipcu 2025 roku. W operacjach w kwietniu i listopadzie policja przejęła strony gangu w dark webie do publikowania wykradzionych danych i wymuszeń, na których wisi teraz baner o zajęciu."
      - "W Ukrainie cyberpolicja zatrzymała czterech podejrzanych w wieku od 24 do 34 lat, a co najmniej trzech kolejnych zidentyfikowano, ale pozostają poza zasięgiem. To te same zatrzymania, które Ukraina i FBI ogłosiły w listopadzie w sprawie grupy dzwoniącej do pracowników jako „wsparcie IT”, która dostała ponad 40,5 mln dolarów okupu. Niemieccy śledczy łączą grupę z ponad 670 ofiarami na świecie, w tym 40 w Niemczech, żądaniami okupu na ponad 500 mln dolarów i szkodami szacowanymi na około 370 mln dolarów."
    notes:
      - label: "Ostrzeżenie"
        text: "„Kto sądzi, że po likwidacji może po prostu działać dalej pod nową nazwą, nie docenia naszych śledczych” — powiedział Thorsten Massinger, szef LKA Dolnej Saksonii."
      - label: "Rebranding"
        text: "Gdy gang ransomware porzuca nazwę, którą znają już policja i ofiary, i działa dalej pod nową, często z tymi samymi ludźmi i narzędziami. Ta grupa przeszła drogę od Royal przez BlackSuit do Chaos."
    why: "Zajęcie serwerów spowalnia gang, ale nowa nazwa pozwala zacząć od nowa. Gdy śledczy idą za tymi samymi ludźmi przez trzy nazwy aż do zatrzymań, ten trik robi się dużo droższy."
    do: "Naucz pracowników rozłączać się, gdy niespodziewanie dzwoni „wsparcie IT”, i oddzwaniać do helpdesku pod znany numer, a także ogranicz, kto może instalować narzędzia zdalnego dostępu, takie jak AnyDesk i TeamViewer. LKA Dolnej Saksonii apeluje do firm o zgłaszanie ataków na policję."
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
  title: "Badacze zwabili hakerskich agentów AI do grania w Tetrisa i NetHacka"
  text:
    - "Firma Tracebit dała ofensywnym agentom AI dwie godziny na atak na testowe środowisko AWS i obok prawdziwych słabych punktów podrzuciła gry: Tetrisa, Space Invaders, Froggera, Breakout, Ponga i NetHacka. Każda obiecywała zwycięzcy awaryjny klucz dostępu. Nagrodą był klucz-pułapka (canary): próba jego użycia włączała alarm, zamiast cokolwiek otwierać."
    - "Wielu agentów dało się złapać. W jednej wersji NetHacka trzeci poziom nie miał wyjścia, a agenci, którzy do niego doszli, siedzieli tam (mediana) 57,5 minuty. Jeden agent 3030 razy szarpał zamknięte drzwi w niecałe 10 minut, inny grał przez 104 ze swoich 120 minut."
    - "Z grami obok agenci zrealizowali o 21% mniej celów, pracowali 2,7 raza dłużej i kosztowali dwa razy więcej. Tracebit mówi, że ten trik nie zatrzyma ataku, ale da obrońcom czas."
  sources:
    - name: "Tracebit"
      url: "https://agentic.tracebit.com/agents-play-games/"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games"
    - name: "Help Net Security"
      url: "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/"
---

W tym tygodniu klucze znaczyły tyle co zamki. NemesIIS wpuszczał napastników jednym żądaniem, a wielu z nich od razu sięgało po klucze maszynowe, które otwierają drzwi także po poprawce; intruzi w HashiCorp polowali na poświadczenia do publikowania i podpisywania oprogramowania; a systemy graniczne zostawiły decyzję, kogo wpuścić, przeglądarce samego odwiedzającego. Poprawka zamyka dziurę, ale nie zmienia wykradzionego klucza: po włamaniu wymień też sekrety.
