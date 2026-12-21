---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/us-justice-department-alert-hack/
title: "Włamanie do Departamentu Sprawiedliwości USA: od luki w serwerze do listy kolejnych celów"
dek: "16 grudnia 2026 roku departament potwierdził włamanie do starego systemu; badacze podają, że napastnicy z narzędziami AI skopiowali jego bazy danych."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-16        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Departament Sprawiedliwości USA: stary system, który był już wycofywany. Według Forbesa rozsyła on pracownikom alarmy w nagłych sytuacjach."
sector: "Administracja publiczna"
entry: "Departament tego nie podał. Firma Gambit wskazuje na NemesIIS (CVE-2026-142748), lukę w platformie webowej Microsoftu, do której nie trzeba się logować. Microsoft załatał ją 8 grudnia, a włamanie Gambit datuje na 10 grudnia."
impact: "System wyłączono, a departament nie zgłasza istotnych zakłóceń. Gambit podaje, że skopiowano bazy danych, i uważa, że są w nich numery telefonów i wiadomości tekstowe. Departament nie potwierdził kradzieży danych."
timeline:
  - date: 2026-12-08
    text: "Microsoft łata NemesIIS, lukę w ASP.NET, przez którą jedno żądanie może uruchomić kod na serwerze. Pierwsze ataki zaczynają się w ciągu kilku godzin."
  - date: 2026-12-10
    text: "Napastnicy uruchamiają kod na serwerze Departamentu Sprawiedliwości i kopiują jego pliki, wynika z raportu Gambit."
  - date: 2026-12-10
    text: "Kontekst: w niecałe 13 godzin jeden napastnik umieścił webshelle na 81 serwerach amerykańskich urzędów, ustaliła firma Infrawatch. Ofiar nie wymienia."
  - date: 2026-12-13
    text: "Forbes widzi, że system alarmowy jest już wyłączony. Pod koniec tego tygodnia Gambit ostrzegł departament."
  - date: 2026-12-14
    text: "Reuters podaje, że zhakowano dziesiątki urzędów federalnych, stanowych i lokalnych. Wymienia NASA, Departament Energii oraz Urząd Patentów i Znaków Towarowych."
  - date: 2026-12-16
    text: "Forbes opisuje włamanie. Departament potwierdza, że incydent dotknął „starszego systemu, który był wycofywany”, i że trwa dochodzenie."
  - date: 2026-12-17
    text: "Kontekst: według notatki, którą widział Reuters, Departament Stanu wyłączył część systemów po „potencjalnym incydencie bezpieczeństwa”. Przyczyna nie jest znana."
attack:
  - tactic: "Przygotowanie zasobów"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "Użyli do ataku AI: Gambit znalazł logi frameworku ARTEX i plik z instrukcjami dla modelu AI napastników."
  - tactic: "Rekonesans"
    id: T1595.002
    name: "Active Scanning: Vulnerability Scanning"
    text: "Przeskanowali 5620 publicznych adresów departamentu, sprawdzili około 3200 i znaleźli dwa podatne serwery, podaje Gambit."
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Według Gambit przez NemesIIS uruchomili kod na serwerze powiązanym z systemem alarmowym."
  - tactic: "Eskalacja uprawnień"
    id: T1078.004
    name: "Valid Accounts: Cloud Accounts"
    text: "Skorzystali z roli administratora w AWS GovCloud, chmurze Amazona dla administracji USA."
  - tactic: "Zbieranie danych"
    id: T1213.006
    name: "Data from Information Repositories: Databases"
    text: "Zabrali bazy danych platformy i analizowali listę użytkowników ze skrótami haseł."
detect:
  - "W logach IIS od 8 grudnia szukaj dziwnych żądań, po których pojawiły się nowe pliki .aspx nieznanego pochodzenia."
  - "Ustaw alert, gdy proces serwera WWW `w3wp.exe` uruchamia narzędzia wiersza poleceń, takie jak `cmd.exe`."
  - "W logach chmury szukaj nietypowych działań roli serwera: listowania innych serwerów, czytania baz danych, użycia praw administratora."
  - "Sprawdzaj, kto otwiera raporty o podatnościach. Jeśli czyta je konto serwera, to sygnał ostrzegawczy."
check:
  - "Zainstaluj aktualizację .NET Framework z 8 grudnia i uruchom serwer ponownie. Osobna aktualizacja Windows z 10 grudnia usuwa drugą lukę, CVE-2026-105519."
  - "Zmień klucze maszynowe ASP.NET, nawet jeśli nic nie widać. Skradziony klucz może wpuścić napastników z powrotem już po aktualizacji."
  - "Odłączaj stare systemy od internetu w dniu decyzji o wycofaniu, a nie na koniec projektu."
  - "Daj każdemu serwerowi w chmurze tylko te uprawnienia, których potrzebuje. Serwer WWW nie powinien mieć roli administratora."
  - "Trzymaj raporty o podatnościach z dala od systemów, które opisują, i ogranicz krąg osób, które mogą je czytać."
unknown:
  - "Czy dane naprawdę wykradziono i ile. Departament nie potwierdził kradzieży."
  - "Czy są wśród nich dane funkcjonariuszy federalnych. Tak twierdzi źródło Forbesa, ale Reuters nie zdołał tego sprawdzić."
  - "Czy drogą do środka była NemesIIS. Departament nie podał przyczyny."
  - "Kim są napastnicy. Żaden rząd nikogo nie wskazał."
  - "Czy ten serwer jest wśród 81 policzonych przez Infrawatch i czy incydent w Departamencie Stanu ma z tym związek."
jobs: [incident-responder, cloud-security-engineer, vulnerability-analyst, threat-intelligence-analyst, soc-analyst, security-administrator]
topics: [patch-management, vulnerability-prioritization, ai-enabled-threats, cloud-iam, data-exfiltration, attack-surface-management]
sources:
  - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
    url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
  - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
    url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
  - name: "Forbes: Justice Department Hit In Massive AI-Powered Cyberattack Wave"
    url: "https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/"
  - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
    url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
  - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
    url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - name: "HOL: Justice Department alert system hit in NemesIIS CVE-2026-142748 wave"
    url: "https://hol.org/blog/doj-emergency-alert-system-nemesiis-breach"
  - name: "Hackaday: This Week In Security: MediaTek Wi-Fi, Dirty Wrap, NemesIIS Fallout, AI Hulud"
    url: "https://hackaday.com/2026/12/18/this-week-in-security-mediatek-wi-fi-dirty-wrap-nemesiis-fallout-ai-hulud/"
---

16 grudnia 2026 roku Departament Sprawiedliwości USA potwierdził, że cyberatak dotknął jednego z jego systemów. Według departamentu to stary, wycofywany już system, który teraz jest wyłączony. Forbes, który pierwszy opisał sprawę, podał, że system rozsyła pracownikom alarmy w nagłych sytuacjach.

Napastnicy zdradzili się sami. Pracowali z ARTEX, frameworkiem, w którym włamują się agenci AI, i zostawili jego logi otwarte w internecie. Znalazła je firma Gambit i ostrzegła departament. Jej raport, który widział serwis Cybersecurity Dive, opisuje kolejne kroki. Napastnicy przeskanowali tysiące publicznych adresów departamentu i znaleźli dwa słabe serwery. 10 grudnia weszli przez [NemesIIS](/pl/news/incidents/nemesiis-iis-flaw/), lukę załataną przez Microsoft dwa dni wcześniej.

Stamtąd dotarli do roli administratora w rządowej chmurze departamentu i zabrali bazy danych. Gambit uważa, że są w nich numery telefonów i wiadomości tekstowe. A potem szczegół, który powinien zaniepokoić każdy zespół bezpieczeństwa. Z prawami administratora napastnicy mogli czytać cotygodniowe raporty departamentu o podatnościach. „Nie musieli skanować sieci”, pisze Gambit: w raportach była gotowa, uszeregowana lista kolejnych serwerów do zaatakowania.

Ta sprawa to część większej fali. Infrawatch ustaliła, że jedna kampania, prawdopodobnie z ARTEX, 9 i 10 grudnia umieściła webshelle na 81 serwerach urzędów USA. 14 grudnia Reuters wymienił wśród ofiar NASA i Departament Energii. Trzy dni później Departament Stanu wyłączył część systemów, nie mówiąc dlaczego. Większość tych liczb badacze odczytali z plików samych napastników i żaden urząd ich nie potwierdził.
