---
# A weekly digest → lvlulcuma.com/pl/news/2026-w51/ (the folder name is the year and ISO week number)
title: "Na stacji tylko gotówka, a hakerzy czytają listę niezałatanych dziur"
dek: "Cyberataki uderzyły tego samego dnia w paliwowego giganta Orlen i energetyczny Tauron. Departament Sprawiedliwości USA potwierdził włamanie do jednego ze swoich systemów. Wielka Brytania i Polska obwiniły tę samą jednostkę rosyjskich służb o ataki na swoją energetykę. Do tego luka w Cisco na 10 z 10, uderzenie policji w ransomware Akira i podmienione aktualizacje programu do silników."
date: 2026-12-21   # when this digest was published
action: "Jeśli twój firewall Cisco ASA lub FTD przyjmuje zdalne połączenia VPN, zaktualizuj go teraz: luka jest już wykorzystywana, a obejścia nie ma."
stories:
  - title: "Cyberataki uderzają tego samego dnia w Orlen i Tauron, a na części stacji nie działają karty"
    type: ransomware
    text:
      - "Orlen to największa firma paliwowa w Polsce, z rafineriami i stacjami w kilku krajach. 17 grudnia poinformował o poważnym cyberataku. Na części stacji nie działały płatności kartą, a bazy paliw przestały wydawać paliwo. Niektóre stacje na Litwie i Słowacji na jakiś czas zamknięto. Samoloty na warszawskim Lotnisku Chopina dłużej czekały na tankowanie. Rafinerie pracowały bez przerwy. Wieczorem 18 grudnia Orlen podał, że wszystkie bazy znów działają, a na stacjach można płacić kartą."
      - "Kilka godzin po Orlenie Tauron poinformował, że ktoś mógł dotrzeć do danych osobowych wielu jego klientów. Minister cyfryzacji Krzysztof Gawkowski potwierdził, że w Orlenie użyto ransomware. Jego zastępca Dariusz Standerski powiedział, że dane Taurona zaszyfrowano, a sprawcy żądali okupu. Sam Tauron tego nie komentuje. Według Standerskiego te dwa ataki nie są powiązane. Atak na Orlen miał spowodować jak największe zniszczenia i może wskazywać na rosyjskie służby, mówi Standerski. Oficjalnie nikogo jeszcze nie obwiniono."
    notes:
      - label: "W liczbach"
        text: "W pewnym momencie na Litwie działało tylko 7 z 30 stacji Orlenu. Wczesnym popołudniem było ich już 25."
      - label: "Zastrzeżenie numeru PESEL"
        text: "Bezpłatna blokada, którą włącza się w aplikacji mObywatel, w banku, urzędzie gminy albo na poczcie. Dzięki niej bank nie powinien udzielić kredytu na twoje dane. Właśnie to Tauron zaleca swoim klientom."
    why: "Jeden atak na systemy biurowe i płatnicze w kilka godzin dało się odczuć na stacjach w kilku krajach, choć rafinerie nie stanęły. A Tauron ma około 6 mln klientów, więc wyciek może miesiącami karmić oszustów."
    do: "Klienci Taurona: zastrzeżcie numer PESEL. Nie ufajcie telefonom, SMS-om ani mailom o ataku, które proszą o kody, hasła lub pieniądze. Firmy: sprawdźcie, jak sprzedawać i dostarczać towar przy wyłączonych systemach IT."
    incident: orlen-tauron-cyberattacks
    sources:
      - name: "Notes from Poland: Polish state energy firms Orlen and Tauron hit by cyberattacks"
        url: "https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/"
      - name: "Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na rosję"
        url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
      - name: "Rzeczpospolita: Orlen wraca do normalnej pracy po cyberataku. Wszystkie bazy paliwowe działają"
        url: "https://energia.rp.pl/paliwa/art45660161-orlen-wraca-do-normalnej-pracy-po-cyberataku-wszystkie-bazy-paliwowe-dzialaja"
      - name: "Money.pl: Nie tylko Orlen. Tauron potwierdza cyberatak. Mówi, co powinni zrobić klienci"
        url: "https://www.money.pl/biznes/nie-tylko-orlen-tauron-potwierdza-cyberatak-jest-zalecenie-dla-klientow-7362654271232224a.html"
      - name: "Dark Reading: Hackers Hit 2 Polish Energy Companies, Cause Disruption"
        url: "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption"
  - title: "Departament Sprawiedliwości USA potwierdza włamanie kilka dni po załataniu NemesIIS"
    type: breach
    text:
      - "16 grudnia Departament Sprawiedliwości USA potwierdził cyberatak na stary, wycofywany już system i go wyłączył. Według Forbesa system ten rozsyła pracownikom alarmy w nagłych sytuacjach. Włamanie zauważyła firma Gambit, bo napastnicy zostawili własne logi otwarte w internecie. Gambit podaje, że weszli 10 grudnia przez NemesIIS, lukę w serwerze WWW Microsoftu załataną dwa dni wcześniej. Według firmy skopiowali bazy danych, w których najpewniej są numery telefonów i wiadomości tekstowe. Sam departament nie potwierdził kradzieży danych."
      - "Nie jest jedyny. 14 grudnia Reuters podał, że zhakowano dziesiątki urzędów federalnych, stanowych i lokalnych, wśród nich NASA i Departament Energii. 17 grudnia okazało się, że Departament Stanu wyłączył część systemów po „potencjalnym incydencie bezpieczeństwa”. Przyczyna nie jest znana, a departament twierdzi, że jego dane ochroniło szybkie łatanie. W wielu atakach przez NemesIIS badacze widzą ślady ARTEX, narzędzia, w którym włamują się agenci AI."
    notes:
      - label: "Co zaskakuje"
        text: "W środku napastnicy czytali cotygodniowe raporty samego departamentu o podatnościach, podaje Gambit. Dostali w ten sposób „uszeregowaną listę kolejnych serwerów do zaatakowania”."
      - label: "ARTEX"
        text: "Darmowy framework do włamań, który rozdziela zadania agentom AI: znajdź cel, napisz atak, spróbuj jeszcze raz. W październiku usunięto go z GitHuba, ale kopie wciąż krążą."
    why: "Od poprawki do włamania minęły tylko dwa dni. Gdy żmudną robotę wykonuje AI, łatka, która czeka na okno serwisowe w przyszłym tygodniu, może się spóźnić."
    do: "Jeśli używasz IIS z ASP.NET, zainstaluj grudniowe aktualizacje Microsoftu, uruchom serwer ponownie i zmień jego klucze maszynowe. Potem szukaj śladów włamania od 8 grudnia. Raporty o podatnościach chroń tak samo jak hasła."
    incident: us-justice-department-alert-hack
    sources:
      - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
        url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
      - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
        url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
      - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
        url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
      - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
        url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - title: "Wielka Brytania i Polska wskazują tę samą jednostkę rosyjskich szpiegów, która atakowała ich energetykę"
    type: espionage
    text:
      - "14 grudnia Wielka Brytania ogłosiła, że jednostka rosyjskiej FSB „niemal na pewno” zaatakowała w czerwcu cel w brytyjskim sektorze energetycznym. To Centrum 16. Londyn mówi, że to pierwszy znany ofensywny cyberatak rosji na Wielką Brytanię. Skutki były ograniczone, a dostawom energii nic nie zagrażało. Tego samego dnia Brytyjczycy wpisali jednostkę na listę sankcji. Zaatakowanego celu nie ujawnili."
      - "Tego samego dnia głos zabrało polskie MSZ. Według niego Centrum 16 z bardzo wysokim prawdopodobieństwem zorganizowało i przeprowadziło ataki na polską energetykę z 29 grudnia 2025 roku. Uderzyły one w co najmniej 30 farm wiatrowych i fotowoltaicznych oraz dużą elektrociepłownię. Prądu nikomu nie zabrakło. Zdaniem Londynu udany atak mógł zostawić bez prądu 500 000 osób w Polsce w środku zimy. Moskwa nazwała oskarżenia bezpodstawnymi."
    notes:
      - label: "Wiele nazw"
        text: "Firmy z branży bezpieczeństwa od lat śledzą Centrum 16, ale każda nazywa je inaczej. Energetic Bear, Berserk Bear, Dragonfly, Static Tundra i Ghost Blizzard: wszystkie te nazwy są na brytyjskiej liście."
      - label: "Atrybucja"
        text: "Publiczne wskazanie, kto stoi za atakiem. Rządy podają, jak bardzo są pewne: „niemal na pewno” to najwyższy stopień w Wielkiej Brytanii, około 95% lub więcej."
    why: "Oba ataki miały niszczyć, a nie wykradać tajemnice. Droga do środka była w Polsce prosta: firewalle w internecie z domyślnymi hasłami i bez drugiego kroku logowania."
    do: "Zmień wszystkie domyślne hasła na firewallach, routerach i urządzeniach przemysłowych. Włącz uwierzytelnianie wieloskładnikowe przy zdalnym dostępie. Brytyjczycy wzywają firmy energetyczne, by wzmocniły zabezpieczenia już teraz."
    incident: fsb-centre-16-energy-attacks
    sources:
      - name: "GOV.UK: UK sanctions russian spies behind cyber-attack on Britain"
        url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
      - name: "Ministerstwo Spraw Zagranicznych: Oświadczenie MSZ ws. wrogich działań rosji w cyberprzestrzeni"
        url: "https://www.gov.pl/web/dyplomacja/oswiadczenie-msz-ws-wrogich-dzialan-rosji-w-cyberprzestrzeni"
      - name: "ComplexDiscovery: UK names FSB Centre 16 in June energy-sector cyberattack and sanctions the unit"
        url: "https://complexdiscovery.com/uk-names-fsb-centre-16-in-june-energy-sector-cyberattack-and-sanctions-the-unit/"
      - name: "SecurityWeek: Default ICS Credentials Exploited in Destructive Attack on Polish Energy Facilities"
        url: "https://www.securityweek.com/default-ics-credentials-exploited-in-destructive-attack-on-polish-energy-facilities/"
  - title: "Luka na 10 z 10 w firewallach Cisco oddaje napastnikom urządzenie, które pilnuje sieci"
    type: vulnerability
    text:
      - "Wiele firm stawia firewall Cisco między swoją siecią a internetem, a pracownicy łączą się przez niego z domu. 16 grudnia Cisco ostrzegło przed luką właśnie w części, która obsługuje te połączenia. Każdy z internetu może bez logowania wysłać spreparowane żądania i wykonywać polecenia z pełną kontrolą nad firewallem. Cisco dało luce najwyższą możliwą ocenę: 10 na 10."
      - "Napastnicy wiedzieli pierwsi. Cisco podaje, że w listopadzie, pomagając klientowi w zgłoszeniu do wsparcia, dowiedziało się o atakach. Kto za nimi stoi i ile firm ucierpiało, tego nie mówi. Co dziwne, poprawka była już w aktualizacjach, które Cisco wydało we wrześniu. Amerykańska agencja CISA dała urzędom federalnym trzy dni na aktualizację."
    notes:
      - label: "Przewaga na starcie"
        text: "Firmy, które zainstalowały wrześniowe aktualizacje Cisco, były chronione na kilka miesięcy przed tym, zanim ktokolwiek powiedział im o luce."
      - label: "SSL VPN"
        text: "Sposób na dotarcie do sieci firmowej z dowolnego miejsca, przez szyfrowane połączenie ze stroną na firewallu. Ta strona musi być widoczna w internecie, więc napastnicy też do niej dotrą."
    why: "Firewall widzi cały ruch i często przechowuje hasła oraz klucze VPN. Kto nim steruje, ten jest już w sieci, choć nie dotknął żadnego komputera."
    do: "Zaktualizuj ASA i FTD do poprawionej wersji. Cisco poleca nowsze wydania z osobnego biuletynu o SSL VPN, bo zamykają więcej dziur. Potem sprawdź, czy od listopada nie było niewyjaśnionych awarii i restartów. Luka to CVE-2026-131524."
    incident: cisco-asa-ftd-vpn-flaw
    sources:
      - name: "Cisco: Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability"
        url: "https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html"
      - name: "BleepingComputer: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks"
        url: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
      - name: "Canadian Centre for Cyber Security: Cisco security advisory (AV26-1273) – Update 1"
        url: "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273"
  - title: "Policja z 12 krajów uderza w Akirę, jedną z największych grup ransomware"
    type: takedown
    text:
      - "Akira włamuje się do firm, kradnie pliki, szyfruje systemy i żąda pieniędzy. Pojawiła się w 2023 roku i według unijnej agencji Eurojust ma na koncie ponad 12 000 ofiar na świecie. 14 grudnia policja ogłosiła pierwszą dużą wspólną operację przeciwko niej, o nazwie Dystopia. 9 grudnia służby przejęły lub wyłączyły ponad 300 serwerów i domen. Zajęły też ponad 3 mln euro w kryptowalutach i innych środkach."
      - "W Rumunii zatrzymano jedną osobę. Jest podejrzana o wynajmowanie grupie serwerów, za którymi się ukrywała. O zatrzymaniu przywódców nic nie wiadomo. Amerykańskie dokumenty sądowe opisują grupę z rosji, którą kierują ludzie z Conti, starszego gangu ransomware. Śledczym udało się też wyprzedzić grupę. FBI ostrzegło ponad 1000 organizacji, że mogą zostać zaatakowane, a dziesiątki z nich uniknęły szyfrowania. W operacji brało udział polskie Centralne Biuro Zwalczania Cyberprzestępczości."
    notes:
      - label: "Praca biurowa"
        text: "Akira działała jak firma, mówią śledczy. Nowych ludzi sprawdzano, przydzielano im rolę i płacono pensję, a z okupów opłacano biura."
      - label: "Podwójne wymuszenie"
        text: "Zanim napastnicy zaszyfrują pliki, najpierw je kradną. Potem żądają pieniędzy dwa razy: za odblokowanie systemów i za to, że nie opublikują łupu."
    why: "Bez serwerów i pieniędzy grupa musi się odbudować, a to trwa. Gangi ransomware często jednak wracają pod nową nazwą, a darmowego narzędzia do odszyfrowania nikt nie ogłosił."
    do: "Akira często wchodziła dzięki wykradzionym hasłom VPN albo starym lukom w firewallach i programach do kopii zapasowych. Załataj najpierw je i włącz uwierzytelnianie wieloskładnikowe na każdym koncie VPN. Jeśli ktoś cię zaatakował, zgłoś to policji: robi to mniej niż jedna ofiara na pięć."
    incident: akira-ransomware-takedown
    sources:
      - name: "US Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks"
        url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
      - name: "Eurojust (via EuropaWire): Eurojust and Europol coordinate 12-country crackdown on Akira ransomware network"
        url: "https://news.europawire.eu/eurojust-and-europol-coordinate-12-country-crackdown-on-akira-ransomware-network/2026/12/16/00/23/05/194939/"
      - name: "The Hacker News: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown"
        url: "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html"
      - name: "Cybersecurity Dive: Akira ransomware group disrupted in sweeping global crackdown"
        url: "https://www.cybersecuritydive.com/news/akira-ransomware-disruption/877323/"
  - title: "Podmienione aktualizacje programu do silników wgrały złodzieja haseł na ponad 1000 komputerów"
    type: supply-chain
    text:
      - "DEUTZ produkuje silniki do ciągników, koparek i innych ciężkich maszyn. Mechanicy podłączają laptop z programem SerDia, żeby znaleźć usterkę. 14 grudnia Microsoft opisał, jak napastnicy obrócili aktualizacje SerDia przeciwko jej użytkownikom. Włamali się do hostingu, z którego one pochodzą. Od 2 grudnia narzędzie aktualizacji wgrywało ich skrypty na ponad 1000 komputerów w setkach firm."
      - "Przy następnym logowaniu skrypty szukały zapisanych haseł, ciasteczek przeglądarki, ustawień VPN i kluczy do chmury. Microsoft nie zdołał potwierdzić, że pliki faktycznie wysłano. Uderzyło go za to tempo: napastnicy zmienili skrypt siedem razy w niecałe dwie godziny. Microsoft uważa, że pracował framework AI do włamań, możliwe, że kopia ARTEX. Nie ma jednak pewności, który."
    notes:
      - label: "Co ich zdradziło"
        text: "Liczba 9911 była wszędzie: w folderze, w skryptach i w adresie, na który raportowały. Według Microsoftu ARTEX numeruje swoje zadania w ten sam sposób."
      - label: "Atak na łańcuch dostaw"
        text: "Zamiast atakować każdą firmę z osobna, napastnicy wchodzą do czegoś, czemu wszystkie ufają, na przykład do aktualizacji programu. Jedno włamanie dociera wtedy do wszystkich użytkowników."
    why: "Narzędzia aktualizacji działają same i z założenia mają zaufanie. A na laptopie w warsztacie często są klucze nie tylko do jego sieci, ale też do sieci i maszyn klientów."
    do: "Jeśli używasz SerDia, zablokuj jej narzędzie aktualizacji, dopóki DEUTZ nie potwierdzi, że jest bezpieczne. Poszukaj plików z „zz9911” w nazwie. Jeśli je znajdziesz, postaw komputer od nowa i zmień wszystkie hasła i klucze, które na nim były. Ponowna instalacja SerDia nie wystarczy."
    incident: deutz-serdia-update-hijack
    sources:
      - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
      - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
      - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
        url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Xbox sam publikuje twoje osiągnięcie, a potem cię za nie zawiesza"
  text:
    - "Przejdź zestaw głównych misji w Grand Theft Auto VI, a dostaniesz osiągnięcie o bardzo wulgarnej nazwie. Wymyślili ją twórcy gry, nie ty. Potem Xbox sam pokazuje je twoim znajomym."
    - "Niektórzy na ten widok klikali „Zgłoś”. Automatyczna moderacja Xboxa czytała brzydkie słowa i zawieszała graczy. Na Reddicie pisali, że blokada trwała dwa dni i nie dało się od niej odwołać."
    - "14 grudnia Xbox przyznał, że część kont „nasze systemy zawiesiły niesłusznie”. Błąd naprawiono i zaczęto zdejmować blokady. Dobre przypomnienie: robot z przyciskiem zgłoszeń robi to, co mu kazano, a nie to, co sprawiedliwe."
  sources:
    - name: "Shacknews"
      url: "https://www.shacknews.com/article/151666/xbox-ai-moderation-fail-gta-6"
    - name: "TechSpot"
      url: "https://www.techspot.com/news/114951-xbox-suspended-players-unlocking-gta-vi-achievement-containing.html"
---

W tym tygodniu napastnicy wchodzili przez to, czemu firmy ufają: firewall, narzędzie aktualizacji, serwer WWW załatany za późno. Ataki na energetykę pokazały drugą stronę: gdy stają systemy biurowe, stają też dystrybutory i płatności. Dlatego najpierw łataj to, co widać z internetu, i ćwicz pracę bez komputerów. A policja pokazała, że serwery mogą stracić też napastnicy.
