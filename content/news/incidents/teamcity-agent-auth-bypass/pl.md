---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/teamcity-agent-auth-bypass/
title: "Luka w TeamCity pozwala każdemu podszyć się pod agenta kompilacji, a dzień później już ją testowano"
dek: "2 grudnia 2026 roku JetBrains załatał CVE-2026-136858, krytyczną lukę, przez którą niezalogowany napastnik może podszyć się pod zaufanego agenta kompilacji w TeamCity On-Premises. 3 grudnia watchTowr zauważył w swoich pułapkach pierwsze próby jej wykorzystania."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-02        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Organizacje korzystające z TeamCity On-Premises, instalowanego u siebie serwera CI/CD firmy JetBrains, które jeszcze nie zaktualizowały oprogramowania, przede wszystkim te z serwerami dostępnymi z internetu. TeamCity Cloud JetBrains załatał wcześniej."
sector: "Wytwarzanie oprogramowania (CI/CD)"
entry: "CVE-2026-136858, obejście uwierzytelniania w sposobie, w jaki TeamCity rejestruje agentów kompilacji. Każdy, kto ma dostęp do serwera przez HTTP lub HTTPS i zgadnie poprawny identyfikator agenta, zwykle zaczynający się od 1, może się pod tego agenta podszyć."
impact: "Na razie brak potwierdzonych włamań. Napastnik, któremu się uda, mógłby dostawać zadania przeznaczone dla zaufanego agenta i czytać wysyłane z nimi sekrety, fałszować wyniki kompilacji albo publikować zmienione pliki, z których potem korzystają inne kompilacje i klienci."
timeline:
  - date: 2026-11-24
    text: "Badacz Jiawei Guo prywatnie zgłasza lukę firmie JetBrains."
  - date: 2026-12-02
    text: "JetBrains łata ją w TeamCity On-Premises 2026.1.7, 2026.2.3 i 2026.3, wydaje wtyczkę z poprawką bezpieczeństwa dla starszych wersji i publikuje CVE-2026-136858 z oceną 9,1 na 10. Firma mówi, że nie wie o wykorzystywaniu luki, i udostępnia wskaźniki, których warto szukać."
  - date: 2026-12-03
    text: "Pułapki (honeypoty) watchTowr rejestrują pierwsze próby wykorzystania luki: napastnicy zgadują identyfikatory agentów kompilacji."
  - date: 2026-12-04
    text: "watchTowr publikuje swoją analizę, a SecurityWeek i BleepingComputer informują o próbach wykorzystania luki dzień po jej ujawnieniu."
attack:
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Próbowali CVE-2026-136858 na dostępnych z internetu serwerach TeamCity w pułapkach watchTowr, zgadując identyfikatory agentów kompilacji, by zająć miejsce agenta."
detect:
  - "Szukaj w `teamcity-server.log` komunikatów o istniejącym agencie z innym tokenem autoryzacji. Pusty token jest normalny; niepusty może oznaczać próbę przejęcia."
  - "Przy każdym trafieniu sprawdź historię połączeń tego agenta, adres IP i nazwę hosta oraz kompilacje, które wykonywał w tym czasie, żeby ocenić, czy próba się udała."
  - "Zabezpiecz logi serwera i wyniki kompilacji, zanim cokolwiek zmienisz, żeby dowody zostały do analizy."
check:
  - "Zaktualizuj TeamCity On-Premises do 2026.1.7, 2026.2.3 lub 2026.3. Jeśli na razie się nie da, zainstaluj wtyczkę z poprawką bezpieczeństwa od JetBrains: działa w TeamCity 2021.2 i nowszych i nie wymaga restartu."
  - "Do czasu aktualizacji przepuszczaj `/app/agents` i ścieżki pod nim przez reverse proxy tylko z adresów IP twoich prawdziwych agentów kompilacji, w tym agentów chmurowych i adresów NAT."
  - "Jeśli agent mógł zostać przejęty, wymień wszystkie poświadczenia przekazywane jego kompilacjom i traktuj ich artefakty jako niezaufane, dopóki ich nie sprawdzisz."
  - "Nie wystawiaj TeamCity do otwartego internetu: dopuszczaj dostęp tylko z zaufanych sieci lub przez VPN i trzymaj serwer oraz agentów na osobnych maszynach."
  - "Najpierw łataj serwery dostępne z internetu, potem te, których kompilacje używają poświadczeń lub publikują artefakty."
unknown:
  - "Czy przejęto choćby jeden prawdziwy serwer TeamCity. watchTowr widział próby w swoich pułapkach; nie zgłoszono udanych włamań."
  - "Kto stoi za próbami. Według watchTowr ten sam napastnik atakował wcześniej jego pułapki przez PHP2Shell, lukę w firewallach Palo Alto Networks, ale go nie wskazano."
  - "Ile serwerów TeamCity jest dostępnych z internetu i wciąż niezałatanych."
  - "Przyczyna luki. JetBrains nie opublikował szczegółów technicznych."
jobs: [devsecops-engineer, vulnerability-analyst, soc-analyst, incident-responder, appsec-engineer]
topics: [ci-cd-security, software-supply-chain, patch-management, secrets-management, vulnerability-prioritization]
sources:
  - name: "watchTowr: CVE-2026-136858: Exploited Auth Bypass in JetBrains TeamCity"
    url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/"
  - name: "Help Net Security: Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)"
    url: "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/"
  - name: "SecurityWeek: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure"
    url: "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
  - name: "BleepingComputer: Critical JetBrains TeamCity flaw exploited to hijack build agents"
    url: "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/"
---

TeamCity to serwer CI/CD firmy JetBrains: kompiluje, testuje i wydaje oprogramowanie. Serwer przekazuje każde zadanie agentowi kompilacji, czyli maszynie, która pobiera kod, kompiluje go, uruchamia testy i publikuje wynik, a razem z zadaniem wysyła wszystko, czego ono potrzebuje: klucze do wdrożeń, tokeny chmurowe, hasła do rejestrów. Firmy mogą korzystać z TeamCity Cloud, utrzymywanego przez JetBrains, albo instalować TeamCity On-Premises u siebie.

2 grudnia 2026 roku JetBrains załatał CVE-2026-136858, lukę w sposobie, w jaki TeamCity On-Premises rejestruje agentów kompilacji. Każdy, kto ma dostęp do serwera, nawet bez konta, może podszyć się pod jednego z istniejących, zaufanych agentów. Wystarczy poprawny identyfikator agenta, a te zwykle zaczynają się od 1. Badacz Jiawei Guo zgłosił lukę prywatnie już 24 listopada. Oceniono ją na 9,1 na 10, a JetBrains nie opublikował jej przyczyny.

Fałszywy agent dostaje zadania przeznaczone dla prawdziwego. Może więc czytać wysyłane z nimi sekrety, zgłaszać nieprawdziwe wyniki kompilacji albo publikować zmienione pliki. Jeśli korzystają z nich inne kompilacje lub klienci, atak staje się atakiem na łańcuch dostaw.

Dzień po poprawce, 3 grudnia, pułapki watchTowr zarejestrowały pierwsze próby wykorzystania luki: napastnicy zgadywali identyfikatory agentów. Według watchTowr ten sam napastnik atakował wcześniej jego pułapki przez PHP2Shell, lukę w firewallach Palo Alto Networks. Nie zgłoszono udanych włamań. Grupy przestępcze i państwowe atakowały już serwery TeamCity przez starsze luki, CVE-2023-42793 i CVE-2024-27198, a to już druga krytyczna luka w TeamCity niewymagająca logowania, załatana w nieco ponad cztery miesiące.
