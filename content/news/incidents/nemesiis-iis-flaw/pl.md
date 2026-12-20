---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/nemesiis-iis-flaw/
title: "NemesIIS: jedno żądanie przejmuje serwery IIS, a w kilka dni zaatakowano tysiące"
dek: "Microsoft załatał lukę (CVE-2026-142748) 8 grudnia 2026 roku; do 12 grudnia Huntress widziała ataki na co najmniej 3395 serwerów w około 3066 organizacjach."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-08        # when it became public
published: 2026-12-14   # when this breakdown was published
revisions:
  - date: 2026-12-19
    note: "Krótsze zdania, łatwiej się czyta. Fakty bez zmian."
who: "Organizacje, których strony i aplikacje działają na Microsoft IIS z klasycznym ASP.NET na .NET Framework 3.5 i 4.6.2–4.8.1, na Windows 10, Windows 11 i Windows Server 2016–2025. Narażone mogą być też zbudowane na nim produkty, takie jak Exchange, SharePoint i WSUS, w podatnych konfiguracjach. Windows Server 2012 i 2012 R2 też są podatne, ale nie dostają poprawki. .NET Core oraz .NET 5 i nowszych to nie dotyczy."
sector: "Każda organizacja z serwerami WWW na Windows"
entry: "CVE-2026-142748, luka typu wstrzyknięcie kodu w tym, jak ASP.NET kompiluje strony w locie. Jedna spreparowana ścieżka w żądaniu, bez logowania i bez wgrywania plików, sprawia, że serwer uruchamia kod napastnika. Kod działa z uprawnieniami puli aplikacji strony."
impact: "Do 12 grudnia Huntress widziała ataki na co najmniej 3395 serwerów w około 3066 organizacjach. Na prawie jednej trzeciej z nich napastnicy poszli dalej: koparki kryptowalut, webshelle, ukryte konta administratorów, zdalny dostęp, wykradzione poświadczenia i klucze maszynowe ASP.NET. 12 grudnia na kilku serwerach, głównie z Windows Server 2012 R2, pojawił się ransomware."
timeline:
  - date: 2026-12-02
    text: "Adam Kues z Searchlight Cyber, który znalazł lukę z pomocą modeli OpenAI, zgłasza ją Microsoftowi razem z OpenAI."
  - date: 2026-12-08
    text: "W Patch Tuesday Microsoft łata CVE-2026-142748 w aktualizacjach .NET Framework, które wymagają ponownego uruchomienia serwera. Ocenia lukę na 9,8 na 10 i uznaje wykorzystanie za „bardziej prawdopodobne”, choć ataków jeszcze nie widzi."
  - date: 2026-12-08
    text: "VulnCheck publikuje kod proof of concept. Późnym wieczorem GreyNoise i Huntress odnotowują pierwsze próby wykorzystania luki."
  - date: 2026-12-09
    text: "Wykorzystanie staje się masowe, podaje Cisco Talos. Searchlight publikuje pełny opis techniczny. CISA dodaje lukę do katalogu znanych wykorzystywanych podatności i daje amerykańskim agencjom federalnym czas do 12 grudnia na jej usunięcie."
  - date: 2026-12-09
    text: "Wieczorem (UTC) Huntress widzi około 145 nowo zaatakowanych serwerów na godzinę, szczyt fali. Później Microsoft aktualizuje swój biuletyn: ma dowody ataków od 9 grudnia."
  - date: 2026-12-10
    text: "Microsoft wydaje awaryjną poprawkę na drugą atakowaną lukę w IIS, CVE-2026-105519, a CISA tego samego dnia dodaje ją do katalogu."
  - date: 2026-12-11
    text: "Microsoft publikuje tymczasowe zabezpieczenia dla serwerów, których nie da się jeszcze zaktualizować. Po południu Huntress widzi około 3 nowo zaatakowanych serwerów na godzinę, o około 98% mniej niż w szczycie."
  - date: 2026-12-12
    text: "Huntress liczy co najmniej 3395 zaatakowanych serwerów w około 3066 organizacjach. Zgłasza też kilka ataków ransomware, głównie na Windows Server 2012 R2, które dodawały do plików rozszerzenie „.sorry”."
attack:
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Wysyłali jedno spreparowane żądanie do dostępnych z internetu serwerów IIS z ASP.NET, by uruchomić kod bez logowania."
  - tactic: "Utrzymanie dostępu"
    id: T1505.003
    name: "Server Software Component: Web Shell"
    text: "Zapisywali webshelle .aspx w folderach strony, w jednym przypadku za pomocą certutil, by później wykonywać polecenia."
  - tactic: "Utrzymanie dostępu"
    id: T1136.001
    name: "Create Account: Local Account"
    text: "Dodawali ukryte lokalne konto administratora i włączali WinRM oraz Pulpit zdalny."
  - tactic: "Utrzymanie dostępu"
    id: T1053.005
    name: "Scheduled Task/Job: Scheduled Task"
    text: "Tworzyli zaplanowane zadania udające aktualizacje Microsoft Edge, żeby koparki kryptowalut działały dalej."
  - tactic: "Dostęp do poświadczeń"
    id: T1552.001
    name: "Unsecured Credentials: Credentials In Files"
    text: "Czytali pliki konfiguracyjne IIS i wdrożeń, w których mogą być hasła, i kopiowali klucze maszynowe ASP.NET z konfiguracji strony."
  - tactic: "Osłabianie zabezpieczeń"
    id: T1685
    name: "Disable or Modify Tools"
    text: "Niektórzy napastnicy najpierw uruchamiali narzędzia wyłączające antywirusa i EDR."
  - tactic: "Wpływ"
    id: T1496.001
    name: "Resource Hijacking: Compute Hijacking"
    text: "Instalowali konkurujące ze sobą koparki kryptowalut, m.in. XMRig, które zabijają nawzajem swoje procesy."
  - tactic: "Wpływ"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "12 grudnia zaszyfrowali pliki na kilku serwerach, głównie z Windows Server 2012 R2, po zatrzymaniu usług baz danych."
detect:
  - "W logach IIS szukaj nietypowo długich ścieżek w żądaniach, zakodowanych cudzysłowów drukarskich i znaków podziału wiersza Unicode (`%E2%80%9C`, `%E2%80%9D`, `%E2%80%A8`, `%E2%80%A9`) oraz wielu segmentów z kropkami. Sygnałem są też ścieżki prowadzące do `WinSxS` lub do pliku `default.aspx` w `aspnet_webadmin`."
  - "Ustaw alert, gdy proces roboczy IIS `w3wp.exe` uruchamia `vbc.exe`, `cmd.exe`, `whoami.exe` lub `hostname.exe` poza zwykłym wdrożeniem. Część ataków działa wyłącznie w pamięci wewnątrz `w3wp.exe`, więc szukaj też nowych plików `.aspx` w folderach stron i w Temporary ASP.NET Files."
  - "Nie ufaj kodom odpowiedzi: 200 może wrócić bez uruchomienia kodu, a 500 może pojawić się po udanym ataku."
  - "Szukaj nowych lokalnych kont administratorów, włączonego WinRM lub Pulpitu zdalnego, i nieznanych zaplanowanych zadań, niektórych nazwanych jak aktualizacje Microsoft Edge. Kolejny sygnał to niepodpisane programy udające usługi Windows, które otwierają tunele Cloudflare."
  - "Porównaj swoje logi ze wskaźnikami opublikowanymi przez Cisco Talos i Huntress: adresami IP, skrótami plików i adresami pobierania."
check:
  - "Zainstaluj aktualizację .NET Framework z 8 grudnia dla swojej wersji Windows i .NET, a potem uruchom ponownie cały serwer. Restart IIS ani odświeżenie pul aplikacji nie wystarczą. W większości wersji instaluje się ona osobno od zbiorczej aktualizacji Windows, więc sprawdź, czy są obie."
  - "Zainstaluj też pozaplanową aktualizację IIS z 10 grudnia (CVE-2026-105519). Zainstaluj również grudniową aktualizację Windows, która łata IIS2Bleed (CVE-2026-145705), osobną lukę w HTTP.sys mogącą ujawnić klucze maszynowe. Aktualizacja .NET nie obejmuje żadnej z nich."
  - "Jeśli nie da się zaktualizować od razu, ogranicz, kto może dotrzeć do podatnych stron. Tymczasowe ustawienia Microsoftu, takie jak wyłączenie starszej obsługi ścieżek w aplikacjach ASP.NET 4.x, mogą nie zatrzymać każdej odmiany ataku i nie zastępują aktualizacji."
  - "Windows Server 2012 i 2012 R2 nie dostają poprawki. Odetnij je od internetu lub schowaj za VPN i przenieś strony na wspierany system."
  - "Jeśli serwer był dostępny i niezałatany, uznaj go za przejęty. Najpierw zabezpiecz logi, potem odbuduj go lub wyczyść. Wymień klucze maszynowe ASP.NET i wszystkie hasła z jego plików konfiguracyjnych, także w przywróconych kopiach zapasowych: przywrócenie przywraca stare klucze. Aktualizacja nie usuwa napastnika, który już jest w środku."
  - "Nie podłączaj odizolowanego serwera z powrotem, zanim nie zostanie załatany: Huntress widziała, jak niektóre serwery atakowano ponownie w ciągu 5–15 minut."
unknown:
  - "Kto stoi za większością ataków. Badacze widzą wiele osobnych grup i zestawów narzędzi, od ekip z koparkami po brokerów dostępu, i żadnej nie powiązano z nazwaną grupą."
  - "Ile serwerów zaatakowano na świecie. Huntress liczy tylko to, co widzi u własnych klientów."
  - "Czy wykradzione klucze maszynowe zostaną użyte, by wrócić na serwery już po aktualizacji."
  - "Jak szeroko z luki skorzystają gangi ransomware. CISA oznacza ją jako znaną z kampanii ransomware, ale szyfrowanie zgłoszono na razie tylko na kilku serwerach."
  - "Czy w atakach użyto narzędzi AI. Dark Reading podaje, że Sophos potwierdził framework ARTEX w części ataków. Field Effect i Acronis mówią, że sam znacznik z jego nazwą niczego nie dowodzi."
jobs: [vulnerability-analyst, soc-analyst, incident-responder, threat-hunter, detection-engineer, security-administrator]
topics: [patch-management, vulnerability-prioritization, persistence-hunting, secrets-management, windows-event-logs, ai-vulnerability-discovery]
sources:
  - name: "CISA: Known Exploited Vulnerabilities Catalog"
    url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
  - name: "Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET"
    url: "https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet"
  - name: "Cisco Talos: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)"
    url: "https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/"
  - name: "Tenable: CVE-2026-142748 (NemesIIS): Frequently Asked Questions About Remote Code Execution in Microsoft IIS and ASP.NET Framework"
    url: "https://www.tenable.com/blog/cve-2026-142748-nemesiis-faq-remote-code-execution-in-microsoft-iis-asp-net-framework"
  - name: "TrustedSec: NemesIIS: CVE-2026-142748, Detection, and Response"
    url: "https://trustedsec.com/blog/nemesiis-detection-and-response"
  - name: "Acronis TRU: NemesIIS, 48 hours in: Who is exploiting CVE-2026-142748 and what do they want?"
    url: "https://www.acronis.com/en/tru/posts/nemesiis-48-hours-in-who-is-exploiting-cve-2026-142748-and-what-they-want/"
  - name: "Field Effect: NemesIIS: How the campaign evolved"
    url: "https://fieldeffect.com/blog/nemesiis-how-the-campaign-evolved"
  - name: "BleepingComputer: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks"
    url: "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks"
  - name: "Dark Reading: NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys"
    url: "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys"
---

IIS to serwer WWW Microsoftu wbudowany w Windows, a ASP.NET to framework, w którym napisano wiele stron i aplikacji biznesowych pod Windows. Klasyczny ASP.NET, działający na starszym .NET Framework, kompiluje strony w locie, gdy ktoś poprosi o nie po raz pierwszy. NemesIIS, CVE-2026-142748, to luka właśnie w tym kroku. Spreparowana ścieżka w żądaniu przemyca własny kod napastnika do tego, co jest kompilowane, a serwer go uruchamia. Bez logowania, bez wgrywania plików, jednym żądaniem. Microsoft ocenia lukę na 9,8 na 10.

Znalazł ją Adam Kues z Searchlight Cyber z pomocą modeli OpenAI i zgłosił 2 grudnia 2026 roku. Według Searchlight zaatakować da się nawet świeżo zainstalowany IIS z ASP.NET i domyślną stroną. Produkty zbudowane na tej platformie też mogą być narażone: w testach samego OpenAI luka uruchomiła kod na Exchange bez logowania. Microsoft załatał ją 8 grudnia, w Patch Tuesday, dla Windows 10, Windows 11 i Windows Server 2016–2025. Windows Server 2012 i 2012 R2 też są podatne, ale poprawki nie dostają. Wyszukiwanie w Shodanie, które przeprowadził badacz Kevin Beaumont, pokazało ponad 3,5 mln serwerów IIS w internecie. Nie na każdym działa podatny ASP.NET.

Kod proof of concept pojawił się tego samego dnia, a pierwsze ataki późnym wieczorem 8 grudnia. Do 9 grudnia wykorzystanie stało się masowe, a CISA dodała lukę do katalogu podatności, które są już atakowane. Huntress, która obserwuje serwery swoich klientów, widziała szczyt fali wieczorem 9 grudnia: około 145 nowo zaatakowanych serwerów na godzinę. Do 12 grudnia naliczyła co najmniej 3395 serwerów w około 3066 organizacjach. Wielu napastników tylko uruchamiało polecenia w rodzaju `whoami`, by sprawdzić dostęp, ale na prawie jednej trzeciej serwerów poszli dalej. Badacze opisują nie jedną kampanię, lecz tłum. Widzieli ekipy z koparkami kryptowalut walczące o te same maszyny, narzędzia wyłączające antywirusa, Cobalt Strike, ukryte konta administratorów, webshelle i kradzież poświadczeń.

Wielu od razu sięgało po klucze maszynowe ASP.NET, czyli sekrety, którymi strona podpisuje i szyfruje dane wysyłane do przeglądarek. Z wykradzionym kluczem napastnik może podrobić dane, którym serwer ufa, i znów uruchomić kod nawet po aktualizacji. Dlatego sama poprawka nie wystarczy: serwer, który był odsłonięty, potrzebuje nowych kluczy i nowych haseł. 12 grudnia Huntress zauważyła ransomware na kilku serwerach, głównie ze starym Windows Server 2012 R2. Microsoft wydał też 10 grudnia awaryjną poprawkę na drugą atakowaną lukę w IIS, CVE-2026-105519. Ten sam Patch Tuesday załatał IIS2Bleed, CVE-2026-145705, lukę w HTTP.sys, przez którą mogą wyciec klucze maszynowe.
