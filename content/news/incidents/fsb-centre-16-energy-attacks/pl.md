---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/fsb-centre-16-energy-attacks/
title: "Centrum 16 FSB: jedna jednostka rosyjskich szpiegów, dwa ataki na energetykę w Europie"
dek: "14 grudnia 2026 roku Wielka Brytania i Polska obwiniły tę samą jednostkę FSB o ataki na swoją energetykę, a Londyn objął ją sankcjami."
type: espionage
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "W Wielkiej Brytanii: jeden cel w sektorze energetycznym, którego rząd nie nazwał. W Polsce: co najmniej 30 farm wiatrowych i fotowoltaicznych oraz duża elektrociepłownia, 29 grudnia 2025 roku."
sector: "Energetyka"
entry: "W Polsce: firewalle Fortinet otwarte na internet, z domyślnymi hasłami i bez uwierzytelniania wieloskładnikowego, wynika z raportu CERT Polska. W Wielkiej Brytanii: nie ujawniono."
impact: "Polska: część urządzeń sterujących uszkodzono na stałe, ale prądu nikomu nie zabrakło. Londyn ocenia, że udany atak mógł zostawić zimą bez prądu 500 000 osób. Wielka Brytania: skutki były ograniczone, a dostawom energii nic nie zagrażało."
timeline:
  - date: 2025-03
    text: "Napastnicy są już w części polskich obiektów energetycznych, ustali później CERT Polska. Do lipca rozglądają się, kopiują dane i zbierają hasła."
  - date: 2025-12-29
    text: "Uderzają jednocześnie w około 30 polskich obiektów. Kasują komputery, wgrywają do sterowników złośliwe oprogramowanie układowe i odcinają personel. Prąd płynie dalej."
  - date: 2026-01
    text: "CERT Polska publikuje raport o ataku. Firmy z branży bezpieczeństwa różnią się co do tego, jaka grupa za nim stoi."
  - date: 2026-06
    text: "Celem ataku pada obiekt w brytyjskim sektorze energetycznym. Rząd tłumaczy szefom firm energetycznych, jak chronić systemy."
  - date: 2026-07
    text: "Wielka Brytania i UE oficjalnie obwiniają Centrum 16 o atak na Polskę. Brytyjska agencja NCSC z 18 instytucjami z 12 krajów opisuje, jak jednostka włamuje się do routerów."
  - date: 2026-12-14
    text: "Londyn ogłasza, że czerwcowy atak „niemal na pewno” przeprowadziło Centrum 16, i wpisuje je na listę sankcji: aktywa jednostki zamrożono."
  - date: 2026-12-14
    text: "Polskie MSZ podaje, że jednostka z bardzo wysokim prawdopodobieństwem zorganizowała i przeprowadziła ataki z grudnia 2025 roku. Rzecznik Kremla nazywa oskarżenia „całkowicie bezpodstawnymi”."
attack:
  - tactic: "Dostęp początkowy"
    id: T1133
    name: "External Remote Services"
    text: "Weszli przez urządzenia Fortinet FortiGate, które działały jako firewall i VPN i były otwarte na internet."
  - tactic: "Dostęp początkowy"
    id: T1078.001
    name: "Valid Accounts: Default Accounts"
    text: "Logowali się fabrycznymi hasłami: najpierw do firewalli, potem do sterowników, zabezpieczeń i innych urządzeń przemysłowych."
  - tactic: "Wpływ"
    id: T1495
    name: "Firmware Corruption"
    text: "Wgrali do urządzeń sterujących Hitachi Energy złośliwe oprogramowanie układowe, które je uszkodziło."
  - tactic: "Wpływ"
    id: T1485
    name: "Data Destruction"
    text: "Uruchomili wipery, czyli programy kasujące dane, na komputerach z Windows do nadzoru i sterowania obiektami."
  - tactic: "Wpływ"
    id: T1531
    name: "Account Access Removal"
    text: "Zresetowali urządzenia Moxa, a potem zmienili ich hasła i adresy sieciowe, żeby personel nie mógł się do nich dostać."
detect:
  - "Ustaw alert na każde logowanie fabrycznym kontem, na firewallach i na urządzeniach przemysłowych. Po konfiguracji nikt nie powinien go używać."
  - "Wypatruj wgrywania oprogramowania układowego, resetów do ustawień fabrycznych i zmian haseł poza planowanymi pracami."
  - "Szukaj logowań do VPN o dziwnych porach lub z nowych adresów. W Polsce napastnicy kręcili się w sieciach miesiącami, zanim uderzyli."
  - "Gdy kilka obiektów naraz traci łączność, traktuj to jak atak, dopóki nie okaże się inaczej."
check:
  - "Znajdź każde urządzenie z fabrycznym hasłem: firewalle, sterowniki, zabezpieczenia, konwertery portów, wbudowane konta FTP. Zmień wszystkie."
  - "Włącz uwierzytelnianie wieloskładnikowe na każdym VPN i zabierz panele zarządzania z internetu."
  - "Zaktualizuj oprogramowanie układowe sterowników i włącz blokadę niepodpisanych wersji. Według Hitachi Energy w zaatakowanych obiektach była ona wyłączona."
  - "Na routerach używaj tylko SNMP w wersji 3, ustaw silne, unikalne hasła i ogranicz dostęp do zarządzania. Wyłącz Cisco Smart Install, którego ta jednostka już nadużywała."
  - "Trzymaj kopie ustawień urządzeń offline i ćwicz ręczne sterowanie obiektem."
unknown:
  - "Jaką brytyjską organizację zaatakowano, jak napastnicy weszli i jak długo tam byli."
  - "Czy w czerwcu użyto tych samych sztuczek co w Polsce. Wielka Brytania nie opublikowała śladów technicznych."
  - "Skąd różnice we wcześniejszych ustaleniach. ESET powiązał polski atak z inną rosyjską grupą, Sandworm, a Dragos z grupą jej bliską. Dowody CERT Polska wskazywały na jednostkę, którą teraz nazwano."
  - "Czy UE także wpisze Centrum 16 na swoją listę sankcji."
jobs: [ot-security-engineer, ot-security-analyst, network-security-engineer, threat-intelligence-analyst, security-administrator, incident-responder]
topics: [ot-threats, ics-hardening, ot-remote-access, edge-device-hardening, password-policies, actor-attribution]
sources:
  - name: "GOV.UK: UK sanctions russian spies behind cyber-attack on Britain"
    url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
  - name: "Ministerstwo Spraw Zagranicznych: Oświadczenie MSZ ws. wrogich działań rosji w cyberprzestrzeni"
    url: "https://www.gov.pl/web/dyplomacja/oswiadczenie-msz-ws-wrogich-dzialan-rosji-w-cyberprzestrzeni"
  - name: "Government of Norway: Statement on the UK's attribution of russian cyber operations"
    url: "https://www.regjeringen.no/en/whats-new/statement-on-the-uks-attribution-of-russian-cyber-operations/id3197517/"
  - name: "SecurityWeek: Default ICS Credentials Exploited in Destructive Attack on Polish Energy Facilities"
    url: "https://www.securityweek.com/default-ics-credentials-exploited-in-destructive-attack-on-polish-energy-facilities/"
  - name: "ComplexDiscovery: UK names FSB Centre 16 in June energy-sector cyberattack and sanctions the unit"
    url: "https://complexdiscovery.com/uk-names-fsb-centre-16-in-june-energy-sector-cyberattack-and-sanctions-the-unit/"
  - name: "CyberDefence24: Polska i Wielka Brytania przypisały ataki FSB. Sojusznicy wyrażają solidarność"
    url: "https://cyberdefence24.pl/polityka-i-prawo/polska-i-wielka-brytania-przypisaly-ataki-fsb-sojusznicy-wyrazaja-solidarnosc"
---

14 grudnia 2026 roku dwa rządy obwiniły tę samą jednostkę obcych służb. Wielka Brytania ogłosiła, że Centrum 16, część rosyjskiej FSB, „niemal na pewno” zaatakowało w czerwcu cel w brytyjskim sektorze energetycznym. Według niej to pierwszy znany ofensywny cyberatak rosji na ten kraj. Nazwy celu nie ujawniono. Minister bezpieczeństwa Dan Jarvis miał go opisać jako niewielki.

Polska mówiła o starszym ataku. 29 grudnia 2025 roku napastnicy uderzyli w co najmniej 30 farm wiatrowych i fotowoltaicznych oraz dużą elektrociepłownię. Zdaniem Polski z bardzo wysokim prawdopodobieństwem zorganizowało to i przeprowadziło Centrum 16. Wielka Brytania i UE ogłosiły to już w lipcu. Polskie ustalenia pomogły Brytyjczykom rozpoznać sprawców czerwcowego ataku.

Polski przypadek pokazuje, jak prosta bywa droga do środka. W każdym obiekcie stał firewall Fortinet otwarty na internet, z domyślnym hasłem i bez drugiego kroku logowania. Za nim były kolejne urządzenia z fabrycznymi hasłami. Napastnicy kasowali komputery, psuli sterowniki złośliwym oprogramowaniem układowym i odcinali personel. Celowali w systemy, które nadzorują sieć, a nie w same turbiny. CERT Polska podaje, że nawet utrata wszystkich 30 obiektów nie zachwiałaby wtedy polskim systemem energetycznym.

Co się teraz zmieni? Sankcje zamrażają aktywa jednostki w Wielkiej Brytanii, jeśli jakieś tam ma, ale włamań nie zatrzymają. Ważniejsze jest publiczne ostrzeżenie. Londyn i Warszawę poparły Norwegia, Niemcy, Holandia i inne kraje. A firmy energetyczne w Europie dostały jasny sygnał: ta jednostka szuka haseł, których nikt nie zmienił.
