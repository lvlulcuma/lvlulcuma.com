---
# A weekly digest → lvlulcuma.com/pl/news/2026-w48/ (the folder name is the year and ISO week number)
title: "Gdy hakerzy biorą się za strażników: menedżer haseł, służby wywiadowcze i konsole firewalli"
dek: "1Password podaje, że haker wszedł przez konto pracownika na GitHubie, media donoszą o włamaniach do systemów amerykańskich służb wywiadowczych, biura ds. przestępstw finansowych w Departamencie Skarbu USA i chmury Sił Powietrznych, a grupa, która prawdopodobnie pracuje z AI, włamała się do konsol firewalli w 22 organizacjach. Do tego atak, który wyłączył brytyjskie strony świadczeń socjalnych, 13-minutowe włamanie do rejestru pakietów Elixira i pierwsze potwierdzone ataki agentów AI w Szwajcarii."
date: 2026-11-30   # when this digest was published
action: "Instaluj krytyczne aktualizacje na wszystkim, co jest dostępne z internetu, w ciągu 24 godzin i chroń logowanie do poczty webowej, VPN i paneli administracyjnych uwierzytelnianiem wieloskładnikowym albo kluczami dostępu: agenci AI znajdują dziś domyślne hasła i stare błędy w kilka godzin."
stories:
  - title: "1Password: haker wszedł przez konto pracownika na GitHubie"
    type: accounts
    text:
      - "1Password to menedżer haseł, czyli aplikacja, która przechowuje hasła w zaszyfrowanym sejfie. W środę 25 listopada firma podała, że napastnik dostał się do służbowego konta pracownika w GitHubie, serwisie, w którym 1Password trzyma swój kod. Dochodzenie ruszyło 19 listopada. Napastnik skopiował kod źródłowy, wgrał złośliwy kod do usług na serwerach i za jego pomocą skopiował dane kont części klientów: imiona i nazwiska, adresy e-mail używane do logowania, identyfikatory kont oraz daty utworzenia konta i ostatniego logowania."
      - "1Password zapewnia, że zawartość sejfów nigdy nie była dla napastnika dostępna, a haseł do kont i Secret Key firma nie przechowuje, więc nikt nie musi niczego zmieniać. Nie podała, ilu klientów to dotyczy ani jak przejęto konto w GitHubie. Unieważniła skradziony token, wymieniła wewnętrzne dane uwierzytelniające, które mogły wyciec, i ostrzega przed phishingowymi e-mailami, SMS-ami i telefonami powołującymi się na 1Password."
    notes:
      - label: "Na wszelki wypadek"
        text: "Wśród skopiowanych danych były tokeny z niektórych e-maili z zaproszeniem i do odzyskiwania konta. Token działa tylko razem z logowaniem przez SSO albo sześciocyfrowym kodem, więc 1Password wydłużyła te kody do dziesięciu liter i cyfr i osobno powiadomiła nielicznych użytkowników, których to dotyczy."
      - label: "CI/CD"
        text: "Ciągła integracja i dostarczanie: zautomatyzowany system, który buduje, testuje i wypuszcza oprogramowanie firmy. Napastnik dotarł i do niego. Trzyma on mocne sekrety, bo kto nim steruje, ten może zmienić to, co działa na serwerach."
    why: "Menedżer haseł strzeże kluczy do wszystkiego innego. Nawet gdy sejfy są bezpieczne, lista ludzi, którzy z niego korzystają, daje oszustom cel i wiarygodny pretekst, żeby do nich napisać."
    do: "Użytkownicy 1Password nie muszą niczego zmieniać, ale niech podchodzą podejrzliwie do niespodziewanych wiadomości o zaproszeniach, odzyskiwaniu konta czy „incydencie bezpieczeństwa”. Hasło i Secret Key wpisuj tylko w aplikacji 1Password albo na stronie samej firmy."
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
  - title: "Seria włamań uderza w amerykański wywiad, biuro ds. przestępstw finansowych i Siły Powietrzne USA"
    type: breach
    text:
      - "We wtorek 24 listopada „The New York Times” podał, że hakerzy włamali się do jawnego systemu, w którym CIA i Biuro Dyrektora Wywiadu Narodowego (ODNI) analizują publicznie dostępne informacje. Ucierpiała podobno także Narodowa Agencja Wywiadu Geoprzestrzennego. Kilka godzin później FinCEN, biuro Departamentu Skarbu USA, które zbiera od banków zgłoszenia podejrzanych transakcji, podało, że ktoś uzyskał nieuprawniony dostęp do ograniczonej części jego systemów, i wyłączyło niektóre z nich."
      - "W piątek 27 listopada Reuters, powołując się na osoby znające sprawę, podał, że hakerzy włamali się też do Cloud One, głównej platformy chmurowej Sił Powietrznych USA. Działają na niej aplikacje do danych kadrowych, wynagrodzeń i logistyki, a także system zbierający dane z radarów obrony powietrznej z całej Ameryki Północnej. Włamanie wykryto w ciągu ostatniego miesiąca, podczas modernizacji platformy. Żadna instytucja nie podała, kto stoi za tymi atakami ani co zabrano, a nie wiadomo, czy są ze sobą powiązane."
    notes:
      - label: "Pytanie o AI"
        text: "Według „The New York Times” intruzi w systemie służb mogli korzystać z ARTEX, narzędzia AI do włamań, przed którym FBI ostrzegało 13 listopada. Żadna instytucja tego nie potwierdziła."
      - label: "Biały wywiad (OSINT)"
        text: "Wywiad budowany z informacji dostępnych dla każdego, takich jak wiadomości, media społecznościowe i komercyjne zdjęcia satelitarne. Same dane nie są tajne, ale to, czego szukają analitycy, może zdradzić, czemu przygląda się wywiad."
    why: "Reuters naliczył co najmniej sześć innych niedawnych incydentów w administracji USA poza tym w Siłach Powietrznych, w tym dwa w FBI. ODNI twierdzi, że kluczowe zdolności i tajne systemy nie ucierpiały, ale nawet jawne systemy pokazują, co interesuje instytucje."
    do: "Większość ludzi nie musi nic robić. Firmy składające raporty do FinCEN powinny przeczytać zarządzenie FIN-2026-R002: części z nich daje ono czas do 30 grudnia na raporty, których termin przypada od 18 listopada."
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
  - title: "Przez błąd załatany w lipcu hakerzy włamali się do konsol firewalli w 22 organizacjach"
    type: vulnerability
    text:
      - "Check Point produkuje firewalle, a firmy zarządzają nimi z serwera Check Point Security Management Server. W poniedziałek 23 listopada firma GreyNoise, która śledzi cyberzagrożenia, podała, że grupa nazywana przez nią GT13 od października do początku listopada włamała się do 24 takich serwerów w 22 organizacjach z 17 krajów, od Wielkiej Brytanii i Polski po Koreę Południową i USA. Wśród ofiar są banki, firmy energetyczne, instytucje państwowe i przewoźnicy."
      - "Napastnicy wykorzystali błąd, który Check Point załatał już w lipcu, i zdobyli uprawnienia administratora. Skopiowali bazy firewalli i wewnętrzny urząd certyfikacji, wystawili sobie certyfikat i zdjęli polityki bezpieczeństwa, co wyłącza ochronę firewalla. GreyNoise obserwowała dużą część ataku przez swoją sieć czujników i podejrzewa, że grupa wykonuje wiele pracy za pomocą agentów AI. Nie podaje, kto za nią stoi."
    notes:
      - label: "Najsprytniejsze"
        text: "GreyNoise nie czekała, aż ofiary przeprowadzą dochodzenie. Jej czujniki przechwyciły narzędzia napastników, ponad 30 skryptów w Pythonie i pliki z listą adresów ofiar, więc mogła ostrzec je bezpośrednio albo przez rządy."
      - label: "Security Management Server"
        text: "Centralna konsola, która przechowuje reguły wszystkich firewalli i rozsyła je dalej. Kto nią steruje, ten widzi, jak chroniona jest sieć, i może po cichu zmienić reguły."
    why: "Konsola sterująca firewallami to jedna z najpotężniejszych maszyn w sieci, a poprawka na ten błąd była dostępna od miesięcy. Check Point podkreśla, że to nie jest nowy błąd, i prosi klientów o instalację aktualizacji."
    do: "Klienci Check Point: zainstalujcie poprawkę na CVE-2026-16232 (sk185169), jeśli jeszcze jej brakuje, dopuszczajcie połączenia z serwerem zarządzania tylko z zaufanych sieci i szukajcie certyfikatów, administratorów i zmian polityk, których nikt u was nie wprowadzał."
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
  - title: "Cyberatak wyłączył brytyjskie strony świadczeń socjalnych i emerytur"
    type: breach
    text:
      - "Departament Pracy i Emerytur (DWP) odpowiada w Wielkiej Brytanii za świadczenia socjalne i emerytury państwowe. W czwartek 26 listopada w nocy wykrył coś, co później nazwał „próbą uzyskania nieuprawnionego dostępu do naszych systemów”, i wyłączył prawie wszystkie usługi online, w tym portale Universal Credit, PIP (świadczenie dla osób z niepełnosprawnościami) i emerytury państwowej. Minister pracy i emerytur Pat McFadden nazwał to w piątek „poważnym cyberincydentem”, a w sobotę departament potwierdził, że był to celowy atak."
      - "Wypłaty idą normalnie, zapewnia DWP: są zlecane z kilkudniowym wyprzedzeniem, a system wypłaca około 2,5 mln świadczeń dziennie. Urzędnicy mówią, że nie ma dowodów na wyciek danych osobowych. DWP współpracuje z Narodowym Centrum Cyberbezpieczeństwa, a Downing Street podało, że nic nie wskazuje na ataki na inne ministerstwa. Nikt nie podał, kto stoi za atakiem ani jak napastnicy się dostali, a w weekend usługi wciąż nie działały."
    notes:
      - label: "Uważaj na"
        text: "DWP zapowiada, że nigdy nie prosi o dane osobowe ani finansowe w SMS-ie czy e-mailu i nie prosi o klikanie w linki. Brytyjska organizacja konsumencka Which? radzi przerywać każdą niespodziewaną rozmowę i samemu kontaktować się z instytucją."
      - label: "Narodowe Centrum Cyberbezpieczeństwa (NCSC)"
        text: "Brytyjska państwowa agencja cyberbezpieczeństwa, część służby wywiadowczej GCHQ. Pomaga urzędom i firmom reagować na poważne ataki."
    why: "To przez te portale ludzie składają wnioski o świadczenia i załatwiają swoje sprawy. A atak na urząd od świadczeń daje oszustom gotową historię."
    do: "Jeśli korzystasz z usług DWP, nie odpowiadaj na wiadomości z prośbą o dane bankowe ani z linkami. Jeśli świadczenie nie dotarło, skontaktuj się z departamentem jak zwykle, w godzinach pracy."
    incident: dwp-cyberattack
    sources:
      - name: "ITV News: DWP confirms it was targeted by cyber attack"
        url: "https://www.itv.com/news/2026-11-28/dwp-confirms-it-was-targeted-by-cyber-attack"
      - name: "BBC News (via Yahoo News): DWP confirms cyber attack forced it to take pension and benefits systems offline"
        url: "https://www.yahoo.com/news/world/articles/dwp-confirms-cyber-attack-pensions-162549293.html"
      - name: "BBC News (via Yahoo News): What we know about Department for Work and Pensions 'cyber incident'"
        url: "https://www.yahoo.com/news/world/articles/know-department-pensions-cyber-incident-101312762.html"
  - title: "Hakerzy włamali się do rejestru pakietów Elixira w 13 minut"
    type: supply-chain
    text:
      - "Hex to rejestr pakietów dla języków programowania Elixir i Erlang: miejsce, z którego programiści pobierają gotowe biblioteki kodu. W poniedziałek 23 listopada między 18:16 a 18:29 UTC napastnik wysłał 69 spreparowanych zapytań, dzięki którym mógł wykonywać polecenia na sześciu serwerach WWW hex.pm, bez logowania się. Zespół Hex zablokował napastnika i wymienił wszystkie serwery na poprawioną wersję mniej więcej 15 minut po pierwszym zapytaniu."
      - "Hex porównał pakiety i pliki rejestru zapisane tego wieczoru ze swoimi zapisami i nie znalazł żadnych zmian. Ale odczyty z bazy danych nie są logowane, więc napastnik mógł zobaczyć adresy e-mail, skróty (hashe) haseł, skróty kluczy API i sekrety uwierzytelniania dwuskładnikowego. Wszyscy zostali wylogowani. Hex podaje, że luka istniała od 2016 roku i że napastnik najwyraźniej najpierw zbudował sobie kopię hex.pm, żeby na niej poćwiczyć."
    notes:
      - label: "W liczbach"
        text: "Hex porównał 23 nowe wydania, 62 pliki pakietów i 186 plików rejestru ze swoimi logami i sumami kontrolnymi, a całą bazę danych, wiersz po wierszu, z kopią zrobioną dwie minuty przed atakiem. Każdą różnicę dało się wyjaśnić."
      - label: "Rejestr pakietów"
        text: "Internetowa biblioteka, z której programiści pobierają gotowy kod. Narzędzia ściągają z niej pakiety automatycznie, więc rejestr, który rozdaje podmieniony kod, może naraz rozesłać złośliwe oprogramowanie do tysięcy projektów."
    why: "Tysiące projektów ufają rejestrowi automatycznie. Tym razem żaden pakiet nie został zmieniony, ale napastnik mógł odczytać dane potrzebne do ataków na konta opiekunów pakietów."
    do: "Jeśli masz konto na hex.pm, zmień hasło i od nowa skonfiguruj uwierzytelnianie dwuskładnikowe, żeby dostać nowy sekret i nowe kody odzyskiwania. Dopóki nie wyjdą nowe klienty Hex, pobieraj pakiety tylko z repo.hex.pm, a potem uruchom mix local.hex --force. Błąd ma numer CVE-2026-129514."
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
  - title: "Szwajcaria potwierdza pierwsze włamania agentów AI, a Microsoft wskazuje sześć grup korzystających z ARTEX"
    type: espionage
    text:
      - "We wtorek 24 listopada szwajcarski Federalny Urząd ds. Cyberbezpieczeństwa (BACS) podał, że po raz pierwszy dostał zgłoszenia ataków przeprowadzonych z pomocą agentów AI: programów, które same szukają słabych punktów, dobierają narzędzia i planują następny krok. Ucierpiały firmy i operatorzy infrastruktury krytycznej z co najmniej dwóch sektorów, a we wszystkich znanych BACS przypadkach agentom udało się wejść. Według BACS tacy agenci wykorzystują domyślne lub łatwe do odgadnięcia hasła i znane błędy w systemach dostępnych z internetu."
      - "Następnego dnia Microsoft podał, że z ARTEX, narzędzia AI do włamań udostępnionego w lipcu jako open source, korzysta sześć grup. Wśród nich są chińskie Salt Typhoon i Crystal Typhoon oraz północnokoreańskie Onyx Sleet i Pearl Sleet. Według Microsoftu ARTEX nie wnosi nowych sztuczek: uruchamia zwykłe narzędzia hakerskie z prędkością maszyny. W jednej kampanii Microsoft zarejestrował ponad 151 000 nieudanych prób logowania, do 2900 na minutę."
    notes:
      - label: "Najdziwniejsze"
        text: "Według BACS liczba dostępnych w internecie agentów AI do ataków, takich jak ARTEX i CyberStrikeAI, od października prawie się podwoiła. Autor ARTEX usunął kod w październiku, ale kopie krążą dalej, a chińska firma ThreatBook przypisuje go sobie i sprzedaje „ARTEX Pro”."
      - label: "Agent AI"
        text: "Model AI podłączony do prawdziwych narzędzi, na przykład wiersza poleceń albo przeglądarki, który krok po kroku dąży do celu, bez zatwierdzania każdego ruchu przez człowieka. W ARTEX agent „planista” rozdziela zadania agentom „wykonawcom”, którzy uruchamiają skany i ataki."
    why: "Agenci AI nie potrzebują sprytnych nowych błędów: znajdują zapomniane domyślne hasła i stare luki szybciej, niż wiele zespołów instaluje poprawki. Szwajcaria prosi teraz o krytyczne aktualizacje w ciągu 24 godzin."
    do: "Instaluj krytyczne aktualizacje na systemach dostępnych z internetu w ciągu 24 godzin, chroń pocztę webową, VPN i inne zdalne logowania uwierzytelnianiem wieloskładnikowym albo kluczami dostępu i zabierz z internetu systemy, które nie muszą tam być. Obserwuj serie zapytań w maszynowym tempie z jednego źródła."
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
  title: "Redaktor, który nigdy nie szukał błędów, znalazł jeden z pomocą AI"
  text:
    - "Greg Otto, redaktor naczelny serwisu informacyjnego CyberScoop, nigdy nie szukał podatności w oprogramowaniu. 23 listopada opisał, jak spróbował tego z dwoma darmowymi chatbotami AI — częściowo przy meczu futbolowym w tle."
    - "Wziął na cel WPIDE, wtyczkę z menedżerem plików i edytorem kodu, zainstalowaną na ponad 40 000 stron na WordPressie. Jeden chatbot odmówił pomocy, a drugi przeanalizował wcześniejszą poprawkę wtyczki i znalazł sposób, żeby ją obejść. „Błąd był prawdziwy. Żadnej AI-bylejakości” — napisał."
    - "Zgłosił go przez firmę Patchstack, autor wtyczki wydał poprawkę, a błąd ma teraz własny numer: CVE-2026-124251."
  sources:
    - name: "CyberScoop"
      url: "https://cyberscoop.com/finding-software-vulnerability-with-ai-wordpress-patchstack/"
    - name: "this week in security"
      url: "https://this.weekinsecurity.com/this-week-in-security-november-29-2026-edition/"
---

W tym tygodniu celem byli sami strażnicy: menedżer haseł, konsole sterujące firewallami, rejestr, któremu programiści ufają bez sprawdzania, i systemy używane przez wywiad i nadzór finansowy. A napastnicy przyspieszają: agenci AI w kilka godzin znajdują domyślne hasła i stare błędy, więc poprawka, która miesiącami czeka na instalację, jak lipcowa od Check Pointa, zostawia drzwi otwarte.
