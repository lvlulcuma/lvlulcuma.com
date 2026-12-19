---
# Guide → lvlulcuma.com/pl/guides/install-burp-suite/
title: "Zainstaluj Burp Suite Community Edition"
date: 2026-12-18
category: install   # install | quick | configure | use | harden | fix
order: 14   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: []   # guides to do first (folder names); shown as "Before you start"
dek: "Darmowa edycja Burp Suite na Windowsie, macOS albo Linuksie: właściwy instalator, sprawdzony plik, pierwsze uruchomienie i wbudowana przeglądarka Burpa gotowa do testów."
visuals:
  which:
    kind: cards
    layout: rows
    cards:
      - title: "Windows"
        text: "Otwórz <strong>Settings > System > About</strong> i sprawdź <strong>System type</strong>."
        tags: ["Windows (x64)", "Windows (ARM)"]
      - title: "macOS"
        text: "Otwórz menu Apple > <strong>About This Mac</strong> i sprawdź wiersz <strong>Chip</strong> albo <strong>Processor</strong>."
        tags: ["macOS (Apple silicon)", "macOS (Intel)"]
      - title: "Linux"
        text: "Uruchom <code>uname -m</code>: <code>x86_64</code> to x64, <code>aarch64</code> albo <code>arm64</code> to ARM."
        tags: ["Linux (x64)", "Linux (ARM)"]
    caption: "Strona wydania ma też plik JAR. Pomiń go: jest dla własnych instalacji Javy, a na Apple silicon i komputerach z ARM wbudowana przeglądarka Burpa z nim nie działa."
  project:
    kind: window
    title: "Burp Suite · startup"
    head: ["Projekt", "W Community Edition"]
    rows:
      - ["Temporary project in memory", "Tak"]
      - ["New project on disk", "Tylko Professional"]
      - ["Open existing project", "Tylko Professional"]
    mark: 1
    caption: "Projekt tymczasowy istnieje tylko w pamięci: wszystko, co w nim jest, znika po zamknięciu Burpa."
  check:
    kind: route
    stages:
      - where: "W Burpie"
        steps: ["<strong>Proxy > Intercept</strong>", "<strong>Open browser</strong>"]
      - where: "W przeglądarce Burpa"
        steps: ["Otwórz <code>https://portswigger.net</code>"]
      - where: "Z powrotem w Burpie"
        steps: ["<strong>Proxy > HTTP history</strong> pokazuje żądanie"]
    caption: "Przeglądarka Burpa jest już skonfigurowana do pracy z Burpem, razem z HTTPS, więc nie potrzebuje ustawień proxy ani certyfikatu."
  intercept:
    kind: window
    title: "Proxy > Intercept"
    head: ["Ustawienie", "Co się dzieje"]
    rows:
      - ["Intercept", "…"]
    mark: 1
    states:
      - { label: "Intercept off", value: "Żądania przechodzą od razu, a Burp je zapisuje", tone: go }
      - { label: "Intercept on", value: "Każde żądanie czeka, aż klikniesz <strong>Forward</strong>", tone: stop }
    caption: "Strony, które nie chcą się do końca załadować, zwykle oznaczają włączony Intercept. Kliknij przycisk, żeby go wyłączyć."
---

Burp Suite stoi między przeglądarką a stroną i pokazuje każde żądanie i każdą odpowiedź, które przechodzą między nimi.
Jego darmowa Community Edition ma wszystko, czego potrzeba do nauki testowania aplikacji webowych: proxy, Repeater do
ponownego wysyłania żądań i wbudowaną przeglądarkę, której nie trzeba konfigurować. Od wersji 2026.4 jeden instalator
obejmuje obie edycje, a Community Edition wybiera się w trakcie instalacji. Ten poradnik powstał dla wersji 2026.12.4.

> [!NOTE]
> Nazwy przycisków i menu Windowsa i macOS są tu podane tak, jak wyglądają po angielsku. Jeśli twój system jest po
> polsku, są przetłumaczone, ale stoją w tych samych miejscach. Interfejs Burpa jest tylko po angielsku.

## Wybierz właściwy plik

1. Otwórz na stronie PortSwiggera [najnowsze wydanie Community Edition](https://portswigger.net/burp/releases/community/latest).
2. Sprawdź, którego pliku potrzebuje twój komputer:

   <!-- pic: which -->
3. Kliknij **Download** obok swojego.
4. Sprawdź plik: w części **Checksums** strona podaje skrót (hash) SHA-256 każdego pliku, w tej samej kolejności co
   pliki do pobrania. Oblicz skrót swojego pliku i porównaj oba. Jeśli się różnią, usuń plik i pobierz go ponownie.
   <!-- guide: check-hash -->

## Zainstaluj

<!-- for: windows -->
1. Otwórz pobrany plik `.exe`. Gdy Windows zapyta, czy zezwolić aplikacji na wprowadzanie zmian, wybierz **Yes**.
2. Gdy instalator zapyta, którą edycję zainstalować, wybierz **Community Edition**.
3. Przejdź przez pozostałe ekrany z proponowanymi ustawieniami i zakończ instalację.
<!-- for: macos -->
1. Otwórz pobrany plik `.dmg` i uruchom instalator, który jest w środku.
2. Gdy instalator zapyta, którą edycję zainstalować, wybierz **Community Edition**.
3. Przejdź przez pozostałe ekrany z proponowanymi ustawieniami i zakończ instalację.
<!-- for: linux -->
1. Otwórz terminal w folderze Downloads i nadaj instalatorowi prawo do uruchamiania. Zamień `FILE.sh` na nazwę
   pliku: wpisz pierwsze litery i naciśnij <kbd>Tab</kbd>, żeby uzupełnić resztę.

   ```sh
   chmod +x FILE.sh
   ```
2. Uruchom go jako zwykły użytkownik, bez `sudo`. Burp zainstaluje się wtedy w twoim katalogu domowym i będzie
   działał z twoimi uprawnieniami, a tego potrzebuje przeglądarka Burpa: jej piaskownica (sandbox) nie uruchamia
   się, gdy Burp działa jako root.

   ```sh
   ./FILE.sh
   ```
3. Gdy instalator zapyta, którą edycję zainstalować, wybierz **Community Edition**, a potem przejdź przez pozostałe
   ekrany z proponowanymi ustawieniami i zakończ instalację.
<!-- /for -->

## Pierwsze uruchomienie Burpa

1. Otwórz **Burp Suite Community Edition** tak, jak otwierasz każdą aplikację w swoim systemie.
2. Kreator startowy prosi o wybór projektu. Wybierz **Temporary project in memory** i kliknij **Next**:

   <!-- pic: project -->
3. Zostaw domyślną konfigurację i kliknij **Start Burp**.

> [!NOTE]
> Community Edition za każdym razem zaczyna nowy projekt tymczasowy. Wszystko, co warto zachować, na przykład
> ciekawe żądanie, przenieś do własnych notatek przed zamknięciem Burpa.

## Sprawdź, czy działa

<!-- pic: check -->

1. W Burpie przejdź do **Proxy > Intercept** i kliknij **Open browser**. Otworzy się wbudowana przeglądarka Burpa.
2. W tej przeglądarce otwórz `https://portswigger.net`. Strona załaduje się bez ostrzeżenia o certyfikacie.
3. Wróć do Burpa i otwórz **Proxy > HTTP history**. Żądanie do `portswigger.net` jest na liście. Kliknij je, żeby
   zobaczyć żądanie i odpowiedź.

Burp działa. Co dalej z nim robić, wyjaśniają
[samouczki PortSwiggera dla początkujących](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic):
cztery podstawowe ruchy, czyli przechwycić, zmienić, wysłać ponownie i ustawić zakres (scope). Żeby testować także
w drugiej przeglądarce, na dwóch kontach naraz, skonfiguruj testowy profil Firefoksa.
<!-- guide: set-up-firefox-burp -->

## Gdy coś nie działa

- **Strony w przeglądarce Burpa nie chcą się do końca załadować.** Włączony jest **Intercept** i Burp zatrzymuje każde
  żądanie, dopóki nie klikniesz **Forward**. W nowej instalacji jest wyłączony, ale łatwo go przypadkiem włączyć.

  <!-- pic: intercept -->
- **Przeglądarka Burpa nie otwiera się na Macu z Apple silicon albo na komputerze z ARM.** Burp został uruchomiony z
  pliku JAR, a z nim przeglądarka Burpa na tych chipach nie działa. Pobierz instalator dla swojego systemu
  i zainstaluj nim Burpa.
- **Przeglądarka Burpa nie otwiera się na Linuksie.** W Burpie otwórz **Help > Health check for Burp's browser**
  i przeczytaj, co pokazuje test. Jeśli Burp działa jako root, piaskownica przeglądarki się nie uruchomi: zainstaluj
  i uruchamiaj Burpa jako zwykły użytkownik. Nie wyłączaj piaskownicy, żeby obejść problem: PortSwigger ostrzega, że
  naraża to komputer na większe ryzyko. Na Ubuntu 24.04 i nowszych przyczyną jest często ograniczenie Ubuntu dotyczące
  przestrzeni nazw użytkowników (user namespaces), z których korzysta piaskownica. Zespół wsparcia PortSwiggera podał
  jako poprawkę profil AppArmor w
  [tym wątku wsparcia](https://forum.portswigger.net/thread/burp-s-browser-renderer-is-not-working-how-do-i-fix-this-a1194e46).
