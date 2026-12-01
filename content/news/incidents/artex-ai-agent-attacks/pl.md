---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/artex-ai-agent-attacks/
title: "ARTEX w akcji: pierwsze włamania agentów AI w Szwajcarii i państwowi hakerzy, którzy z niego korzystają"
dek: "24 listopada 2026 roku szwajcarski Federalny Urząd ds. Cyberbezpieczeństwa potwierdził pierwsze w kraju udane ataki przeprowadzone z pomocą agentów AI, a 25 listopada Microsoft podał, że sześć grup, w tym chińska Salt Typhoon i północnokoreańska Onyx Sleet, korzysta z ARTEX, otwartego frameworka AI, który uruchamia zwykłe narzędzia hakerskie z prędkością maszyny."
type: espionage
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-24        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Firmy i operatorzy infrastruktury krytycznej w Szwajcarii z co najmniej dwóch sektorów, których BACS nie wymienia, oraz cele sześciu grup śledzonych przez Microsoft"
sector: "Różne, w tym infrastruktura krytyczna. FBI opisywało ataki z użyciem ARTEX na cele rządowe, obronne, medyczne, finansowe i technologiczne."
entry: "Domyślne lub łatwe do odgadnięcia hasła i znane błędy w systemach dostępnych z internetu, podaje BACS. Microsoft opisuje password spraying, exploity na aplikacje webowe i sekrety znalezione w publicznym kodzie."
impact: "We wszystkich znanych BACS przypadkach w Szwajcarii napastnicy dostali się do systemów IT ofiar. Microsoft zarejestrował kampanię z użyciem ARTEX, która wygenerowała ponad 151 000 nieudanych prób logowania, do 2900 na minutę."
timeline:
  - date: 2026-07
    text: "Dla kontekstu: użytkownik GitHuba o nazwie Autumn-27 publikuje ARTEX jako open source z chińskojęzycznym interfejsem, podaje Microsoft."
  - date: 2026-10
    text: "Pierwotny autor usuwa kod źródłowy ARTEX, ale kopie pozostają w obiegu."
  - date: 2026-11
    text: "Chińska firma ThreatBook przypisuje sobie ARTEX i zaczyna sprzedawać dostęp do „ARTEX Pro”, według Microsoftu."
  - date: 2026-11-13
    text: "Dla kontekstu: FBI ostrzega, że kilka grup korzysta z ARTEX co najmniej od sierpnia, a niektóre zdobywały uprzywilejowany dostęp w mniej niż trzy godziny."
  - date: 2026-11-24
    text: "BACS publikuje pierwsze potwierdzone przypadki ataków z pomocą agentów AI w Szwajcarii i sześć zaleceń, w tym instalację krytycznych aktualizacji na systemach dostępnych z internetu w ciągu 24 godzin."
  - date: 2026-11-25
    text: "Microsoft wymienia sześć grup korzystających z ARTEX: Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon i Salt Typhoon, i publikuje, jak go wykryć."
  - date: 2026-11-26
    text: "Dyrektor BACS Florian Schütz mówi szwajcarskiemu nadawcy SRF o pięciu potwierdzonych przypadkach, w tym trzech u operatorów infrastruktury krytycznej, i o czterech udanych włamaniach, podaje The Next Web."
attack:
  - tactic: "Rekonesans"
    id: T1595
    name: "Active Scanning"
    text: "Skanuje porty i usługi oraz wylicza nazwy DNS i ścieżki stron, setkami zapytań naraz."
  - tactic: "Rekonesans"
    id: T1593.003
    name: "Search Open Websites/Domains: Code Repositories"
    text: "Przeszukuje publiczne repozytoria kodu w poszukiwaniu sekretów, które wyciekły."
  - tactic: "Dostęp do poświadczeń"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Próbuje słabych haseł na wielu kontach. W jednej kampanii Storm-0940 Microsoft zarejestrował ponad 151 000 nieudanych prób logowania."
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Wykorzystuje znane CVE i błędy aplikacji webowych, takie jak SQL injection, obejście uwierzytelniania i wysyłanie plików."
  - tactic: "Utrzymanie dostępu"
    id: T1505.003
    name: "Server Software Component: Web Shell"
    text: "Wgrywa web shelle, często krótkotrwałe, o kolejno numerowanych nazwach."
  - tactic: "Utrzymanie dostępu"
    id: T1098.001
    name: "Account Manipulation: Additional Cloud Credentials"
    text: "Dodaje dane uwierzytelniające do aplikacji w chmurze, żeby zachować dostęp."
  - tactic: "Eskalacja uprawnień"
    id: T1098.003
    name: "Account Manipulation: Additional Cloud Roles"
    text: "Nadaje uprzywilejowane role kontom albo aplikacjom, które kontroluje."
  - tactic: "Dostęp do poświadczeń"
    id: T1555.006
    name: "Credentials from Password Stores: Cloud Secrets Management Stores"
    text: "Odczytuje klucze z chmurowych magazynów sekretów."
detect:
  - "Serie aktywności w maszynowym tempie i nietypowo duży ruch z jednego źródła: Microsoft nazywa zachowanie „najbardziej wiarygodnym i trwałym sygnałem aktywności ARTEX”."
  - "Domyślne user agenty `artex-enrich/*` (krótkie zapytanie do każdej nowej strony, które odczytuje tylko jej tytuł) i `norma/*` (wbudowane narzędzie agentów do pobierania stron). Microsoft zaznacza, że często się zmieniają."
  - "Procesy serwera WWW, takie jak `w3wp.exe`, `php-fpm`, `httpd`, `apache2` czy serwery Javy, uruchamiające `sh`, `bash`, `cmd.exe` albo PowerShell; nowe pliki skryptów w katalogach stron i wysyłek; krótkotrwałe web shelle o kolejno numerowanych nazwach."
  - "Szybkie odczyty `/etc/shadow`, `.env` i plików z kluczami oraz połączenia wychodzące do webhooków lub serwisów do udostępniania plików."
check:
  - "Instaluj krytyczne aktualizacje na systemach dostępnych z internetu jak najszybciej, najpóźniej w ciągu 24 godzin, tak jak prosi BACS."
  - "Chroń pocztę webową, VPN i każdą inną wewnętrzną usługę dostępną z internetu uwierzytelnianiem wieloskładnikowym albo kluczami dostępu. Zablokuj przestarzałe metody uwierzytelniania i włącz blokadę kont przeciw password spraying."
  - "Wystawiaj na zewnątrz jak najmniej: zabierz z internetu systemy, które nie muszą tam być, albo dopuszczaj tylko znane kraje lub adresy."
  - "Postaw przed aplikacjami webowymi zaporę aplikacyjną (WAF) w trybie blokowania z limitami zapytań i włącz skanowanie sekretów oraz ochronę przed ich wypchnięciem w swoim kodzie."
  - "Dawaj użytkownikom i aplikacjom tylko potrzebne uprawnienia, obserwuj zmiany zachowania i ilości danych, regularnie zlecaj testy penetracyjne i rozstaw pułapki oraz honeytokeny."
unknown:
  - "Które szwajcarskie firmy ucierpiały, w jakich sektorach i jakimi narzędziami. ARTEX i CyberStrikeAI BACS wymienił tylko jako przykłady dostępnych w internecie agentów do ataków."
  - "Ile ataków w Szwajcarii się udało. BACS podał, że udały się wszystkie znane mu przypadki; później jego dyrektor mówił o czterech sukcesach na pięć."
  - "Kto stoi za atakami w Szwajcarii."
  - "Czy ARTEX użyto przeciw CIA, ODNI i NGA, jak pisał „The New York Times”. Żadna instytucja tego nie potwierdziła."
jobs: [soc-analyst, detection-engineer, threat-intelligence-analyst, threat-hunter, security-administrator]
topics: [ai-enabled-threats, attack-surface-management, patch-management, mfa-conditional-access, behavioral-detections]
sources:
  - name: "BACS: Cyberangriffe mit KI-Agenten: Erste bestätigte Fälle in der Schweiz"
    url: "https://www.bacs.admin.ch/de/26-ki-agenten-1-de"
  - name: "Microsoft Security Blog: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse"
    url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
  - name: "The Record: Microsoft: China's Salt Typhoon hackers are using Artex"
    url: "https://therecord.media/microsoft-china-salt-typhoon-using-artex-ai-tool"
  - name: "The Next Web: Switzerland confirms first AI agent cyberattacks on critical infrastructure"
    url: "https://thenextweb.com/news/switzerland-ai-agent-cyberattacks-critical-infrastructure"
  - name: "The Next Web: Microsoft says China's Salt Typhoon and North Korean hackers now use ARTEX"
    url: "https://thenextweb.com/news/microsoft-artex-salt-typhoon-north-korea-state-hackers"
  - name: "IT Magazine: BACS bestätigt erfolgreiche Hackerangriffe von KI-Agenten"
    url: "https://www.itmagazine.ch/artikel/88560/BACS_bestaetigt_erfolgreiche_Hackerangriffe_von_KI-Agenten.html"
  - name: "BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach"
    url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
---

Agent AI to model AI podłączony do prawdziwych narzędzi, na przykład wiersza poleceń albo przeglądarki, który krok po kroku dąży do celu, bez zatwierdzania każdego ruchu przez człowieka. ARTEX to agent stworzony do ataków: Microsoft opisuje go jako platformę do testów penetracyjnych opartą na AI, w której agent „planista” dzieli cel na zadania, agenci „wykonawcy” z prawdziwą powłoką uruchamiają skany, exploity i zgadywanie haseł zwykłymi narzędziami, takimi jak nmap, sqlmap, hydra i Metasploit, a agent „sprawozdawca” opisuje każde znalezisko. Może działać na niemal każdym dużym modelu językowym, także takim, z którego usunięto zabezpieczenia. Użytkownik GitHuba opublikował go jako open source w lipcu 2026 roku i od tego czasu kopie się rozeszły.

24 listopada 2026 roku szwajcarski Federalny Urząd ds. Cyberbezpieczeństwa (BACS) podał, że dostał pierwsze w kraju zgłoszenia ataków przeprowadzonych z pomocą agentów AI. Ucierpiały firmy i operatorzy infrastruktury krytycznej z co najmniej dwóch sektorów, a we wszystkich znanych BACS przypadkach agenci dostali się do systemów ofiar. Według BACS tacy agenci wykorzystują domyślne lub łatwe do odgadnięcia hasła i znane błędy w systemach dostępnych z internetu, potrzebują na ich znalezienie ułamka czasu, którego potrzebowałby człowiek, a liczba dostępnych w internecie agentów do ataków, takich jak ARTEX i CyberStrikeAI, od października prawie się podwoiła. Dwa dni później dyrektor urzędu powiedział nadawcy SRF o pięciu potwierdzonych przypadkach, w tym trzech u operatorów infrastruktury krytycznej.

25 listopada Microsoft wymienił sześć grup, które według jego obserwacji korzystają z ARTEX, część wspieranych przez państwa, część działających dla pieniędzy: Storm-0940, Storm-3358, północnokoreańskie Onyx Sleet i Pearl Sleet oraz chińskie Crystal Typhoon i Salt Typhoon. W jednej kampanii Storm-0940 zarejestrował ponad 151 000 nieudanych prób logowania, w szczycie 2900 na minutę. „ARTEX nie wnosi nowych technik ataku; korzysta ze zwykłych, istniejących wcześniej narzędzi i technik testów penetracyjnych” — pisze Microsoft. Wnosi za to szybkość i wytrwałość, dlatego zarówno BACS, jak i Microsoft stawiają na podstawy: szybkie aktualizacje, uwierzytelnianie wieloskładnikowe, mniej wystawionych systemów i obserwowanie zachowań, do których człowiek nie byłby zdolny.
