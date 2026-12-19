---
title: "Skonfiguruj Burpa, przeglądarkę testową i dwa konta"
dek: "Burp Suite Community, druga przeglądarka kierująca przez niego ruch, dziennik, laboratorium ćwiczeniowe na własnym komputerze i dwa konta testowe: środowisko pracy dla wszystkich kolejnych kroków ścieżki."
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
    caption: "„Ofiara” działa w testowym profilu Firefoksa, „atakujący” we wbudowanej przeglądarce Burpa. Oba kierują ruch przez Burpa pod <code>127.0.0.1:8080</code> do Juice Shop pod <code>127.0.0.1:3000</code>, więc każde żądanie trafia do HTTP history w Burpie."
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
revisions:
  - date: 2026-12-18
    note: "Dodano 20 minut, które zajęły dwa konta testowe."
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
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Dlaczego ten krok i dlaczego teraz

Każdy kolejny krok sprowadza się do jednego ruchu: zobaczyć żądanie, zmienić je, wysłać ponownie i sprawdzić, co
aplikacja z nim zrobi. To wszystko dzieje się w Burp Suite, dlatego on jest pierwszy. Wiele błędów na tej ścieżce,
zaczynając od kontroli dostępu w kroku 2, widać dopiero wtedy, gdy porównuje się dwa konta: do czyich danych może
sięgnąć inny użytkownik albo co zwykły użytkownik może zrobić zamiast administratora. Dlatego ten krok przygotowuje też
dwa konta testowe, każde w osobnej przeglądarce, oba działające przez Burpa.

## Co robić

Burp Suite to serwer pośredniczący (proxy): stoi między przeglądarką a stroną i pokazuje każde żądanie i każdą
odpowiedź. Jego darmowa Community Edition wystarczy na tej ścieżce na długo. Krok przygotowuje cztery rzeczy, w tej
kolejności: Burpa, drugą przeglądarkę, która też kieruje ruch przez Burpa, dziennik na notatki i laboratorium
ćwiczeniowe z celowo podatnych aplikacji, działające tylko na twoim komputerze. Potem dwa konta w tym laboratorium, po
jednym na przeglądarkę. Jak działają żądanie, jego nagłówki i ciasteczka, wyjaśnia temat „Jak działa sieć WWW”
(link poniżej).

Nazwy menu, przycisków i ustawień podano tak, jak wyglądają w angielskim interfejsie.

<!-- pic: traffic -->

### Burp Suite i cztery podstawowe ruchy

Zainstaluj Burpa i poznaj cztery ruchy, na których opiera się cała ścieżka. Wszystkie cztery działają w darmowej
Community Edition i we wbudowanej przeglądarce Burpa, która nie wymaga konfiguracji.

<!-- pic: moves -->

1. Załóż darmowe konto w [Web Security Academy](https://portswigger.net/web-security). Laboratoria i samouczki
   poniżej wymagają zalogowania.
2. [Pobierz i zainstaluj Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install),
   a potem uruchom projekt tymczasowy z domyślnymi ustawieniami Burpa. Wybierz instalator dla swojego systemu, nie
   plik JAR: na Macu z Apple silicon przeglądarka Burpa działa tylko wtedy, gdy Burp jest zainstalowany instalatorem
   (chip widać w menu Apple > **About This Mac**).
   <!-- guide: install-burp-suite -->
3. Przejdź po kolei samouczki PortSwiggera dla początkujących, w przeglądarce Burpa (**Proxy > Intercept > Open
   browser**):
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)
     (Burp Repeater)

   Seria ma jeszcze dwa samouczki. Pomiń je: wymagają płatnej edycji Professional.

> [!TIP]
> Jeśli strony przestały się ładować, włączony jest **Intercept**: zatrzymuje każde żądanie, dopóki nie klikniesz
> **Forward**. Wyłącz go, gdy chcesz tylko obserwować.

**Gotowe, gdy:** umiesz przechwycić, zmienić i ponownie wysłać żądanie oraz ustawić zakres.

### Testowy profil Firefoksa

Druga przeglądarka, która też kieruje ruch przez Burpa, żeby można było być zalogowanym na dwa konta naraz. Używaj jej
tylko do testów: żadnych prywatnych logowań, żadnej synchronizacji (Sync).
<!-- guide: set-up-firefox-burp -->

1. Utwórz profil: kliknij ikonę konta na pasku narzędzi Firefoksa, potem **Profiles > + New profile**, i nazwij go
   "testing". Jeśli pozycji Profiles jeszcze nie ma (Mozilla włącza ją stopniowo), wpisz `about:profiles` w pasku
   adresu, kliknij **Create a New Profile**, a potem **Launch profile in new browser**.
2. W tym profilu zainstaluj [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/). W
   jego **Options**, na karcie **Proxies**, kliknij **Add** i wypełnij formularz:

   <!-- pic: foxyproxy -->
3. Zainstaluj certyfikat Burpa, żeby strony HTTPS działały przez Burpa: przy uruchomionym Burpie otwórz
   `http://burpsuite` i kliknij **CA Certificate**. Potem w Firefoksie otwórz **Settings > Privacy & Security >
   Certificates > View Certificates > Authorities > Import**, wybierz plik i zaznacz **This certificate can identify
   websites**. Uruchom Firefoksa ponownie i otwórz dowolną stronę HTTPS: brak ostrzeżenia oznacza, że działa.
4. Pozwól mu kierować przez Burpa także ruch do własnego komputera. Firefox domyślnie omija proxy dla `127.0.0.1`, a
   laboratorium działa właśnie tam. Tylko w tym profilu otwórz `about:config`, wyszukaj to ustawienie i przełącz je
   na `true`:

   <!-- pic: localhost -->
5. Otwórz kilka stron i zobacz, jak pojawiają się w Burpie w **Proxy > HTTP history**.

**Gotowe, gdy:** strony HTTPS otwierają się w profilu bez ostrzeżeń i są widoczne w Burpie.

### Dziennik i cotygodniowe bloki

Dziennik to miejsce na każde laboratorium, każdy raport i każdy pomysł od teraz: zwykłe pliki Markdown albo aplikacja
do notatek, na przykład Obsidian. Przygotuj teraz jego szkielet, żeby kolejne kroki tylko go wypełniały.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Utwórz pięć folderów pokazanych wyżej.
2. Utwórz dwa szablony z wierszami pokazanymi wyżej: dla notatek z laboratoriów i dla tygodniowego dziennika.
3. Zacznij notatkę klasy „Access control” tylko z nagłówkiem na listę kontrolną z pięciu punktów (wypełnia ją krok 2).
4. Zacznij rejestr raportów: tabelę z sześcioma kolumnami pokazanymi wyżej.
5. Dodaj do kalendarza pięć bloków nauki w tygodniu jako cykliczne wydarzenia:

   <!-- pic: week -->

**Gotowe, gdy:** szablony są zapisane, a bloki powtarzają się w kalendarzu.

### Laboratorium ćwiczeniowe

[Laboratorium do atakowania aplikacji webowych i API](/pl/lab/web-app-hacking/) uruchamia cztery celowo podatne
aplikacje (Juice Shop, WebGoat, VAmPI i DVGA), dostępne tylko z twojego komputera. Postępuj według tamtej strony;
pierwsze uruchomienie pobiera kilka gigabajtów.

1. Zainstaluj Dockera, jeśli jeszcze go nie ma: Docker Desktop na Windowsie albo Macu, Docker Engine z wtyczką
   Compose na Linuksie.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. W folderze `practice-lab` pobierz `compose.yaml` ze strony laboratorium i przeczytaj go: każdy wiersz z portem
   zaczyna się od `127.0.0.1`. Uruchom aplikacje, a potem je sprawdź:

   ```
   docker compose up -d
   docker compose ps
   ```

   Poczekaj, aż każda aplikacja pokaże `Up`. Na Macu z Apple silicon Juice Shop, WebGoat i VAmPI są zbudowane dla
   jego chipa; jeśli DVGA się nie uruchamia, użyj poprawki z części
   [Gdy coś nie działa](/pl/lab/web-app-hacking/#gdy-coś-nie-działa) na stronie laboratorium.
3. Otwórz każdą aplikację tak, jak opisuje strona laboratorium: Juice Shop pod adresem `http://127.0.0.1:3000`,
   WebGoat (załóż jego lokalne konto), VAmPI (raz `/createdb`), DVGA w trybie dla początkujących. Wyzwania Juice Shop
   zostaw na krok 2.
4. Otwórz Juice Shop zarówno w przeglądarce Burpa, jak i w testowym profilu Firefoksa, i sprawdź, czy żądania z obu
   pojawiają się w **Proxy > HTTP history**.
5. Dodaj Juice Shop do zakresu (scope) w Burpie: w **Target > Site map** kliknij prawym przyciskiem
   `http://127.0.0.1:3000`, wybierz **Add to scope** i kliknij **Yes**, gdy Burp zapyta o ruch spoza zakresu. Potem
   kliknij filtr wyświetlania nad listą w **Proxy > HTTP history** i zaznacz **Show only in-scope items**. Community
   Edition zapomina zakres po zamknięciu Burpa, więc dodawaj go za każdym razem.

**Gotowe, gdy:** wszystkie cztery aplikacje się otwierają, a żądania Juice Shop z obu przeglądarek są w Burpie.

### Dwa konta

Dwa konta w Juice Shop, każde w osobnej przeglądarce, oba przez Burpa. Od kroku 2 testy kontroli dostępu porównują, do
których danych jednego konta może sięgnąć drugie.

1. Załóż dwa konta z wymyślonymi adresami e-mail, „atakującego” i „ofiarę”: w Juice Shop **Account > Login > Not yet a
   customer?**, wypełnij formularz i kliknij **Register**, a potem się zaloguj. „Ofiara” działa w testowym profilu
   Firefoksa, „atakujący” w przeglądarce Burpa.
2. Sprawdź, czy w HTTP history w Burpie są żądania z obu, każde z własnym tokenem sesji. Juice Shop wysyła token w
   nagłówku `Authorization` każdego żądania, po `Bearer `.
3. Powtórz jedno żądanie z sesją drugiego konta: kliknij prawym przyciskiem jedno z żądań „ofiary” w **Proxy > HTTP
   history** i wybierz **Send to Repeater**. Na karcie **Repeater** zamień token po `Bearer ` na token „atakującego”
   (skopiuj go z dowolnego jego żądania):

   <!-- pic: repeater -->
4. Po skończonej pracy wyłącz laboratorium poleceniem `docker compose down`. Wyłączonej podatnej aplikacji nie da się
   zaatakować. Następnym razem `docker compose up -d` w tym samym folderze uruchomi ją znowu.

> [!TIP]
> Token sesji działa jak hasło do swojego konta, dopóki nie wygaśnie. Trzymaj tokeny w laboratorium: z dala od
> udostępnianych notatek, zrzutów ekranu, a później także raportów.

**Gotowe, gdy:** żądania obu kont widać w HTTP history w Burpie, a jedno żądanie zostało powtórzone w Repeaterze z sesją
drugiego konta.

### Zapisz to

1. W tygodniowym dzienniku zapisz: ile godzin zajęła każda część; zainstalowane wersje (Burp: **Help > About**;
   Firefox: **Help > About Firefox**, a na Macu **Firefox > About Firefox**; Docker: uruchom `docker version` i
   odczytaj wiersz `Server:`); co zajęło najwięcej czasu; co się zepsuło i jak to naprawić.

**Gotowe, gdy:** notatki są zapisane. Dzięki nim kolejna konfiguracja pójdzie dużo szybciej.

## Jak poszło

Najdłużej trwały Burp i samouczki, bo po drodze kusiło, żeby samemu znaleźć jakąś podatność. Reszta poszła gładko,
poza problemem opisanym wyżej: to punkt 4 części o profilu Firefoksa i najłatwiej go przeoczyć.

Całość działała na Burp Suite Community 2026.12.2, Firefoksie 162 i Docker Desktop 4.74. Na razie nie ma niczego, co
warto by zrobić inaczej.

## Twoja lista kontrolna

Krótka wersja do przejrzenia za każdym razem, gdy konfigurujesz wszystko od nowa:

1. Burp Suite Community się otwiera, a **Proxy > Intercept > Open browser** uruchamia wbudowaną przeglądarkę Burpa.
2. Testowy profil Firefoksa wysyła ruch przez FoxyProxy do Burpa na `127.0.0.1:8080`, certyfikat CA Burpa jest
   zaimportowany, a `network.proxy.allow_hijacking_localhost` ma wartość `true`.
3. Laboratorium działa ze wszystkimi portami na `127.0.0.1`, Juice Shop otwiera się pod `http://127.0.0.1:3000` i jest
   w zakresie (scope) Burpa.
4. Dwa konta, po jednym na przeglądarkę, każde z własnym tokenem w HTTP history w Burpie.
5. Laboratorium jest wyłączone po skończonej pracy.

## Raporty warte przeczytania

Trzy ujawnione raporty, w których niższa rola zrobiła coś, na co pozwolono tylko wyższej. Każdy błąd znaleziono,
porównując, co mogą dwie role, i właśnie do tego służą dwa konta.

## Gotowe, gdy

Burp, profil testowy, laboratorium i dwa konta działają razem: żądania obu kont widać w HTTP history w Burpie, a jedno
żądanie zostało powtórzone w Repeaterze z sesją drugiego konta.
