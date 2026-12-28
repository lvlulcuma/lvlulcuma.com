---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/anacron-debian-backdoor/
title: "Backdoor w anacronie: rok w kodzie Debiana, zatrzymany przed stabilnym wydaniem"
dek: "24 grudnia 2026 roku Google ujawniło backdoor, który przez rok siedział w pakiecie anacron dla Debiana i mógł uruchomić jeden plik jako root."
type: supply-chain
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Komputery z anacronem od 2.3-46 do 2.3-53: Debian testing i unstable, Kali Linux, Ubuntu 26.10 i niektóre systemy na nich oparte. Debian 12 i 13 oraz wydania LTS Ubuntu go nie dostały."
sector: "Wszyscy, którzy używają tych wersji Linuksa: programiści, testerzy, zespoły bezpieczeństwa i użytkownicy komputerów stacjonarnych"
entry: "Zmiana w pakiecie anacron dla Debiana w grudniu 2025 roku. Kontrybutor poprosił o funkcję sprawdzania skrótów, a potem sam ją napisał, chowając w środku backdoor. Żeby go użyć, napastnik musi już umieć położyć plik w /tmp."
impact: "Kto zdoła położyć w /tmp jedyny pasujący plik o rozmiarze 4 KB, ten dostanie jego uruchomienie jako root, z pełną kontrolą. O atakach nie słychać. Nie wiadomo, jaki plik do niego pasuje."
timeline:
  - date: 2025-11
    text: "Kontrybutor zgłasza w Debianie błąd z prośbą, żeby anacron sprawdzał skróty swoich zadań."
  - date: 2025-12-18
    text: "Wersja 2.3-46 dodaje tę funkcję, a w środku ukryty backdoor. Trafia do Debiana unstable, testing i experimental."
  - date: 2026-10-15
    text: "Wychodzi Ubuntu 26.10 z anacronem 2.3-50ubuntu1, który zawiera backdoor. W instalacjach desktopowych jest domyślnie."
  - date: 2026-12-23
    text: "Podczas przeglądu pakietów Debiana zespół bezpieczeństwa Google znajduje backdoor i poufnie zgłasza go Debianowi."
  - date: 2026-12-24
    text: "Zespół bezpieczeństwa Debiana usuwa kod w wersji 2.3-53.1. Google publikuje szczegóły na liście oss-security, a luka dostaje numer CVE-2026-159651."
  - date: 2026-12-25
    text: "Ubuntu wydaje poprawioną wersję 2.3-50ubuntu1.1. Kali bierze poprawioną 2.3-53.1 od Debiana."
attack:
  - tactic: "Dostęp początkowy"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Wbudowali backdoor w sam pakiet anacron jako nową funkcję, więc dystrybucje Linuksa same dostarczyły go użytkownikom."
  - tactic: "Ukrywanie się"
    id: T1027
    name: "Obfuscated Files or Information"
    text: "Schowali tajny skrót, zakodowany w Base64, w komunikacie o błędzie w kodzie źródłowym."
detect:
  - "Uruchom `apt-cache policy anacron` i spójrz na wiersz Installed. Backdoor jest w wersjach od 2.3-46 do 2.3-53, a „(none)” oznacza, że anacron nie jest zainstalowany."
  - "Uważaj na pułapkę w Ubuntu: 2.3-50ubuntu1 jest podatna, a 2.3-50ubuntu1.1 poprawiona. Różnią się tylko „.1”."
  - "Poszukaj w /tmp plików o nazwie `anacron-` i siedmiu dalszych znakach, o rozmiarze dokładnie 4096 bajtów. We wpisie Google jest skrót SHA-256 pliku do porównania."
  - "Brak wyników niewiele dowodzi. Plik można usunąć po użyciu, a Tenable mówi to samo o innych śladach."
check:
  - "Zaktualizuj do poprawionego pakietu: 2.3-53.1 w Debianie testing, unstable i Kali albo 2.3-50ubuntu1.1 w Ubuntu 26.10. Potem sprawdź wersję jeszcze raz."
  - "Aktualizacja usuwa backdoor, ale nie pokazuje, czy go użyto. Jeśli inni ludzie albo niezaufane programy mogły zapisywać pliki na tym komputerze, sprawdź go pod kątem włamania."
  - "Sprawdź też systemy oparte na Debianie testing. Tenable wymienia wśród nich z podatną wersją Raspbian testing, SparkyLinux Rolling i Vanilla OS."
  - "Trzymaj serwery na wydaniach stabilnych lub LTS. Nowy kod najpierw trafia do wersji testowych, a ten nie trafił do żadnego wydania stabilnego."
unknown:
  - "Kto stoi za kontem kontrybutora i po co to zrobiono."
  - "Czy ktoś użył backdoora. O atakach nie słychać, ale Tenable zauważa, że to „nie znaczy, że nigdy go nie użyto”."
  - "Co to za plik. Google przypuszcza, że to mały pierwszy program, który pobiera dalszy kod."
  - "Ile komputerów działało z podatną wersją."
jobs: [security-administrator, incident-responder, devsecops-engineer, threat-hunter, malware-analyst, secure-developer]
topics: [software-supply-chain, supply-chain-attacks, linux-hardening, linux-administration, patch-management, secure-code-review]
sources:
  - name: "oss-security: backdoor in upstream anacron since Dec 2025"
    url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
  - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
    url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
  - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
    url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - name: "Security Affairs: CVE-2026-159651: Google Uncovers Hidden Root Backdoor in Linux Anacron"
    url: "https://securityaffairs.com/206448/security/cve-2026-159651-google-uncovers-hidden-root-backdoor-in-linux-anacron.html"
---

Anacron to stary pomocnik Linuksa. Cron uruchamia zadania o stałych porach, ale tylko wtedy, gdy komputer jest włączony. Anacron nadrabia zadania dzienne, tygodniowe i miesięczne, gdy wyłączony komputer znowu się uruchomi. Jego pierwotny projekt nie jest już rozwijany, więc Debian sam dba o swoją kopię.

W listopadzie 2025 roku kontrybutor poprosił o nową funkcję: sprawdzanie skrótu każdego zadania przed uruchomieniem. Brzmi jak poprawa bezpieczeństwa. Potem ten sam kontrybutor napisał kod. Trafił on do wersji 2.3-46 18 grudnia 2025 roku i miał drugi, ukryty cel.

Ukryta część szuka w /tmp pliku o nazwie `anacron-` i siedmiu znakach wziętych z zegara. Jeśli plik ma dokładnie 4096 bajtów, a jego skrót zgadza się z tym ukrytym w komunikacie o błędzie, anacron uruchamia jego zawartość jako root. Pasuje tylko jeden plik i nie wiadomo, co zawiera. Kolejna drobna zmiana usuwa to wszystko z logów anacrona.

Zespół bezpieczeństwa Google znalazł go podczas przeglądu pakietów Debiana i 23 grudnia zgłosił Debianowi. Następnego dnia Debian usunął kod. Tak jak backdoor w xz z 2024 roku, nigdy nie trafił do wydania stabilnego. Ale wersje testowe, Kali i Ubuntu 26.10 nosiły go nawet przez rok. A /tmp to folder, do którego zwykli użytkownicy i programy zwykle mogą zapisywać.
