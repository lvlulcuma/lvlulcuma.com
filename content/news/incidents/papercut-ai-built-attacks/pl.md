---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/papercut-ai-built-attacks/
title: "PaperCut NG/MF: ataki tworzone z pomocą AI na serwery druku, kilka dni przed poprawką"
dek: "24 grudnia 2026 roku PaperCut ostrzegł, że łańcuchy ataków wygenerowane przez AI uderzają w jego serwery druku widoczne z internetu."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Organizacje, których serwery zarządzania drukiem PaperCut NG lub MF są dostępne z internetu. PaperCut nie podał, ile z nich zaatakowano. Hive, Pocket, Mobility Print i Print Deploy nie są podatne."
sector: "Szkoły, uczelnie i wszelkiego rodzaju biura"
entry: "Kilka luk w PaperCut NG/MF, połączonych w łańcuch i użytych przeciw serwerom dostępnym z internetu. Numery CVE tych luk PaperCut opublikuje razem z poprawką."
impact: "Wśród oznak, które wymienia PaperCut, są nowe konta administratorów, nieznane wtyczki i zmienione logi na serwerze. Firma nie podała, ile serwerów zaatakowano. Mówi też, że nie potrafi ocenić pełnych skutków przejęcia serwera."
timeline:
  - date: 2023-05-11
    text: "Kontekst: CISA i FBI ostrzegają, że napastnicy, w tym gang ransomware Bl00dy, wykorzystują wcześniejszą lukę PaperCut przeciw szkołom."
  - date: 2026-08-26
    text: "Kontekst: Huntress widzi ataki na inną lukę zero-day w PaperCut. GreyNoise liczy później co najmniej 440 serwerów w 395 organizacjach z 48 krajów."
  - date: 2026-12-10
    text: "PaperCut publikuje biuletyn o ośmiu lukach, poprawionych w 26.0.7 i 25.0.14. Te wersje nie zawierają wszystkiego, co przyniesie kolejna aktualizacja."
  - date: 2026-12-24
    text: "O 16:00 AEDT (05:00 UTC) PaperCut publikuje wcześniejsze powiadomienie. Ostrzega przed celowanymi atakami na serwery widoczne z internetu i wyznacza termin poprawki."
  - date: 2026-12-28
    text: "Zaplanowane: o 23:00 UTC PaperCut wydaje 26.0.8 i 25.0.15 wszystkim klientom jednocześnie."
attack:
  - tactic: "Przygotowanie zasobów"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "PaperCut mówi, że ataki wygenerowało AI, i powołuje się na briefingi grup wywiadowczych i laboratorium badań bezpieczeństwa Anthropic."
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Łączyli kilka luk przeciw serwerom PaperCut, do których da się dotrzeć z internetu."
detect:
  - "Szukaj kont administratorów lub użytkowników, których nie rozpoznajesz, oraz kont utworzonych, a potem usuniętych."
  - "Szukaj uruchomień skanowania lub zmian w serwerach lokalizacji, których nikt nie umie wyjaśnić."
  - "Sprawdź folder `server/lib-ext/` w instalacji PaperCut pod kątem wtyczek, których nie instalowano."
  - "Plik `server.log`, którego brakuje, który jest ucięty albo zmieniony, to sygnał ostrzegawczy."
  - "Zwracaj uwagę na restarty, których nikt nie umie wyjaśnić, i na połączenia Application Server z nieznanymi adresami."
  - "Sprawdź, co widziały twoje narzędzia EDR, SIEM i IDS/IPS na serwerze PaperCut."
check:
  - "Ustal, czy serwer jest dostępny z internetu: reguły firewalla, przekierowania portów, reverse proxy, load balancery i opublikowane usługi."
  - "Zablokuj na firewallu wszystkie połączenia przychodzące z internetu do serwera, także przez reverse proxy. Samo reverse proxy nie wystarczy, mówi PaperCut."
  - "Zamiast tego używaj VPN. Ukrycie adresu czy zmiana portu nie chronią serwera."
  - "Zainstaluj 26.0.8 lub 25.0.15, gdy tylko wyjdą. Wersje 24 i starsze nie dostaną poprawki, więc zaplanuj przejście na wersję 26."
  - "Zaktualizuj też serwery wewnętrzne. PaperCut mówi, że ich ryzyko jest mniejsze, „ale nie zerowe”."
  - "Jeśli znajdziesz ślady włamania, najpierw zabezpiecz kopie zapasowe. Potem wyczyść i odbuduj Application Server i przywróć kopię sprzed podejrzanej aktywności."
unknown:
  - "Które luki są wykorzystywane. Numery CVE pojawią się razem z poprawką."
  - "Czy napastnik musi się najpierw zalogować."
  - "Ile serwerów zaatakowano i co napastnicy robili dalej."
  - "Kim są napastnicy. PaperCut mówi, że tego mu nie przekazano."
  - "Co sprawia, że ataki są wygenerowane przez AI. PaperCut nie opublikował dowodów technicznych."
jobs: [security-administrator, vulnerability-analyst, incident-responder, soc-analyst, network-security-engineer, threat-hunter]
topics: [patch-management, attack-surface-management, vulnerability-prioritization, ai-enabled-threats, ai-vulnerability-discovery, secure-remote-access]
sources:
  - name: "PaperCut: Advance notice: PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
    url: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
  - name: "Cloud Security Alliance: PaperCut Again: AI Exploit Chains and the Offline-Until-Patched Decision"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-papercut-second-ai-exploit-wave-20261226-c/"
---

PaperCut NG i MF zarządzają drukowaniem w biurze albo na kampusie. Znają każdego, kto drukuje, i zwykle łączą się z katalogiem pracowników. Ich strony WWW są przeznaczone dla administratorów, ale część organizacji zostawia je dostępne z internetu.

Serwery druku już bywały celem. W 2023 roku napastnicy wykorzystywali lukę PaperCut przeciw szkołom, a wśród nich był gang ransomware. W sierpniu 2026 roku kolejna luka zero-day dotknęła co najmniej 440 serwerów w 395 organizacjach, według GreyNoise. 10 grudnia PaperCut załatał osiem kolejnych luk.

24 grudnia PaperCut ostrzegł przed nową falą. Mówi o „złożonych, wieloetapowych atakach wygenerowanych przez AI”, które łączą kilka luk. Aktywność zauważyli badacze bezpieczeństwa Anthropic, mówi PaperCut. Z pomocą Claude'a znaleźli prawdopodobne exploity i odtworzyli je w laboratorium. PaperCut uważa, że termin wybrano celowo, żeby wykorzystać braki kadrowe w święta.

Poprawka wyjdzie 28 grudnia o 23:00 UTC, dla wszystkich klientów jednocześnie. PaperCut ostrzega, że boty zamieniają opublikowaną poprawkę w działający atak w 24–48 godzin. Dlatego najbezpieczniejszy krok to ten, o który prosi już teraz: odłączyć serwer od internetu i nie podłączać, dopóki nie zostanie zaktualizowany.
