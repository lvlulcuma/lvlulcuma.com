---
title: "Kontrola dostępu i IDOR"
dek: "Naucz się sprawdzać, czy aplikacja pyta, czyje dane wydaje: na dziewięciu laboratoriach, w sklepie do ćwiczeń i we własnej małej aplikacji."
step: 2
date: 2026-12-28
week: 2
from: 2026-12-14
to: 2026-12-23
hours: 10.45
cwe: [639, 862]
topics: [web-app-testing, access-control-in-code]
lab: web-app-hacking
visuals:
  # PortSwigger's access control topic (sources): the two directions.
  directions:
    kind: cards
    cards:
      - title: "Pionowo"
        text: "Zwykły użytkownik sięga po to, co wolno tylko administratorom."
        tags: ["strona administratora", "zmiana roli"]
      - title: "Poziomo"
        text: "Użytkownik sięga po takie same rzeczy innego użytkownika."
        tags: ["cudza strona konta", "cudze pliki"]
    caption: "Gdy aplikacja pobiera coś po ID z żądania i nie pyta, czyje to jest, mamy niebezpieczne bezpośrednie odwołanie do obiektu (insecure direct object reference, IDOR)."
  method:
    kind: cards
    cards:
      - title: "W ciemno"
        text: "Przeczytaj opis laboratorium i spróbuj samodzielnie."
        tags: ["W przeglądarce Burpa"]
      - title: "Nie wychodzi"
        text: "Otwórz rozwiązanie, ale nie wcześniej, niż minie czas."
        tags: ["Najwyżej 45 minut"]
      - title: "Dlaczego"
        text: "Powiedz, na co liczył programista i co to naprawi."
        tags: ["Po jednym zdaniu"]
      - title: "Jeszcze raz"
        text: "Powtórz z pamięci dwa laboratoria, które trwały najdłużej."
        tags: ["Następnego dnia"]
  # OWASP WSTG-ATHZ-04 (sources): map every place where user input picks out an object.
  ids:
    kind: cards
    cards:
      - title: "Adres"
        tags: ["/orders/1042"]
      - title: "Treść żądania"
        tags: ["\"orderId\": 1042"]
      - title: "Nagłówki i ciasteczka"
        tags: ["X-Account-Id: 57"]
      - title: "Nazwy plików"
        tags: ["invoice-1042.pdf"]
    caption: "Przykłady są zmyślone. Wszystko, co wskazuje jedną konkretną rzecz, to ID, jakkolwiek wygląda."
  # Juice Shop's data/static/challenges.yml (sources): names, stars and goals.
  shop:
    kind: cards
    layout: rows
    cards:
      - title: "Score Board"
        text: "Znajdź ją najpierw: pokazuje, co już rozwiązane."
        tags: ["1 gwiazdka"]
      - title: "View Basket"
        text: "Zobacz koszyk drugiego konta."
        tags: ["2 gwiazdki"]
      - title: "Admin Section"
        text: "Dostań się na stronę administracyjną sklepu."
        tags: ["2 gwiazdki"]
      - title: "Five-Star Feedback"
        text: "Usuń wszystkie opinie z 5 gwiazdkami."
        tags: ["2 gwiazdki"]
  # The author's own app, from his notes.
  routes:
    kind: window
    title: "app.py"
    head: ["Żądanie", "Co robi"]
    rows:
      - ["GET /", "Pokazuje formularz logowania"]
      - ["POST /login", "Sprawdza hasło i zapisuje nazwę użytkownika w sesji"]
      - ["GET /notes", "Wypisuje numery twoich własnych notatek"]
      - ["GET /notes/&lt;id&gt;", "Sprawdza, czy ktoś jest zalogowany, i pokazuje notatkę"]
    mark: 4
    caption: "Błąd jest w wyróżnionym wierszu: aplikacja nie pyta, czyja to notatka."
  fixed:
    kind: window
    title: "Burp Repeater"
    head: ["Żądanie Boba", "Odpowiedź aplikacji"]
    rows:
      - ["GET /notes/1", "…"]
    mark: 1
    states:
      - { label: "Przed poprawką", value: "<code>200</code> i notatka Alicji", tone: stop }
      - { label: "Po poprawce", value: "<code>404</code> Not Found", tone: go }
    caption: "To samo żądanie w tej samej sesji. Zmieniła się tylko aplikacja."
went:
  stats:
    - { n: "10 godz. 27 min", label: "w ciągu dwóch tygodni planu" }
    - { n: "9 z 9", label: "laboratoriów w ciemno, razem w godzinę" }
    - { n: "3 godz.", label: "w Juice Shop, najdłuższa część" }
    - { n: "1 wiersz", label: "zmieniony, żeby naprawić własną aplikację na 59 wierszy" }
  hours:
    - { part: "Czytanie i laboratoria pionowe", h: 1.95 }
    - { part: "Czytanie i laboratoria poziome", h: 2.5 }
    - { part: "Juice Shop", h: 3 }
    - { part: "Trzy raporty", h: 1 }
    - { part: "Własna aplikacja", h: 1.25 }
    - { part: "Lista kontrolna i notatki", h: 0.75 }
  snags:
    - problem: "Aplikacja nie chciała się uruchomić: w kodzie było <code>Flask(__idor__)</code>."
      fix: "Tam zawsze jest <code>Flask(__name__)</code>. <code>__name__</code> jest wbudowane w Pythona, to nie miejsce na nazwę aplikacji."
    - problem: "Polecenie <code>flask --app run --port 5001</code> odpowiedziało <code>No such option: --port</code>."
      fix: "Brakowało nazwy pliku: <code>flask --app app run --port 5001</code>."
    - problem: "Port <code>5001</code> był już zajęty. Używa go też VAmPI z laboratorium ćwiczeniowego."
      fix: "Aplikacja przeszła na <code>5005</code>. Nada się każdy wolny port."
reports:
  - title: "Cudze załączniki dało się otworzyć przez podsumowanie raportu"
    url: "https://hackerone.com/reports/2442008"
    where: "Własny program HackerOne"
    year: 2024
    paid: "Wypłacono, kwota ukryta"
    line: "Inne formularze sprawdzały, czyj to plik. Podsumowanie nie, i jeden endpoint wystarczył, żeby otworzyć pliki wszystkich."
  - title: "Webhook innej firmy dało się zmienić i usunąć"
    url: "https://hackerone.com/reports/3979217"
    where: "Basecamp · HackerOne"
    year: 2026
    paid: "Wypłacono, kwota ukryta"
    line: "Webhook wysyła nowości z projektu pod adres wybrany przez firmę. Odczyt był zablokowany, ale zmiana i usunięcie działały, jeśli projekt był otwarty dla wszystkich w tej firmie."
  - title: "Pasażer mógł zobaczyć przejazd innego pasażera"
    url: "https://hackerone.com/reports/2374730"
    where: "Bykea · HackerOne"
    year: 2024
    paid: "Wypłacono, kwota ukryta"
    line: "Długie ID to nie kontrola dostępu. Własne logowanie i ID cudzej rezerwacji wystarczyły, żeby zobaczyć cudzy przejazd."
# The checkpoint before the finish line (docs/claude/bug-bounty-step.md, section 4b). `answer` counts from 1; `see` is the part
# of What to do it goes back to, or a section; "setup:…" goes back to step 1. Both are the same in every language.
checkpoint:
  - kind: "Co dalej?"
    q: "Jako pierwsze konto testowe prosisz o projekt drugiego, podając jego ID. Odpowiedź to <code>403</code>. Czego próbujesz dalej?"
    options:
      - "Niczego: sprawdzenie działa"
      - "Zmienić go i usunąć, z tym samym ID"
      - "To samo żądanie, ale tysiąc razy szybciej"
    answer: 2
    why: "To raport o Basecampie. Odczyt był zablokowany, ale zmiana i usunięcie działały. Każda akcja potrzebuje własnego sprawdzenia, a zabraknąć może dowolnego z nich."
    see: reports
  - kind: "Za kulisami menu"
    q: "Strony administratora nie ma w menu. Jeśli zwykły użytkownik i tak ją otworzy, strona ukrywa przyciski. „Teraz jest bezpiecznie”, mówi programista. Co sprawdzasz?"
    options:
      - "Czy stronę znajduje wyszukiwarka"
      - "Czy trudno odgadnąć jej adres"
      - "Czy serwer odrzuca żądania tej strony od zwykłego użytkownika"
      - "Nic: bez przycisków nie ma czego kliknąć"
    answer: 3
    why: "Strona działa w przeglądarce samego użytkownika, więc ukrywanie czegoś w niej nikogo nie zatrzyma. Wykonaj akcję jako administrator, a potem wyślij to samo żądanie w sesji zwykłego użytkownika. Liczy się tylko odpowiedź serwera."
    see: checklist
  - kind: "Pusta historia"
    q: "Twoja aplikacja otwiera się pod <code>127.0.0.1:5005</code> w obu przeglądarkach. Historia w Burpie pokazuje tylko to, co w zakresie (scope), i nic z niej tam nie ma. Dlaczego?"
    options:
      - "W zakresie jest tylko adres Juice Shop"
      - "Burp nie umie czytać aplikacji we Flasku"
      - "Aplikacja najpierw potrzebuje HTTPS"
    answer: 1
    why: "Do zakresu należą adresy zaczynające się od tego, co dodano, a Juice Shop ma inny port. Dodaj też <code>http://127.0.0.1:5005</code>. Darmowa edycja zapomina oba po zamknięciu."
    see: "setup:3"
  - kind: "Napisz poprawkę"
    q: "Bob prosi o notatkę 1. Istnieje, ale należy do Alicji. Co powinna odpowiedzieć twoja aplikacja?"
    options:
      - "<code>403</code>, „Ta notatka należy do Alicji”"
      - "<code>200</code> i pustą stronę"
      - "<code>404</code>, jakby notatki 1 nie było"
    answer: 3
    why: "Gdy w obu przypadkach przychodzi to samo <code>404</code>, nikt się nie dowie, które notatki istnieją. <code>403</code> też zatrzymuje Boba, ale mówi mu, że notatka 1 istnieje, a nawet czyja jest."
    see: 5
  - kind: "Obroń swój raport"
    q: "Zgłaszasz IDOR. Program chce obniżyć poziom ważności, bo tak długich ID nie da się odgadnąć. Co najbardziej ci pomoże?"
    options:
      - "Dłuższy raport z większą liczbą zrzutów ekranu"
      - "Miejsce, w którym aplikacja pokazuje ID innych osób"
      - "Skrypt, który całą noc zgaduje ID"
    answer: 2
    why: "Jeśli aplikacja sama zdradza ID, we wpisie albo w profilu, nikt nie musi zgadywać. Bykea też podniosła ten argument przy swoich ID rezerwacji, ale zostawiła poziom High."
    see: checklist
  - kind: "Przed wysłaniem"
    q: "W twoim raporcie jest żądanie z Repeatera, żeby program mógł powtórzyć test. Co usuwasz z niego najpierw?"
    options:
      - "Ciasteczko lub token twojej sesji"
      - "ID, które zostało zmienione"
      - "Nazwę endpointu"
    answer: 1
    why: "Token sesji działa jak hasło, dopóki nie wygaśnie, więc w raportach nie ma dla niego miejsca. Zmienione ID i endpoint zostają: bez nich nikt nie powtórzy testu."
    see: "setup:4"
sources:
  - name: "PortSwigger Web Security Academy: Access control vulnerabilities and privilege escalation"
    url: "https://portswigger.net/web-security/access-control"
  - name: "PortSwigger Web Security Academy: All labs (access control)"
    url: "https://portswigger.net/web-security/all-labs#access-control-vulnerabilities"
  - name: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
  - name: "OWASP Web Security Testing Guide: Insecure Direct Object References (WSTG-ATHZ-04)"
    url: "https://wstg.owasp.org/latest/09-Authorization/04-Insecure_Direct_Object_References/"
  - name: "OWASP Cheat Sheet: Insecure Direct Object Reference Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
  - name: "HackerOne: 3 Signals You Can't Ignore from the 2025 Hacker-Powered Security Report (4 Nov 2025)"
    url: "https://www.hackerone.com/blog/ai-security-trends-2025"
  - name: "OWASP Juice Shop: the challenges, with their stars and goals"
    url: "https://github.com/juice-shop/juice-shop/blob/master/data/static/challenges.yml"
  - name: "Flask documentation: Installation"
    url: "https://flask.palletsprojects.com/en/stable/installation/"
  - name: "Flask documentation: Quickstart (sessions, the --host option)"
    url: "https://flask.palletsprojects.com/quickstart/"
  - name: "Flask documentation: Development Server (choosing a port)"
    url: "https://flask.palletsprojects.com/server"
  - name: "PortSwigger: Setting the initial test scope in Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "HackerOne report 2442008: Attachment disclosure via summary report"
    url: "https://hackerone.com/reports/2442008"
  - name: "HackerOne report 3979217: Cross-account webhook takeover (Basecamp)"
    url: "https://hackerone.com/reports/3979217"
  - name: "HackerOne report 2374730: Broken Access Control (IDOR) in Booking Detail and Bids (Bykea)"
    url: "https://hackerone.com/reports/2374730"
---

## Dlaczego ten krok i dlaczego teraz

Kontrola dostępu decyduje, co komu wolno w aplikacji. Idzie pierwsza, bo często zawodzi: wadliwa kontrola dostępu
zajmuje pierwsze miejsce w OWASP Top 10:2025. W raporcie HackerOne za 2025 rok potwierdzonych zgłoszeń IDOR było o 29%
więcej niż rok wcześniej. A wszystko już gotowe: do testów potrzeba dwóch kont, a te przygotował krok 1.

## Co robić

Przeczytaj, na czym to polega, poćwicz na laboratoriach i w Juice Shop, a potem napisz ten błąd samodzielnie i go
napraw. Jak działa i jak mu zapobiegać, wyjaśnia [strona o IDOR](/pl/cwe/639/).

Nazwy menu, przycisków, laboratoriów i wyzwań podano tak, jak wyglądają w angielskim interfejsie.

### Dwa kierunki, w których sprawdzenie zawodzi

Logowanie dowodzi, kim jesteś. Kontrola dostępu decyduje, czego wolno ci dotknąć, a zawieść może w dwóch kierunkach:

<!-- pic: directions -->

1. Otwórz [temat o kontroli dostępu](https://portswigger.net/web-security/access-control) od PortSwiggera i czytaj od
   początku do końca części "Insecure direct object references".
2. Trzy następne części na razie pomiń i przeczytaj ostatnią, "How to prevent access control vulnerabilities".

**Gotowe, gdy:** o każdym żądaniu umiesz powiedzieć, czemu w nim ufa aplikacja i w którym kierunku zawiodłoby brakujące
sprawdzenie.

### Laboratoria pionowe

Cztery laboratoria dla początkujących (poziom Apprentice), w których zwykły użytkownik sięga po funkcje administratora.
Każde laboratorium w tym kroku przechodź tak samo:

<!-- pic: method -->

1. [Unprotected admin functionality](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality)
2. [Unprotected admin functionality with unpredictable URL](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality-with-unpredictable-url)
3. [User role controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter)
4. [User role can be modified in user profile](https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile)

> [!TIP]
> Nie wychodzi? Czytaj to, co wysłał serwer, a nie tylko to, co pokazuje strona. W Burpie, w **Proxy > HTTP history**,
> każda odpowiedź jest w całości.

**Gotowe, gdy:** wszystkie cztery są rozwiązane, a o każdym umiesz powiedzieć, na co liczył programista.

### Laboratoria poziome

Jeszcze pięć laboratoriów na poziomie Apprentice, w których jeden użytkownik sięga po dane drugiego, zmieniając ID. ID
może być w wielu miejscach:

<!-- pic: ids -->

1. [User ID controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter)
2. [User ID controlled by request parameter, with unpredictable user IDs](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-unpredictable-user-ids)
3. [User ID controlled by request parameter with data leakage in redirect](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-data-leakage-in-redirect)
4. [User ID controlled by request parameter with password disclosure](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-password-disclosure)
5. [Insecure direct object references](https://portswigger.net/web-security/access-control/lab-insecure-direct-object-references)

**Gotowe, gdy:** wszystkie pięć jest rozwiązanych, a dwa najdłuższe udało się powtórzyć z pamięci.

### Te same błędy w Juice Shop

Teraz w całej aplikacji zamiast w małym laboratorium. Przydadzą się
[laboratorium ćwiczeniowe](/pl/lab/web-app-hacking/) i dwa konta z kroku 1.

1. Uruchom laboratorium poleceniem `docker compose up -d`. Jeśli było wyłączone, dane zniknęły, więc zarejestruj oba
   konta jeszcze raz.
2. Zaloguj się jako „ofiara” w profilu Firefoksa i jako „atakujący” w przeglądarce Burpa. Jeśli Burp był zamknięty,
   znów dodaj Juice Shop do zakresu (scope).
3. Rozwiąż te cztery wyzwania bez podpowiedzi Juice Shop:

   <!-- pic: shop -->
4. Chcesz więcej? Forged Feedback, Forged Review, Manipulate Basket i Product Tampering (3 gwiazdki) opierają się na
   tych samych pomysłach. Kolejne kroki ich nie wymagają.
5. Wyłącz laboratorium poleceniem `docker compose down`.

> [!TIP]
> "Partially solved" na Score Board to nic złego. Zostało tylko dodatkowe wyzwanie z kodem: znaleźć w nim błąd.

**Gotowe, gdy:** na Score Board rozwiązane są wszystkie trzy wyzwania z 2 gwiazdkami.

### Zbuduj błąd, a potem go napraw

Napisz ten błąd samodzielnie, a zobaczysz, dlaczego jest tak częsty: kod bez sprawdzenia wygląda na skończony. Aplikacja
to malutki notatnik we Flasku, niewielkim frameworku dla Pythona 3.9 lub nowszego. Przygotuj ją w nowym folderze:

<!-- for: windows -->

```
py -3 -m venv .venv
.venv\Scripts\activate
pip install flask
```

<!-- for: macos, linux -->

```
python3 -m venv .venv
. .venv/bin/activate
pip install flask
```

<!-- /for -->

1. Napisz `app.py` na 30–80 wierszy z dwojgiem zmyślonych użytkowników, `alice` i `bob`. Notatka 1 należy do Alicji,
   notatka 2 do Boba. Aplikacja odpowiada na cztery żądania:

   <!-- pic: routes -->

   Oto wyróżniony wiersz w kodzie, razem z błędem:

   ```python
   @app.get("/notes/<int:note_id>")
   def show_note(note_id):
       user = session.get("user")
       if user is None:
           abort(401)
       if note_id not in notes:
           abort(404)
       return notes[note_id]["text"]
   ```

   Logowanie możesz wziąć z części [Sessions](https://flask.palletsprojects.com/quickstart/#sessions) we wprowadzeniu do
   Flaska.
2. Uruchom aplikację i otwórz `http://127.0.0.1:5005`:

   ```
   flask --app app run --port 5005
   ```
3. Dodaj ten adres do zakresu w Burpie. Zaloguj się jako `alice` w profilu Firefoksa i jako `bob` w przeglądarce Burpa.
4. Złam ją: otwórz notatkę Boba, wyślij żądanie do Repeatera i poproś zamiast niej o notatkę 1. Notatka Alicji wraca w
   sesji Boba.
5. Napraw ją jednym dodatkowym warunkiem: właścicielem notatki musi być użytkownik z sesji. Nigdy nie bierz tej nazwy z
   żądania.

   ```python
       if note_id not in notes or notes[note_id]["owner"] != user:
           abort(404)
   ```
6. Zatrzymaj aplikację klawiszami **Ctrl+C**, uruchom ją znowu i wyślij to samo żądanie:

   <!-- pic: fixed -->
7. Sprawdź, czy Alicja nadal dostaje swoją notatkę, i zatrzymaj aplikację.

> [!WARNING]
> Nie dodawaj `--host=0.0.0.0`: to otwiera aplikację na całą twoją sieć. Domyślnie ma do niej dostęp tylko twój
> komputer.

> [!TIP]
> Po ponownym uruchomieniu przychodzi `401`? Sesja przepadła. Ustaw `app.secret_key` na stałą wartość, a logowanie
> przetrwa restart.

**Gotowe, gdy:** żądanie Boba dostaje notatkę Alicji przed poprawką i `404` po niej.

### Notatki i własna lista kontrolna
<!-- optional -->

Kolejne kroki tego nie wymagają. Jeśli prowadzisz dziennik, zapisz w nim:
<!-- guide: set-up-hacking-journal -->

1. Notatkę z każdego laboratorium: na co liczył programista, które żądanie to złamało i poprawkę w jednym wierszu.
   Dodaj, co od teraz sprawdzać w każdej aplikacji.
2. Notatkę z każdego raportu poniżej: funkcja, założenie, żądanie, skutki i gdzie jeszcze ten pomysł może zadziałać.
3. Własną wersję listy kontrolnej poniżej, w notatce „Access control”.
4. W tygodniowym dzienniku: godziny, co trwało najdłużej i co się zepsuło.

**Gotowe, gdy:** każde laboratorium i każdy raport ma swoją notatkę, a lista kontrolna jest zapisana twoimi słowami.

## Jak poszło

Laboratoria poszły szybko. Ostatnie na początku zmyliło, bo ID było nie tam, gdzie się go szukało. Juice Shop zajął
dużo więcej czasu: sama Admin Section zatrzymała na dłużej, niż można było się spodziewać.

We własnej aplikacji najtrudniej było zrozumieć logowanie: jak współpracują formularz, sprawdzanie hasła i sesja Flaska.
Sam błąd to jedno niezadane pytanie. Kod pytał, czy ktoś jest zalogowany, ale nie pytał, czyja to notatka.

Aplikacja działała na Pythonie 3.9 i Flasku 3.1.3, a Burp Suite Community był w wersji 2026.12.2. Następnym razem warto
od razu wybrać port `5005`.

## Twoja lista kontrolna

Pięć testów dla każdej aplikacji, zawsze między dwoma własnymi kontami:

1. Zamieniaj ID swoich kont wszędzie, gdzie się pojawiają: w adresie, treści żądania, nagłówkach, ciasteczkach i nazwach
   plików.
2. Gdy `GET` nie pokazuje rzeczy drugiego konta, i tak spróbuj ją zmienić lub usunąć przez `PUT`, `PATCH` i `DELETE`.
3. Jeśli adres API zawiera wersję, na przykład `/v2/`, wyślij to samo żądanie do `/v1/`. W starej wersji może brakować
   sprawdzenia.
4. Szukaj miejsc, w których aplikacja zdradza ID użytkowników: wpisy, profile, przekierowania i odpowiedzi. Jeśli widać
   tam ID twojego drugiego konta, atakujący znajdzie czyjekolwiek.
5. Wykonaj akcję administratora jako administrator, a potem wyślij to samo żądanie w sesji zwykłego użytkownika. Ukrycie
   strony lub przycisku w przeglądarce to nie sprawdzenie.

## Raporty warte przeczytania

Ten sam błąd co w laboratoriach, ale w prawdziwych produktach. W każdym raporcie dowodem były dwa własne konta
zgłaszającego. Zanim przeczytasz, jak to zrobiono, zgadnij, którego sprawdzenia zabrakło.

## Gotowe, gdy

To samo żądanie z ID drugiego konta dostaje cudzą notatkę przed twoją poprawką i `404` po niej.
