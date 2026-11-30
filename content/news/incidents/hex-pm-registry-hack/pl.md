---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/hex-pm-registry-hack/
title: "Włamanie do Hex.pm: 69 zapytań i 13 minut w rejestrze pakietów Elixira"
dek: "24 listopada 2026 roku zespół Hex podał, że poprzedniego wieczoru napastnik przez lukę istniejącą od 2016 roku przez 13 minut wykonywał polecenia na sześciu serwerach WWW hex.pm; Hex nie znalazł podmienionych pakietów, ale nie może wykluczyć, że odczytano adresy e-mail, skróty haseł i sekrety uwierzytelniania dwuskładnikowego."
type: supply-chain
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-24        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Hex (hex.pm), rejestr pakietów dla Elixira, Erlanga i Gleama, oraz jego użytkownicy: każdy, kto ma konto na hex.pm, i każdy projekt, który pobiera z niego pakiety"
sector: "Oprogramowanie open source (rejestr pakietów)"
entry: "CVE-2026-129514 w aplikacji hexpm: parser odczytywał treść zapytań w formacie termów Erlanga jeszcze przed routingiem i sprawdzeniem logowania, więc spreparowane wartości wysłane bez logowania docierały do kodu, który wykonywał polecenia systemu operacyjnego"
impact: "Polecenia wykonywane przez 13 minut na sześciu produkcyjnych serwerach WWW. Hex nie znalazł zmienionych pakietów, plików rejestru ani wierszy bazy danych, ale napastnik mógł odczytać adresy e-mail, skróty haseł, skróty kluczy API, sekrety uwierzytelniania dwuskładnikowego, sesje i logi audytowe. Wszystkich użytkowników wylogowano, a dane uwierzytelniające wymieniono, poza kluczem podpisującym rejestr."
timeline:
  - date: 2016-02-23
    text: "Dla kontekstu: z obsługi zapytań w hex.pm zostaje usunięte zabezpieczenie i tak powstaje luka, wynika z historii projektu."
  - date: 2026-11-19
    text: "Od tego dnia adresy napastnika wielokrotnie pobierają biblioteki, z których zbudowano hex.pm. Hex odczytuje to jako budowanie lokalnej kopii do testowania ataku."
  - date: 2026-11-23
    text: "Między 18:16 a 18:29 UTC do hex.pm trafia 69 złośliwych zapytań, a sześć serwerów WWW wykonuje polecenia napastnika. System śledzenia błędów Hex rejestruje pierwsze o 18:16:00."
  - date: 2026-11-23
    text: "O 18:27 UTC pojawia się reguła firewalla przeciw ruchowi napastnika, w pełni działająca do 18:33. Między 18:30 a 18:31 wszystkie serwery zostają wymienione na poprawioną wersję."
  - date: 2026-11-23
    text: "O 18:49 UTC zostaje wyłączony klucz dostępu AWS używany przez serwery. Do 20:21 większość danych uwierzytelniających infrastruktury jest wymieniona."
  - date: 2026-11-23
    text: "O 19:07 UTC przychodzi e-mail ze zgłoszeniem tej samej podatności, gdy poprawka już działa."
  - date: 2026-11-23
    text: "Między 22:58 a 23:26 UTC Hex zgłasza naruszenie ochrony danych osobowych do IMY, szwedzkiego organu ochrony danych, i powiadamia CISA oraz ENISA."
  - date: 2026-11-24
    text: "Do 10:42 UTC wymienione są wszystkie dane uwierzytelniające, które napastnik mógł odczytać, w tym hasło do bazy danych, poza kluczem podpisującym rejestr i kilkoma mało ważnymi sekretami."
  - date: 2026-11-24
    text: "Hex ujawnia incydent, a o 13:48 UTC zostaje opublikowany CVE-2026-129514. Tego samego dnia framework Ash łata błąd tego samego rodzaju (CVE-2026-124283, w ash 3.38.0)."
attack:
  - tactic: "Dostęp początkowy"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Wysyłał do hex.pm spreparowaną treść zapytań w formacie termów Erlanga, bez logowania (CVE-2026-129514)."
  - tactic: "Wykonanie"
    id: T1059
    name: "Command and Scripting Interpreter"
    text: "Wykonywał polecenia systemu operacyjnego na sześciu serwerach WWW jako użytkownik, na którym działa maszyna wirtualna Erlanga."
detect:
  - "Jeśli prowadzisz własny hexpm, szukaj zapytań POST bez logowania z typem treści `application/vnd.hex+erlang`, które skończyły się kodem HTTP 500: według Cloud Security Alliance i Cyber Kendra tak kończyły się zapytania z exploitem."
  - "W kodzie w Elixirze szukaj niezaufanych danych odczytywanych przez `binary_to_term`, nawet w trybie „bezpiecznym”: według Hex bezpieczny dekoder i tak przepuszcza wartości będące strukturami."
  - "System śledzenia błędów Hex zarejestrował każde zapytanie z exploitem. Zadbaj, żeby awarie przy odczytywaniu zapytań trafiały do kogoś, kto je czyta."
  - "Użytkownicy hex.pm: uważajcie na e-maile o tym incydencie. Hex prosi, żeby sprawdzać, czy linki prowadzą do `hex.pm`, a podejrzane wiadomości przesyłać na security@hex.pm."
check:
  - "Zmień hasło na hex.pm i od nowa skonfiguruj uwierzytelnianie dwuskładnikowe na hex.pm/dashboard/security (Setup New App w sekcji Authenticator App), a potem zapisz nowe kody odzyskiwania."
  - "Dopóki nie wyjdą nowe klienty Hex, pobieraj pakiety tylko z repo.hex.pm, a nie z zewnętrznych mirrorów. Potem uruchom `mix local.hex --force` i zaktualizuj rebar3 lub Gleama, jeśli z nich korzystasz."
  - "Prowadzisz własny hexpm? Wdróż poprawkę (commit 379b0a2). Aplikacje na Ash powinny przejść na ash 3.38.0 lub nowszy."
  - "Kluczy API nie trzeba wymieniać, mówi Hex: to losowe 128-bitowe wartości przechowywane tylko jako skróty HMAC-SHA256."
unknown:
  - "Czy napastnik odczytał bazę danych. Odczyty z bazy, odczyty zmiennych środowiskowych i polecenia powłoki nie były logowane."
  - "Czy odczytano prywatne pakiety albo prywatną dokumentację z magazynu danych."
  - "Czy klucz podpisujący rejestr został wykradziony. Nie wymieniono go, bo obecny system Hex tego nie umożliwia; nowy system podpisów jest w budowie."
  - "Dlaczego jeden z serwerów roboczych wysyłał dane z prędkością 0,47 MB/s przy zwykłym maksimum 0,29 MB/s."
  - "Kim był napastnik i czy e-mail z 19:07 przyszedł od niego."
jobs: [appsec-engineer, devsecops-engineer, incident-responder, secure-developer]
topics: [software-supply-chain, supply-chain-attacks, secure-code-review, secrets-management, data-breach-response]
sources:
  - name: "Hex: Security incident on hex.pm"
    url: "https://hex.pm/blog/security-incident-on-hexpm"
  - name: "Cloud Security Alliance: Hex.pm Registry Server Compromise: When the Registry Is the Target"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hexpm-registry-server-compromise-20261125/"
  - name: "SOCRadar: Hex.pm RCE (CVE-2026-129514) Exploited in Server Attack"
    url: "https://socradar.io/blog/hex-pm-rce-cve-2026-129514-exploited/"
  - name: "Ostorlab: Hex.pm Registry RCE, Exploited in the Wild (CVE-2026-129514)"
    url: "https://blog.ostorlab.co/hexpm-registry-rce-exploited-cve-2026-129514.html"
  - name: "Cyber Kendra: Hex.pm Breach: CVE-2026-129514 Exploited, Reset Your 2FA"
    url: "https://www.cyberkendra.com/2026/11/hex-pm-breach-cve-2026-129514.html"
---

Hex to rejestr pakietów dla języków programowania Elixir, Erlang i Gleam. Narzędzia programistów pobierają z niego gotowe biblioteki automatycznie, więc ktoś, kto mógłby zmienić zawartość hex.pm, dotarłby naraz do ogromnej liczby projektów.

Wieczorem 23 listopada 2026 roku, między 18:16 a 18:29 UTC, napastnik wysłał do hex.pm 69 spreparowanych zapytań. Aplikacja serwisu odczytywała treść zapytań we własnym formacie danych Erlanga, zanim sprawdziła, kto pyta, i robiła to „bezpiecznym” dekoderem, który mimo to przepuszczał pewien rodzaj wartości. Przekazane dalej przez kod, który wypisuje wartości i rozmawia z bazą danych, te wartości kończyły się poleceniami systemu operacyjnego na sześciu serwerach WWW. Hex podaje, że zabezpieczenie, które by to zatrzymało, usunięto w 2016 roku, a pobrania od 19 listopada wskazują, że napastnik zbudował sobie kopię hex.pm, żeby na niej poćwiczyć.

Zespół zablokował ruch napastnika i wymienił wszystkie serwery na poprawioną wersję mniej więcej 15 minut po pierwszym zapytaniu, potem przez całą noc wymieniał dane uwierzytelniające i zgłosił naruszenie szwedzkiemu organowi ochrony danych, CISA i ENISA. Następnie Hex sprawdził, co napastnik mógł zmienić: 23 nowe wydania zgadzały się z logiem audytowym, 62 pliki pakietów i 186 plików rejestru z sumami kontrolnymi i zapisami w bazie, a kopia bazy sprzed ataku, porównana wiersz po wierszu, wyjaśniła każdą różnicę. Nie znaleziono powłok napastnika ani śladów, że utrzymał dostęp.

Czego Hex nie może wykluczyć, to odczytu danych, bo odczyty z bazy nie są logowane: adresów e-mail, skrótów haseł, skrótów kluczy API, sekretów uwierzytelniania dwuskładnikowego, sesji i logów audytowych. Dlatego wszystkich wylogowano i poproszono o zmianę hasła i ponowną konfigurację uwierzytelniania dwuskładnikowego. Klucza podpisującego rejestr nie dało się wymienić, więc Hex buduje nowy system podpisów i prosi, żeby do czasu wydania nowych klientów pobierać pakiety tylko z repo.hex.pm.
