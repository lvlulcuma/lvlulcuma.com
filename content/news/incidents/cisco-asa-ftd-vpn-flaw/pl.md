---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/cisco-asa-ftd-vpn-flaw/
title: "CVE-2026-131524: luka w firewallach Cisco, o której napastnicy wiedzieli przed klientami"
dek: "Cisco ujawniło lukę ocenioną na 10 z 10 dopiero 16 grudnia 2026 roku: miesiąc po wykryciu ataków i trzy miesiące po poprawce."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-16        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Organizacje z urządzeniami Cisco Secure Firewall ASA lub FTD, które przyjmują zdalne połączenia VPN (SSL VPN albo IKEv2 z usługami klienckimi). Cisco nie mówi, kogo zaatakowano. Firewall Management Center nie jest podatny."
sector: "Każda organizacja z takimi firewallami"
entry: "CVE-2026-131524, błąd pamięci (przepełnienie bufora na stercie) w serwerze WWW VPN na firewallu. Spreparowane żądania z internetu, bez logowania, pozwalają uruchomić kod jako root, czyli konto z pełną kontrolą."
impact: "Pełna kontrola nad firewallem albo awaria, która odcina sieć. Cisco potwierdza prawdziwe ataki, ale nie podaje liczby ofiar."
timeline:
  - date: 2026-09
    text: "Cisco wydaje dla swoich firewalli aktualizacje wzmacniające zabezpieczenia. Poprawka tej luki jest w środku, ale o samej luce Cisco nie informuje."
  - date: 2026-11
    text: "Zespół bezpieczeństwa Cisco dowiaduje się, że napastnicy używają luki. Wychodzi to na jaw przy zgłoszeniu klienta do wsparcia."
  - date: 2026-12-16
    text: "Cisco ujawnia lukę z oceną 10,0 i podaje, że obejścia nie ma. Tego samego dnia wydaje drugi biuletyn, o innych lukach w SSL VPN."
  - date: 2026-12-16
    text: "CISA dodaje lukę do katalogu wykorzystywanych podatności i daje amerykańskim urzędom federalnym czas do 19 grudnia. Kanadyjskie centrum cyberbezpieczeństwa publikuje listę bezpiecznych wersji."
attack:
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Napastnicy wysyłają spreparowane żądania do strony VPN na firewallu w internecie. Hasło nie jest potrzebne."
detect:
  - "Cisco nie opublikowało śladów ataku dla tej luki. Szukaj więc dziwnych zachowań samego firewalla."
  - "Sprawdź, czy od początku listopada nie było awarii, restartów i przełączeń na urządzenie zapasowe, których nikt nie umie wyjaśnić."
  - "Szukaj nowych kont lokalnych, reguł dostępu lub profili VPN, wyłączonego logowania zdarzeń i luk w logach."
  - "Ustaw alert, gdy firewall sam otwiera połączenia do komputerów w twojej sieci albo do nieznanych adresów w internecie."
  - "Porównaj sesje VPN z logowaniami. Sesja bez pasującego logowania wymaga wyjaśnienia."
check:
  - "Sprawdź, czy problem dotyczy twojej sieci. Na ASA szukaj w ustawieniach `webvpn` z wierszem `enable` albo `crypto ikev2 enable` z `client-services`. Na FTD szukaj polityki zdalnego dostępu VPN."
  - "Zaktualizuj ASA co najmniej do 9.16.4.103, 9.18.4.94, 9.20.4.49, 9.22.3.26, 9.23.1.47 lub 9.24.1.26, zależnie od swojej linii wersji."
  - "Zaktualizuj FTD co najmniej do 7.0.10, 7.2.12, 7.4.8, 7.6.6, 7.7.13, 10.0.2 lub 10.1.0."
  - "Jeszcze lepiej weź nowsze wydania z biuletynu o SSL VPN z tego samego dnia. Zamykają też pozostałe luki. Właściwe dla twojego urządzenia pokaże Cisco Software Checker."
  - "Jeśli nie możesz teraz zaktualizować, rozważ wyłączenie zdalnego VPN na interfejsach od strony internetu. To nie jest oficjalne obejście i odetnie pracowników zdalnych."
  - "Jeśli podejrzewasz włamanie, najpierw zabezpiecz dowody i otwórz zgłoszenie w Cisco. Potem zaktualizuj urządzenie, przywróć ustawienia fabryczne i odtwórz konfigurację z czystej kopii."
  - "Po włamaniu zmień wszystkie sekrety, które znał firewall: hasła lokalne, klucze VPN, certyfikaty i konta, którymi łączy się z twoim katalogiem użytkowników."
unknown:
  - "Kto stoi za atakami i kiedy naprawdę się zaczęły. Cisco mówi tylko, kiedy samo się dowiedziało."
  - "Ile firewalli przejęto i co napastnicy robili dalej."
  - "Czy we wrześniu Cisco wiedziało, że łata właśnie tę lukę. BleepingComputer pisze, że to niejasne."
  - "Ile firewalli widocznych w internecie wciąż działa na starych wersjach."
jobs: [network-security-engineer, vulnerability-analyst, security-administrator, incident-responder, soc-analyst, forensics-analyst]
topics: [edge-device-hardening, edge-device-incidents, patch-management, secure-remote-access, ngfw-operations, exploitation-trends]
sources:
  - name: "Cisco: Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability"
    url: "https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html"
  - name: "Canadian Centre for Cyber Security: Cisco security advisory (AV26-1273) – Update 1"
    url: "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273"
  - name: "CISA: Known Exploited Vulnerabilities Catalog"
    url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
  - name: "BleepingComputer: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks"
    url: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
  - name: "ThreatDefence: Cisco ASA CVE-2026-131524 VPN RCE: Patching and Hunting"
    url: "https://threatdefence.com/article/cisco-asa-ftd-cve-2026-131524-vpn-rce-patching-hunting"
  - name: "KBY Technologies: Cisco ASA FTD CVE-2026-131524: Exploited 10.0 VPN Flaw"
    url: "https://www.kbytechnologies.com/news-security/cisco-asa-ftd-cve-2026-131524-vpn-web-server-rce-exploited-cisa-19-december"
---

Firewall stoi między siecią firmy a internetem i decyduje, co przepuścić. Modele Cisco ASA i FTD często mają też drugie zadanie: przez nie pracownicy łączą się z domu za pomocą VPN. Służy do tego mały serwer WWW widoczny w internecie. CVE-2026-131524 to błąd właśnie w nim. Źle obchodzi się z fragmentem pamięci, więc specjalnie zbudowane żądanie może zmusić go do uruchomienia kodu napastnika.

Kod działa jako root, czyli z pełną kontrolą nad urządzeniem, a hasło nie jest potrzebne. Stąd ocena 10 na 10. Napastnik może zmienić reguły, czytać to, co przechodzi przez firewall, albo ruszyć z niego dalej w głąb sieci. Jeśli atak się nie uda, urządzenie może się zawiesić, a razem z nim padnie sieć.

Kolejność zdarzeń jest nietypowa. Poprawka wyszła we wrześniu 2026 roku, w pakiecie ogólnych aktualizacji wzmacniających zabezpieczenia. W listopadzie, pomagając klientowi, Cisco odkryło, że luka jest już używana w atakach. Wszystkim powiedziało o tym 16 grudnia. Kto zainstalował wrześniowe aktualizacje, był chroniony i o tym nie wiedział. Kto je odłożył, nie miał pojęcia, jak wiele ryzykuje.

Jest jeszcze jeden haczyk. Wrześniowe wersje łatają tę lukę, ale nie inne luki VPN, o których Cisco poinformowało tego samego dnia. Dlatego zaleca przejście od razu na najnowsze wydania. Nikt nie powiedział, kim są napastnicy, i nie ma listy śladów do szukania. Najlepszą wskazówką są więc dziwactwa samego firewalla, na przykład restart, którego nikt nie umie wyjaśnić.
