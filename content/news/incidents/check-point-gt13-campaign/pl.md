---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/check-point-gt13-campaign/
title: "GT13 i Check Point: jak grupa, która prawdopodobnie pracuje z AI, przejęła konsole firewalli w 22 organizacjach"
dek: "23 listopada 2026 roku GreyNoise podała, że nieznana grupa, którą nazywa GT13, przez błąd Check Pointa załatany w lipcu przejęła 24 serwery Security Management Server w 22 organizacjach z 17 krajów, skopiowała bazy firewalli i urzędy certyfikacji oraz zdjęła polityki bezpieczeństwa."
type: vulnerability
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-23        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Co najmniej 22 organizacje w 17 krajach: w Wielkiej Brytanii, Irlandii, Francji, Holandii, Grecji, Niemczech, Austrii, Bułgarii, Polsce, Indiach, Tajlandii, Wietnamie, Korei Południowej, Hongkongu, Chinach, Australii i USA. GreyNoise ich nie wymienia."
sector: "Usługi finansowe, energetyka, administracja, transport, górnictwo, inżynieria i produkcja"
entry: "Bazą był serwer plików Rejetto HFS przejęty przez CVE-2026-61500. Na serwerach Check Point Security Management Server grupa uruchamiała skrypt na CVE-2026-16232, obejście uwierzytelniania, które Check Point załatał w lipcu. GreyNoise nie ustaliła, kiedy i jak dokładnie grupa po raz pierwszy dostała się na te serwery."
impact: "Skopiowane bazy firewalli i wewnętrzne urzędy certyfikacji, certyfikat wystawiony przez napastników i zdjęte polityki bezpieczeństwa, co wyłącza ochronę firewalla. GreyNoise uważa, że kampania trwa."
timeline:
  - date: 2026-07
    text: "Check Point ujawnia i łata CVE-2026-16232 (sk185169), a we wrześniu wydaje kolejną aktualizację, podaje Cybersecurity Dive."
  - date: 2026-10-02
    text: "Napastnicy przez CVE-2026-61500 podrabiają sesję administratora na serwerze plików Rejetto HFS. Od tego zaczyna się aktywność prześledzona przez GreyNoise."
  - date: 2026-10-05
    text: "Dodają na serwerze HFS własne haki (hooks), a do pliku authorized_keys konta root własny klucz SSH."
  - date: 2026-10-20
    text: "Uruchamiają serwer do wysyłania plików, instalują Nmap i Chisel i otwierają przez Chisel odwrotne proxy do sieci jednej z ofiar."
  - date: 2026-10-20
    text: "Z komputera tej ofiary skrypt na CVE-2026-16232 do 26 października uruchamia ponad 100 zadań na kilku serwerach zarządzania: kopiuje bazę firewalla i wewnętrzny urząd certyfikacji, wystawia certyfikat pivot.p12 i zdejmuje polityki bezpieczeństwa."
  - date: 2026-10-21
    text: "Szerokie skanowanie portów i próby wykorzystania błędów w innych systemach pierwszej ofiary."
  - date: 2026-10-26
    text: "Zbiorcze zadanie z certyfikatami trafia naraz na 24 przejęte serwery, u pierwszej ofiary i 21 innych organizacji. Na wszystkich kończy się błędem."
  - date: 2026-11-02
    text: "Napastnicy dodają regułę nftables, która odrzuca pakiety IPv4 z opcjami IP. To ostatnia aktywność, jaką zobaczyła GreyNoise."
  - date: 2026-11-23
    text: "GreyNoise publikuje raport ze wskaźnikami, po wcześniejszym ostrzeżeniu ofiar bezpośrednio albo przez partnerów rządowych i krajowe zespoły CERT."
  - date: 2026-11-25
    text: "Check Point mówi The Hacker News, że kampania nie oznacza nowej podatności ani nowej techniki ataku, i prosi klientów o instalację dostępnych aktualizacji."
attack:
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Przejęli dostępny z internetu serwer Rejetto HFS przez CVE-2026-61500, a na serwerach zarządzania Check Point wykorzystali CVE-2026-16232. GreyNoise wymienia jeszcze dziesięć znanych błędów, które grupa wykorzystała lub próbowała wykorzystać."
  - tactic: "Utrzymanie dostępu"
    id: T1098.004
    name: "Account Manipulation: SSH Authorized Keys"
    text: "Dodali własny klucz SSH do `authorized_keys` konta root na serwerze HFS."
  - tactic: "Dowodzenie i kontrola (C2)"
    id: T1090
    name: "Proxy"
    text: "Przez odwrotne proxy Chisel docierali do sieci ofiary, a działali z adresów ExpressVPN i przejętych urządzeń Check Point."
  - tactic: "Rozpoznanie systemu"
    id: T1046
    name: "Network Service Discovery"
    text: "Skanowali sieci ofiar Nmapem."
  - tactic: "Dostęp do poświadczeń"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Skrypty w Pythonie próbowały domyślnych, słabych i związanych z ofiarą haseł na portalach logowania i w SSH."
  - tactic: "Dostęp do poświadczeń"
    id: T1649
    name: "Steal or Forge Authentication Certificates"
    text: "Skopiowali wewnętrzne urzędy certyfikacji i wystawili certyfikat `pivot.p12`."
  - tactic: "Osłabianie zabezpieczeń"
    id: T1686
    name: "Disable or Modify System Firewall"
    text: "Zadaniami zarządzania zdejmowali polityki bezpieczeństwa, co wyłącza ochronę firewalla."
detect:
  - "Na serwerach zarządzania Check Point szukaj zadań lub skryptów, których nikt nie planował, eksportu bazy firewalla albo wewnętrznego urzędu certyfikacji, nowych certyfikatów w rodzaju `pivot.p12` i polityk zdjętych bez zaplanowanej zmiany."
  - "Sprawdź `/root/.ssh/authorized_keys` na dostępnych z internetu serwerach z Linuksem pod kątem kluczy, których nikt nie dodawał, a `/etc/ld.so.preload` pod kątem wpisu w rodzaju `/usr/lib/.libproc.so`: GreyNoise zobaczyła go w komunikacie o błędzie i mówi, że może wskazywać na implant."
  - "Wypatruj tuneli Chisel i skanów Nmapa z serwerów, które nie powinny ich uruchamiać, oraz połączeń z interfejsami zarządzania z adresów ExpressVPN (AS206092)."
  - "Poszukaj w logach domeny `newpayapp.com` i jej subdomen oraz user agenta `Mozilla/5.0 (X11; Linux x86_64) research`. GreyNoise opublikowała pełną listę adresów IP."
check:
  - "Zainstaluj poprawkę Check Pointa na CVE-2026-16232 (sk185169) i stosuj jego zalecenia: dostęp do Security Management Server tylko z zaufanych sieci i adresów IP."
  - "Zabierz z internetu narzędzia do udostępniania plików, takie jak Rejetto HFS, albo je zaktualizuj: bazą grupy był serwer HFS przejęty przez CVE-2026-61500."
  - "Wymień domyślne i słabe hasła na portalach VPN i przy logowaniu przez SSH, bo grupa je zgadywała."
  - "Jeśli twoja organizacja mogła ucierpieć, uznaj wewnętrzny urząd certyfikacji za skradziony: wymień go i wystawione przez niego certyfikaty i sprawdź polityki zainstalowane na każdej bramie."
unknown:
  - "Kim jest GT13. GreyNoise nie łączy grupy z żadną znaną grupą, krajem ani motywem, a domena zarejestrowana z wietnamskim adresem może być przypadkiem."
  - "Jak i kiedy dokładnie grupa po raz pierwszy dostała się na serwer zarządzania każdej ofiary."
  - "Ile zrobiła AI. GreyNoise podejrzewa, że modele językowe i agenci AI wykonali dużą część skanowania, ataków i pisania narzędzi, ale widziała też człowieka przy klawiaturze."
  - "Czy kampania trwa. GreyNoise straciła ją z oczu około 2 listopada i uważa, że trwa dalej."
  - "Co napastnicy zrobili ze skopiowanymi bazami firewalli i certyfikatami."
jobs: [network-security-engineer, threat-hunter, incident-responder, vulnerability-analyst, threat-intelligence-analyst]
topics: [firewall-rule-management, edge-device-incidents, patch-management, ai-enabled-threats, pki-incident-response]
sources:
  - name: "GreyNoise: An Active Intrusion Campaign Against Check Point Security Management Servers"
    url: "https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign"
  - name: "The Hacker News: Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign"
    url: "https://thehackernews.com/2026/11/hackers-compromise-24-check-point.html"
  - name: "Security Affairs: GT13: AI-Assisted Hackers Target 22 Organizations Through Check Point Servers"
    url: "https://securityaffairs.com/203946/hacking/gt13-ai-assisted-hackers-target-22-organizations-through-check-point-servers.html"
  - name: "Cybersecurity Dive: AI-enabled campaign targets Check Point Security Management servers"
    url: "https://www.cybersecuritydive.com/news/ai-enabled-campaign-targets-check-point-security-management-servers/875622/"
---

Check Point produkuje firewalle. Firmy nie konfigurują każdego z nich ręcznie: zarządzają wszystkimi z serwera Check Point Security Management Server, który przechowuje reguły i certyfikaty i rozsyła je do firewalli. Kto kontroluje ten serwer, ten decyduje, co firewalle przepuszczają.

23 listopada 2026 roku firma GreyNoise, która śledzi cyberzagrożenia, podała, że grupa nazywana przez nią GT13 („GreyNoise Threat 13”) włamała się do 24 takich serwerów należących do co najmniej 22 organizacji w 17 krajach, z sektorów od finansów i energetyki po administrację i górnictwo. GreyNoise potwierdza aktywność od 17 października do 2 listopada, a jej oś czasu zaczyna się wcześniej, 2 października. Sieć czujników GreyNoise, która przyciąga skany i ataki, zarejestrowała ponad 1400 sesji sieciowych, 800 wierszy poleceń i 1200 plików grupy, w tym ponad 30 skryptów w Pythonie i pliki z listami adresów ofiar. Na podstawie tych list GreyNoise ostrzegła ofiary bezpośrednio albo przez rządy i krajowe zespoły CERT.

Najpierw grupa przejęła serwer plików Rejetto HFS przez CVE-2026-61500 i zrobiła z niego bazę: dodała własny klucz SSH i zainstalowała Nmap oraz narzędzie do tunelowania Chisel. Już z sieci jednej z ofiar skrypt na CVE-2026-16232, obejście uwierzytelniania załatane przez Check Point w lipcu, uruchomił ponad 100 zadań na serwerach zarządzania. Napastnicy skopiowali bazy firewalli i wewnętrzne urzędy certyfikacji, wystawili certyfikat pivot.p12 i zdjęli polityki bezpieczeństwa. Zgadywali też domyślne i słabe hasła i wykorzystali lub próbowali wykorzystać dziesięć innych znanych błędów. Działali z adresów ExpressVPN i z przejętych urządzeń Check Point.

GreyNoise podejrzewa, że GT13 ma „dojrzały ofensywny aparat oparty na AI”: według niej grupa używała modeli językowych i agentów AI do skanowania, ataków i pisania narzędzi, choć przy klawiaturze siedzieli też ludzie. Nie łączy GT13 z żadną znaną grupą ani krajem. Check Point podkreśla, że to nie jest nowy błąd ani nowa technika, i prosi klientów o instalację dostępnych aktualizacji i ograniczenie dostępu do serwerów zarządzania.
