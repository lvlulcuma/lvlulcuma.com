---
title: "Skonfiguruj Burpa, przeglądarkę testową i dwa konta"
dek: "Konfiguracja dla wszystkich kolejnych kroków: Burp Suite, druga przeglądarka działająca przez niego, laboratorium ćwiczeniowe i dwa konta testowe."
step: 1
date: 2026-12-17
week: 1
from: 2026-12-14
to: 2026-12-16
hours: 4.33
cwe: []
topics: [web-basics, web-app-testing]
lab: web-app-hacking
visuals:
  # The author's own canvas from this step (Excalidraw), exported as a PNG and converted to WebP.
  traffic:
    kind: drawing
    src: "/bug-bounty/setup/traffic.webp"
    width: 936
    height: 715
    alt: "Odręczny schemat środowiska. U góry: przeglądarka Firefox „ofiary” pokazuje Juice Shop pod 127.0.0.1:3000, a jej ruch idzie do Burp Suite pod 127.0.0.1:8080 i z powrotem. Na dole: przeglądarka Burp Suite „atakującego” robi to samo."
    caption: "„Ofiara” w profilu Firefoksa, „atakujący” w przeglądarce Burpa. Oba działają przez Burpa (<code>127.0.0.1:8080</code>) z Juice Shop (<code>127.0.0.1:3000</code>), więc każde żądanie widać w Burpie."
  moves:
    kind: cards
    cards:
      - title: "Przechwycić"
        text: "Zatrzymać żądanie, zanim opuści przeglądarkę."
        tags: ["Proxy > Intercept"]
      - title: "Zmienić"
        text: "Poprawić zatrzymane żądanie i puścić je dalej."
        tags: ["Forward"]
      - title: "Wysłać ponownie"
        text: "Wysłać żądanie jeszcze raz, za każdym razem zmienione."
        tags: ["Repeater"]
      - title: "Ustawić zakres"
        text: "Zostawić na widoku tylko ruch celu."
        tags: ["Add to scope"]
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Pole", "Co wpisać"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "Potem kliknij <strong>Save</strong> i wybierz \"Burp\" przyciskiem FoxyProxy na pasku narzędzi."
  localhost:
    kind: window
    title: "about:config"
    head: ["Ustawienie", "Wartość"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Domyślnie w Firefoksie", value: "false", tone: stop }
      - { label: "Dla laboratorium", value: "true", tone: go }
    caption: "Przy wartości <code>false</code> żądania do <code>127.0.0.1</code> omijają proxy, więc ruch laboratorium nie trafia do Burpa."
  journal:
    kind: cards
    layout: rows
    cards:
      - title: "Classes"
        text: "Jedna notatka na klasę podatności."
        tags: ["Jej lista kontrolna z 5 punktów"]
      - title: "Labs"
        text: "Jedna notatka na laboratorium."
        tags: ["Co założył programista", "Żądanie, które to złamało", "Poprawka w jednym wierszu"]
      - title: "Reports"
        text: "Jedna notatka na przeczytany raport i rejestr raportów."
        tags: ["data", "program", "klasa", "funkcja", "pomysł w jednym wierszu", "poziom ważności"]
      - title: "Targets"
        text: "Jedna notatka na program, gdy przyjdzie czas na prawdziwe."
        tags: ["Dalej na ścieżce"]
      - title: "Weekly log"
        text: "Jedna notatka na tydzień."
        tags: ["godziny w blokach", "rozwiązane laboratoria", "przeczytane raporty", "sprawdzone pomysły"]
  week:
    kind: cards
    cards:
      - title: "Learn"
        text: "Przeczytać temat, potem zrobić jego laboratoria."
        tags: ["2 godz."]
      - title: "Redo"
        text: "Następnego dnia: najtrudniejsze laboratoria jeszcze raz, z pamięci."
        tags: ["45 min"]
      - title: "Read"
        text: "Ujawnione raporty, po notatce na każdy."
        tags: ["45 min"]
      - title: "Build"
        text: "Aplikacje do ćwiczeń i własne małe narzędzia."
        tags: ["2,5 godz."]
      - title: "Notes"
        text: "Zamknąć tydzień: dziennik i krok."
        tags: ["45 min"]
  repeater:
    kind: window
    title: "Burp Repeater"
    head: ["Nagłówek", "Wartość"]
    rows:
      - ["Authorization", "…"]
    mark: 1
    states:
      - { label: "Jak wysłano", value: "<code>Bearer</code> + token „ofiary”" }
      - { label: "Powtórzone", value: "<code>Bearer</code> + token „atakującego”" }
    caption: "Kliknij <strong>Send</strong> i porównaj obie odpowiedzi. Jeśli żądanie ma też ciasteczko <code>token</code>, zamień i je."
  orders:
    kind: window
    title: "Burp Repeater (zmyślony)"
    rows:
      - ["Żądanie", "<code>GET /orders/1042</code>"]
      - ["Token", "„atakującego”"]
      - ["Odpowiedź", "<code>200 OK</code>"]
      - ["W odpowiedzi", "imię i adres „ofiary”"]
    mark: 4
went:
  stats:
    - { n: "4 godz. 20 min", label: "z około 7 planowanych" }
    - { n: "2 godz.", label: "na Burpa i samouczki, najdłuższa część" }
    - { n: "1", label: "problem, naprawiony w about:config" }
  hours:
    - { part: "Burp i samouczki", h: 2 }
    - { part: "Dziennik i kalendarz", h: 0.5 }
    - { part: "Laboratorium ćwiczeniowe", h: 1 }
    - { part: "Dwa konta", h: 0.33 }
    - { part: "Notatki", h: 0.5 }
  snags:
    - problem: "Ruch Juice Shop z testowego profilu Firefoksa nie pojawiał się w Burpie."
      fix: "<code>network.<wbr>proxy.<wbr>allow_hijacking_localhost</code> wciąż miało wartość <code>false</code>. Przełączenie na <code>true</code> w <code>about:config</code> to naprawiło."
reports:
  - title: "Edytor mógł włączać funkcje obszaru roboczego przeznaczone dla administratorów"
    url: "https://hackerone.com/reports/3371414"
    where: "Lovable VDP · HackerOne"
    year: 2025
    paid: "Bez nagrody (VDP)"
    line: "Jak łatwo nadużyć funkcji, gdy serwer nie sprawdza JWT stojącego za żądaniem."
  - title: "Członek zespołu z uprawnieniem Program mógł nadać sobie rolę administratora"
    url: "https://hackerone.com/reports/605720"
    where: "Własny program HackerOne"
    year: 2019
    paid: "2500 USD"
    line: "Niezabezpieczone uprawnienia administratora prędzej czy później ktoś wykorzysta."
  - title: "Zwykły członek mógł usuwać tablice mimo ograniczenia od administratorów"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
    where: "Trello · Bugcrowd"
    year: 2025
    paid: "1200 USD · P3"
    line: "Zmiana jednego identyfikatora otwiera akcję zarezerwowaną dla administratora."
checkpoint:
  - kind: "Napraw konfigurację"
    q: "Juice Shop otwiera się w testowym profilu Firefoksa. Inne strony widać w Burpie, a Juice Shop nie. Co sprawdzić najpierw?"
    options:
      - "Certyfikat CA Burpa"
      - "<strong>Intercept</strong>: czy nie jest włączony"
      - "<code>network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost</code>"
      - "Docker: czy laboratorium się nie zatrzymało"
    answer: 3
    why: "Firefox omija proxy dla <code>127.0.0.1</code>, dopóki to ustawienie nie ma wartości <code>true</code>. Strona się otwiera, więc laboratorium działa. Certyfikat jest potrzebny tylko przy HTTPS, a Juice Shop działa tu przez zwykłe HTTP."
    see: 2
  - kind: "Znajdź ryzyko"
    q: "Trzy wiersze z portem dla Juice Shop w <code>compose.yaml</code>. Który z nich może otworzyć aplikację innym osobom w tej samej sieci Wi-Fi?"
    options:
      - "<code>\"3000:3000\"</code>"
      - "<code>\"127.0.0.1:3000:3000\"</code>"
      - "<code>\"127.0.0.1:3001:3000\"</code>"
    answer: 1
    why: "Bez adresu na początku Docker otwiera port w każdej sieci, do której jest podłączony komputer. <code>127.0.0.1</code> zostawia aplikację tylko na twoim komputerze. Inna pierwsza liczba zmienia jedynie port, który otwierasz."
    see: 3
  - kind: "Odczytaj odpowiedź"
    q: "Jedno z żądań „ofiary” wysyłasz jeszcze raz, ale z tokenem „atakującego”. Co mówi odpowiedź?"
    pic: orders
    options:
      - "Wszystko w porządku: token był ważny, więc <code>200</code> jest poprawne"
      - "Serwer nie sprawdza, czyje to zamówienie"
      - "Wyciekł token „ofiary”"
    answer: 2
    why: "Ważny token mówi tylko, kto pyta. Serwer musi jeszcze sprawdzić, czy zamówienie należy do tej osoby. Nic nie wyciekło: „atakujący” użył własnego tokenu. Właśnie o takich błędach jest krok 2."
    see: 4
  - kind: "Z raportów"
    q: "Na stronie samego HackerOne członek zespołu nie widział menu Group Management. Mimo to zrobił z siebie administratora. Jak?"
    options:
      - "Odgadł hasło administratora"
      - "Administrator dodał go przez pomyłkę"
      - "Otworzył stronę, wpisując jej adres, i to zadziałało"
    answer: 3
    why: "Menu było ukryte, ale strona za nim nadal się otwierała. Ukryte menu to nie zamek: serwer musi sprawdzać rolę przy każdym żądaniu."
    see: reports
  - kind: "Śladem pieniędzy"
    q: "Za raport o HackerOne zapłacono 2500 USD. Błąd w Lovable był podobny, ale nie zapłacono za niego nic. Dlaczego?"
    options:
      - "Raport trafił do VDP"
      - "To nie był prawdziwy błąd"
      - "Ktoś zgłosił go wcześniej"
    answer: 1
    why: "VDP (program ujawniania podatności) zwykle oferuje podziękowanie i uznanie, a nie pieniądze. Zanim zaczniesz testować, sprawdź, jaki to program."
    see: reports
  - kind: "Co dalej?"
    q: "W tej przestrzeni roboczej tylko administratorzy mogą usuwać tablice. Testujesz jako zwykły członek i dostajesz odmowę. Czego spróbować dalej?"
    options:
      - "Tego samego usunięcia jeszcze kilkaset razy"
      - "Innej drogi do tego samego skutku, na przykład przeniesienia tablicy do własnej przestrzeni"
      - "Niczego: kontrola działa, więc nie ma tu błędu"
    answer: 2
    why: "Tak było w raporcie o Trello. Usuwanie było zablokowane, ale zmienione żądanie przeniosło tablicę do własnej przestrzeni członka, gdzie dało się ją usunąć. Za raport zapłacono 1200 USD. Gdy jedne drzwi są zamknięte, sprawdź inne, które prowadzą do tego samego pokoju."
    see: reports
revisions:
  - date: 2026-12-18
    note: "Dodano 20 minut, które zajęły dwa konta testowe."
  - date: 2026-12-19
    note: "Krócej i prościej, kliknięcia są w poradnikach. Dziennik jest teraz opcjonalny, na końcu."
  - date: 2026-12-21
    note: "Dodano krótki test: sześć pytań o konfigurację i raporty."
sources:
  - name: "PortSwigger: Download and install Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install"
  - name: "PortSwigger: Intercepting HTTP traffic with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic"
  - name: "PortSwigger: Modifying HTTP requests with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests"
  - name: "PortSwigger: Setting the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope"
  - name: "PortSwigger: Reissuing requests with Burp Repeater"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests"
  - name: "PortSwigger: Using the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "PortSwigger: Installing Burp's CA certificate in Firefox"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/proxy-setup/certificate/firefox"
  - name: "Mozilla Support: Manage Firefox profiles"
    url: "https://support.mozilla.org/kb/profile-management"
  - name: "Mozilla bug 1535581: proxying localhost needs network.proxy.allow_hijacking_localhost"
    url: "https://bugzilla.mozilla.org/show_bug.cgi?id=1535581"
  - name: "FoxyProxy Standard for Firefox"
    url: "https://addons.mozilla.org/firefox/addon/foxyproxy-standard/"
  - name: "FoxyProxy: browser extension source code (Options, Proxies, Add and Save)"
    url: "https://github.com/foxyproxy/browser-extension"
  - name: "OWASP Juice Shop: frontend source code (register, login, the token in the Authorization header)"
    url: "https://github.com/juice-shop/juice-shop/tree/master/frontend/src/app"
  - name: "Docker: Port publishing and mapping (which addresses a port opens on)"
    url: "https://docs.docker.com/engine/network/port-publishing/"
  - name: "HackerOne: Understanding Public and Private Bug Bounties and Vulnerability Disclosure Programs"
    url: "https://www.hackerone.com/blog/understanding-public-and-private-bug-bounties-and-vulnerability-disclosure-programs"
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Dlaczego ten krok i dlaczego teraz

Każdy kolejny krok sprowadza się do jednego ruchu: zobaczyć żądanie, zmienić je, wysłać ponownie i sprawdzić, co
zrobi aplikacja. To wszystko dzieje się w Burp Suite, dlatego on jest pierwszy. Wiele błędów, zaczynając od kontroli
dostępu w kroku 2, widać dopiero przy porównaniu dwóch kont, więc ten krok przygotowuje dwa.

## Co robić

Burp Suite to serwer pośredniczący (proxy): stoi między przeglądarką a stroną i pokazuje każde żądanie i każdą
odpowiedź. Jego darmowa Community Edition wystarczy na tej ścieżce na długo. Jak działają żądania, nagłówki i
ciasteczka, wyjaśnia temat „Jak działa sieć WWW” (link poniżej).

Nazwy menu, przycisków i ustawień podano tak, jak wyglądają w angielskim interfejsie.

<!-- pic: traffic -->

### Burp Suite i cztery podstawowe ruchy

Zainstaluj Burpa i poznaj cztery ruchy, na których opiera się cała ścieżka. Wszystkie cztery działają w darmowej
edycji, we wbudowanej przeglądarce Burpa.

<!-- pic: moves -->

1. Załóż darmowe konto w [Web Security Academy](https://portswigger.net/web-security). Jej laboratoria i samouczki
   wymagają zalogowania.
2. Zainstaluj [Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install)
   instalatorem dla swojego systemu i uruchom projekt tymczasowy z domyślnymi ustawieniami Burpa.
   <!-- guide: install-burp-suite -->
3. Przejdź po kolei pierwsze cztery samouczki PortSwiggera dla początkujących, w przeglądarce Burpa (**Proxy >
   Intercept > Open browser**). Dwa kolejne pomiń: wymagają płatnej edycji.
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)

> [!TIP]
> Strony przestały się ładować? Włączony jest **Intercept**: zatrzymuje każde żądanie, dopóki nie klikniesz
> **Forward**. Wyłącz go, gdy chcesz tylko obserwować.

**Gotowe, gdy:** umiesz przechwycić, zmienić i ponownie wysłać żądanie oraz ustawić zakres.

### Testowy profil Firefoksa

Druga przeglądarka, która też działa przez Burpa, żeby można było być zalogowanym na dwa konta naraz. Tylko do testów:
żadnych prywatnych logowań, żadnej synchronizacji (Sync).
<!-- guide: set-up-firefox-burp -->

1. Utwórz profil Firefoksa o nazwie "testing".
2. W nim zainstaluj [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) i dodaj Burpa
   jako proxy:

   <!-- pic: foxyproxy -->
3. Zaimportuj certyfikat CA Burpa (z `http://burpsuite`, przy uruchomionym Burpie), żeby działały strony HTTPS.
4. Firefox omija proxy dla `127.0.0.1`, a laboratorium działa właśnie tam. W `about:config` tego profilu przełącz to
   ustawienie na `true`:

   <!-- pic: localhost -->
5. Otwórz kilka stron i sprawdź, czy pojawiają się w Burpie w **Proxy > HTTP history**.

**Gotowe, gdy:** strony HTTPS otwierają się bez ostrzeżeń i są widoczne w Burpie.

### Laboratorium ćwiczeniowe

[Laboratorium do atakowania aplikacji webowych i API](/pl/lab/web-app-hacking/) uruchamia cztery celowo podatne
aplikacje (Juice Shop, WebGoat, VAmPI i DVGA), dostępne tylko z twojego komputera. Pierwsze uruchomienie pobiera kilka
gigabajtów.

1. Zainstaluj Dockera: Docker Desktop na Windowsie albo Macu, Docker Engine z wtyczką Compose na Linuksie.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. W folderze `practice-lab` pobierz `compose.yaml` ze strony laboratorium i sprawdź, czy każdy wiersz z portem
   zaczyna się od `127.0.0.1`. Uruchom aplikacje i poczekaj, aż każda pokaże `Up`:

   ```
   docker compose up -d
   docker compose ps
   ```

   Jeśli na Macu z Apple silicon nie uruchamia się DVGA, zajrzyj do części
   [Gdy coś nie działa](/pl/lab/web-app-hacking/#gdy-coś-nie-działa) na stronie laboratorium.
3. Otwórz każdą aplikację tak, jak opisuje strona laboratorium. Wyzwania Juice Shop zostaw na krok 2.
4. Otwórz Juice Shop (`http://127.0.0.1:3000`) w obu przeglądarkach i sprawdź, czy obie pojawiają się w **Proxy >
   HTTP history**.
5. Dodaj Juice Shop do zakresu (scope) w Burpie: w **Target > Site map** kliknij prawym przyciskiem
   `http://127.0.0.1:3000`, wybierz **Add to scope** i kliknij **Yes**. Potem w **Proxy > HTTP history** włącz **Show
   only in-scope items**. Darmowa edycja zapomina zakres po zamknięciu Burpa, więc dodawaj go za każdym razem.

**Gotowe, gdy:** wszystkie cztery aplikacje się otwierają, a żądania Juice Shop z obu przeglądarek są w Burpie.

### Dwa konta

Dwa konta w Juice Shop: „ofiara” w profilu Firefoksa, „atakujący” w przeglądarce Burpa. Od kroku 2 porównujesz, do
których danych jednego konta może sięgnąć drugie.

1. Zarejestruj oba z wymyślonymi adresami e-mail (**Account > Login > Not yet a customer?**) i zaloguj się.
2. W Burpie, w **Proxy > HTTP history**, sprawdź, czy żądania każdego konta mają własny token: Juice Shop wysyła go w
   nagłówku `Authorization`, po `Bearer `.
3. Kliknij prawym przyciskiem jedno z żądań „ofiary”, wybierz **Send to Repeater** i zamień token na token
   „atakującego”:

   <!-- pic: repeater -->
4. Po skończonej pracy wyłącz laboratorium poleceniem `docker compose down`: wyłączonej aplikacji nie da się
   zaatakować. `docker compose up -d` uruchomi ją znowu.

> [!TIP]
> Token sesji działa jak hasło, dopóki nie wygaśnie. Trzymaj go z dala od udostępnianych notatek, zrzutów ekranu i
> raportów.

**Gotowe, gdy:** żądania obu kont widać w Burpie, a jedno żądanie zostało powtórzone z tokenem drugiego konta.

### Dziennik i stały rytm
<!-- optional -->

Kolejne kroki go nie wymagają, ale pomaga lepiej zapamiętać: notatka z każdego laboratorium, raportu i pomysłu oraz
stała pora na naukę. Wystarczą pliki Markdown albo aplikacja do notatek.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Utwórz pięć folderów pokazanych wyżej.
2. Utwórz dwa szablony: dla notatek z laboratoriów i dla tygodniowego dziennika.
3. Zacznij notatkę klasy „Access control” z pustą listą kontrolną na pięć punktów. Wypełni ją krok 2.
4. Zacznij rejestr raportów: tabelę z sześcioma kolumnami pokazanymi wyżej.
5. Dodaj do kalendarza pięć bloków nauki w tygodniu jako cykliczne wydarzenia:

   <!-- pic: week -->
6. W tygodniowym dzienniku zapisz, ile czasu zajęła każda część tego kroku, jakie wersje zainstalowano, co się
   zepsuło i jak to naprawić.

**Gotowe, gdy:** szablony są zapisane, bloki powtarzają się w kalendarzu, a notatki z tego kroku są w dzienniku.

## Jak poszło

Najdłużej trwały Burp i samouczki, bo po drodze kusiło, żeby samemu znaleźć jakąś podatność. Reszta poszła gładko,
poza problemem opisanym wyżej: to punkt 4 części o profilu Firefoksa i najłatwiej go przeoczyć.

Całość działała na Burp Suite Community 2026.12.2, Firefoksie 162 i Docker Desktop 4.74. Na razie nie ma niczego, co
warto by zrobić inaczej.

## Twoja lista kontrolna

Krótka wersja na każdą kolejną konfigurację:

1. Burp się otwiera, a **Proxy > Intercept > Open browser** uruchamia jego przeglądarkę.
2. Testowy profil Firefoksa działa przez Burpa (`127.0.0.1:8080`), certyfikat Burpa jest zaimportowany, a
   `network.proxy.allow_hijacking_localhost` ma wartość `true`.
3. Wszystkie porty laboratorium są na `127.0.0.1`, a Juice Shop jest w zakresie (scope) Burpa.
4. Dwa konta, po jednym na przeglądarkę, każde z własnym tokenem w Burpie.
5. Laboratorium jest wyłączone po skończonej pracy.

## Raporty warte przeczytania

Trzy ujawnione raporty, w których niższa rola zrobiła coś, na co pozwolono tylko wyższej. Każdy błąd znaleziono,
porównując dwie role, i właśnie do tego służą dwa konta.

## Gotowe, gdy

Burp, profil testowy, laboratorium i oba konta działają razem.
