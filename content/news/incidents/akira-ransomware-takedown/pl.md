---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/akira-ransomware-takedown/
title: "Operacja Dystopia: policja wyłącza serwery gangu ransomware Akira"
dek: "9 grudnia 2026 roku policja z 12 krajów odebrała Akirze ponad 300 serwerów i domen; zatrzymano jedną osobę, ale żadnego znanego przywódcy."
type: takedown
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Grupa ransomware Akira i osoba podejrzana o utrzymywanie jej serwerów. Ofiar samej Akiry jest ponad 12 000 na świecie. Co najmniej 1830 ataków przypadło na USA, a ponad 200 ofiar to firmy szwajcarskie."
sector: "Cyberprzestępczość; ofiary są z każdej branży, także szkoły, szpitale i fabryki"
entry: "Jak Akira dostawała się do ofiar: przez wykradzione lub odgadnięte hasła VPN bez uwierzytelniania wieloskładnikowego. Także przez znane luki w produktach Cisco, Fortinet, SonicWall, Veeam i VMware."
impact: "Ponad 300 serwerów i domen przejętych lub wyłączonych, ponad 750 serwerów skopiowanych jako dowody i ponad 3 mln euro zajęte. W Rumunii zatrzymano jedną osobę. Dzięki ostrzeżeniom FBI dziesiątki organizacji uniknęły szyfrowania."
timeline:
  - date: 2023-04
    text: "Mniej więcej wtedy pojawia się Akira, podaje Departament Sprawiedliwości USA. Dokumenty sądowe łączą ją z ludźmi z Conti, starszego gangu ransomware."
  - date: 2024-04
    text: "Szwajcarska prokuratura federalna wszczyna postępowanie po atakach Akiry na tamtejsze firmy."
  - date: 2025-11
    text: "Śledczy zaczynają ostrzegać organizacje, że Akira już je wzięła na cel, jeszcze przed zaszyfrowaniem plików."
  - date: 2026-10
    text: "Szwajcarscy śledczy ustalają osobę podejrzaną o dostarczanie i obsługę serwerów Akiry i obejmują ją postępowaniem."
  - date: 2026-12-09
    text: "Dzień realizacji. Policja z 12 krajów przejmuje lub wyłącza serwery i domeny. Podejrzany zostaje zatrzymany podczas przeszukania w Rumunii."
  - date: 2026-12-10
    text: "Sąd w Bukareszcie decyduje o tymczasowym aresztowaniu podejrzanego."
  - date: 2026-12-14
    text: "Europol, Departament Sprawiedliwości USA i szwajcarska policja ogłaszają operację. FBI nazywa ją Operation Dystopia."
attack:
  - tactic: "Dostęp początkowy"
    id: T1078
    name: "Valid Accounts"
    text: "Logowali się do VPN wykradzionymi hasłami, często tam, gdzie nie było uwierzytelniania wieloskładnikowego."
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Wykorzystywali znane luki w niezaktualizowanych firewallach, VPN i serwerach kopii zapasowych."
  - tactic: "Dostęp do poświadczeń"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Próbowali kilku popularnych haseł na wielu kontach."
  - tactic: "Dowodzenie i kontrola (C2)"
    id: T1219
    name: "Remote Access Tools"
    text: "Utrzymywali dostęp zwykłymi programami do zdalnej pomocy, takimi jak AnyDesk."
  - tactic: "Dowodzenie i kontrola (C2)"
    id: T1572
    name: "Protocol Tunneling"
    text: "Ukrywali połączenia w tunelach Ngrok i Cloudflare Tunnel."
  - tactic: "Wynoszenie danych"
    id: T1048
    name: "Exfiltration Over Alternative Protocol"
    text: "Kopiowali pliki na zewnątrz przez RClone i WinSCP, narzędzia, których używają też administratorzy."
  - tactic: "Wpływ"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "Szyfrowali komputery z Windows i serwery z maszynami wirtualnymi (VMware ESXi, a w 2025 roku także Nutanix)."
  - tactic: "Wpływ"
    id: T1657
    name: "Financial Theft"
    text: "Żądali kryptowalut za odblokowanie systemów i za to, że nie opublikują wykradzionych plików."
detect:
  - "Szukaj RClone, WinSCP, AnyDesk, Ngrok i Cloudflare Tunnel na komputerach, na których nikt nie powinien ich używać."
  - "Ustaw alert na wiele nieudanych logowań do VPN, w których to samo hasło pada na różnych kontach."
  - "Pilnuj logowań do systemów zarządzania maszynami wirtualnymi (ESXi, Hyper-V, Nutanix). Akira szyfrowała czasem sieć w niecałą godzinę."
  - "Duży nocny transfer z serwera plików traktuj jak alarm. Kradzież następuje przed szyfrowaniem."
check:
  - "Włącz uwierzytelnianie wieloskładnikowe na każdym koncie VPN, zdalnego dostępu i poczty przez przeglądarkę."
  - "Zaktualizuj produkty, przez które wchodziła Akira: SonicWall (CVE-2024-40766), Cisco ASA i FTD (CVE-2023-20269, CVE-2020-3259) oraz Veeam Backup & Replication (CVE-2024-40711, CVE-2023-27532)."
  - "Trzymaj kopie zapasowe tam, gdzie nie usunie ich skradzione konto administratora, i testuj ich odtwarzanie."
  - "Jeśli ostrzega cię policja lub krajowe centrum cyberbezpieczeństwa, działaj tego samego dnia. W tej operacji powiadomiono ponad 1650 ofiar."
  - "Po ataku zgłoś go i zachowaj zaszyfrowane pliki. Darmowego narzędzia do odszyfrowania nie ogłoszono, więc nie ufaj „dekryptorom Akiry” z nieznanych stron."
unknown:
  - "Czy Akira wróci. Gangi ransomware często pojawiają się znów pod nową nazwą."
  - "Kim są jej przywódcy. O ich zatrzymaniu nic nie wiadomo, a szwajcarska policja mówi, że samych napastników jeszcze nie ustalono."
  - "Ile grupa zarobiła. FBI mówi o około 400 mln dolarów od samych ofiar z USA. Eurojust szacuje straty na świecie na ponad 355 mln euro."
  - "Czy na przejętych serwerach są klucze, które odblokowałyby pliki ofiar. Nikt o tym nie powiedział."
jobs: [cybercrime-investigator, incident-responder, threat-intelligence-analyst, soc-analyst, threat-hunter, incident-response-manager]
topics: [cybercrime-disruption, ransomware-response, ransomware-analysis, mfa-conditional-access, backup-resilience, data-exfiltration]
sources:
  - name: "US Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks"
    url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
  - name: "Eurojust (via EuropaWire): Eurojust and Europol coordinate 12-country crackdown on Akira ransomware network"
    url: "https://news.europawire.eu/eurojust-and-europol-coordinate-12-country-crackdown-on-akira-ransomware-network/2026/12/16/00/23/05/194939/"
  - name: "fedpol: Cybercrime: international operation against the 'AKIRA' group, with Switzerland playing a key role"
    url: "https://www.fedpol.admin.ch/en/newnsb/vnIhx6VzSTtZ"
  - name: "The Hacker News: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown"
    url: "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html"
  - name: "Cybersecurity Dive: Akira ransomware group disrupted in sweeping global crackdown"
    url: "https://www.cybersecuritydive.com/news/akira-ransomware-disruption/877323/"
  - name: "SOCRadar: Operation Dystopia: Akira Takedown Hits 300+ Servers and Domains"
    url: "https://socradar.io/blog/operation-dystopia-akira-ransomware-takedown/"
---

Akira to jedna z najaktywniejszych grup ransomware na świecie. Włamuje się do firmy, kopiuje pliki, szyfruje systemy i żąda kryptowalut. Jeśli ofiara nie płaci, grupa grozi publikacją łupu. Od 2023 roku śledczy naliczyli ponad 12 000 ofiar, od okręgów szkolnych po szpitale i fabryki.

9 grudnia 2026 roku policja z 12 krajów uderzyła jednocześnie. Europol nazywa to pierwszą szeroko skoordynowaną akcją przeciwko Akirze. Służby przejęły lub wyłączyły ponad 300 serwerów i domen i skopiowały ponad 750 serwerów. Zajęły też ponad 3 mln euro. W Rumunii zatrzymały 25-letniego obywatela Ukrainy. Jest podejrzany o hosting „kuloodporny”: miał wynajmować serwery i nie zważać na skargi, do czego służą. Winy mu nie udowodniono. Polskę reprezentowały Centralne Biuro Zwalczania Cyberprzestępczości i Prokuratura Okręgowa w Zielonej Górze.

Akta pokazują, jak działa taka grupa. Eurojust mówi, że przypominała firmę: sprawdzanie nowych, stałe role, pensje. Amerykańskie dokumenty sądowe opisują grupę z rosji, kierowaną przez dawnych szefów Conti. Według nich szefowie płacili też łapówki, by ich ludzi nie wcielono do wojska.

Najważniejsza może być cicha część operacji. Od listopada 2025 roku śledczy ostrzegali firmy, że Akira zaraz uderzy. Samo FBI powiadomiło ponad 1000 organizacji, a dziesiątki z nich uniknęły szyfrowania. Serwery da się z czasem zastąpić. Do tego momentu najlepsza obrona się nie zmienia: drugi krok logowania do VPN, aktualne firewalle i kopie zapasowe, których nikt nie usunie.
