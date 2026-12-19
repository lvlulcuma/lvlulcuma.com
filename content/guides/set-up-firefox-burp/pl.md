---
# Guide → lvlulcuma.com/pl/guides/set-up-firefox-burp/
title: "Skonfiguruj testowy profil Firefoksa dla Burpa"
date: 2026-12-18
category: configure   # install | quick | configure | use | harden | fix
order: 5   # position within its category
time: 15   # rough minutes to complete
platforms: [windows, macos, linux]   # windows | macos | linux
requires: [install-burp-suite]   # guides to do first (folder names); shown as "Before you start"
dek: "Osobny Firefox tylko do testów: jego ruch idzie przez Burpa dzięki FoxyProxy, HTTPS działa z certyfikatem Burpa, a w Burpie widać nawet laboratorium na własnym komputerze."
visuals:
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Pole", "Co wpisać"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "127.0.0.1:8080 to adres, na którym Burp domyślnie nasłuchuje. Lista <strong>Type</strong> w FoxyProxy ma też gotową pozycję <strong>Burp</strong>, która wpisuje ten sam adres i port."
  popup:
    kind: window
    title: "FoxyProxy · przycisk na pasku"
    head: ["Wybór", "Co robi"]
    rows:
      - ["Disable", "Firefox łączy się bezpośrednio, bez Burpa"]
      - ["Proxy by Patterns", "Przez proxy idą tylko adresy z twojej listy"]
      - ["Burp", "Wszystko idzie przez Burpa"]
    mark: 3
    caption: "Przełączaj na <strong>Disable</strong>, gdy Burp nie działa, bo inaczej strony się nie otworzą."
  cert:
    kind: route
    stages:
      - where: "Przy działającym Burpie"
        steps: ["Otwórz <code>http://burpsuite</code>", "<strong>CA Certificate</strong> pobiera plik"]
      - where: "W ustawieniach Firefoksa"
        steps: ["<strong>Privacy & Security > Certificates > View Certificates</strong>", "<strong>Authorities > Import</strong>, potem wybierz plik", "Zaznacz <strong>This certificate can identify websites</strong>"]
      - where: "Na koniec"
        steps: ["Uruchom Firefoksa ponownie"]
    caption: "Burp tworzy własny certyfikat dla każdej odwiedzanej strony HTTPS. Firefox je akceptuje, gdy ufa urzędowi certyfikacji Burpa."
  localhost:
    kind: window
    title: "about:config"
    head: ["Ustawienie", "Wartość"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Domyślnie w Firefoksie", value: "false", tone: stop }
      - { label: "Do testów", value: "true", tone: go }
    caption: "Przy wartości <code>false</code> żądania do <code>127.0.0.1</code> i <code>localhost</code> omijają każde proxy, więc laboratorium na twoim komputerze nie trafia do Burpa."
---

Wbudowana przeglądarka Burpa i tak wysyła wszystko przez Burpa. Testowy profil Firefoksa to druga przeglądarka, która
robi to samo, więc na stronie testowej można być zalogowanym jako dwóch różnych użytkowników naraz, po jednym w każdej
przeglądarce. Profil to osobny Firefox z własnymi ustawieniami, dodatkami i logowaniami, więc nic z tego nie dotyka
Firefoksa, którego używasz na co dzień.

> [!NOTE]
> Nazwy przycisków i menu Firefoksa są tu podane tak, jak wyglądają po angielsku. Jeśli twój Firefox jest po
> polsku, są przetłumaczone, ale stoją w tych samych miejscach. Interfejsy Burpa i FoxyProxy są po angielsku.

> [!TIP]
> Używaj profilu testowego tylko do testów: żadnych prywatnych kont, zapisanych haseł ani logowania do synchronizacji.

## Utwórz profil testowy

1. Na pasku narzędzi Firefoksa kliknij ikonę konta, potem pozycję **Profiles**, a następnie **+ New profile**.
   Firefox otworzy nowy profil w drugim oknie.
2. Nazwij go "testing" i kliknij **Done editing**.
3. Nie ma pozycji **Profiles**? Mozilla wciąż włącza ją stopniowo. Wpisz wtedy `about:profiles` w pasku adresu,
   kliknij **Create a New Profile**, potem **Next**, nazwij profil "testing" i kliknij **Finish**. Pod nowym profilem
   kliknij **Launch profile in new browser**.

Wszystko poniżej rób w oknie testowym. Żeby później otworzyć je ponownie, kliknij ikonę konta, potem nazwę bieżącego
profilu i wybierz "testing".

## Skieruj jego ruch do Burpa

FoxyProxy to darmowy dodatek, który jednym kliknięciem przełącza Firefoksa między serwerami proxy, więc profil
testowy idzie przez Burpa, gdy testujesz, i łączy się bezpośrednio, gdy nie.

1. Otwórz [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) na stronie dodatków
   Firefoksa, kliknij **Add to Firefox** i potwierdź.
2. Kliknij przycisk FoxyProxy na pasku narzędzi i wybierz **Options**. Jeśli go nie widać, otwórz najpierw przycisk
   rozszerzeń (puzzel) na pasku.
3. Otwórz kartę **Proxies**, kliknij **Add** i wypełnij formularz:

   <!-- pic: foxyproxy -->
4. Kliknij **Save**.
5. Kliknij przycisk FoxyProxy na pasku narzędzi i wybierz **Burp**:

   <!-- pic: popup -->

## Zaufaj certyfikatowi Burpa

Bez tego kroku każda strona HTTPS pokaże ostrzeżenie o bezpieczeństwie, bo połączenie nawiązuje Burp i podpisuje je
własnym certyfikatem.

<!-- pic: cert -->

1. Uruchom Burpa, jeśli jeszcze nie działa, i zostaw FoxyProxy na **Burp**.
2. Otwórz `http://burpsuite`. Pojawi się strona powitalna Burpa. Kliknij **CA Certificate** w prawym górnym rogu
   i zapisz plik.
3. Otwórz **Settings** w Firefoksie, przejdź do **Privacy & Security**, przewiń do **Certificates** i kliknij **View
   Certificates**.
4. Na karcie **Authorities** kliknij **Import**, wybierz zapisany plik i kliknij **Open**.
5. Zaznacz **This certificate can identify websites** i kliknij **OK**.
6. Uruchom Firefoksa ponownie (profil testowy).

> [!WARNING]
> Importuj certyfikat Burpa tylko do profilu testowego. Przeglądarka, która mu ufa, akceptuje każdy certyfikat
> utworzony przez Burpa, więc nie powinien trafić do Firefoksa, w którym logujesz się do banku czy poczty.

## Pozwól na proxy dla własnego komputera

Laboratoria do ćwiczeń zwykle działają na twoim komputerze, pod adresem `127.0.0.1`. Firefox nigdy nie wysyła takich
żądań przez proxy, dopóki nie pozwoli na to jedno ustawienie.

1. Wpisz `about:config` w pasku adresu i zaakceptuj ostrzeżenie.
2. Wyszukaj `network.proxy.allow_hijacking_localhost` i kliknij jego przycisk przełączania, żeby wartość brzmiała
   `true`:

   <!-- pic: localhost -->

To ustawienie należy do tego profilu, więc twój codzienny Firefox zachowuje wartość domyślną.

## Sprawdź, czy działa

1. Przy działającym Burpie i FoxyProxy ustawionym na **Burp** otwórz dowolną stronę HTTPS. Załaduje się bez
   ostrzeżenia o bezpieczeństwie.
2. W Burpie otwórz **Proxy > HTTP history**. Żądania tej strony są na liście.
3. Jeśli na twoim komputerze działa laboratorium, na przykład
   [laboratorium do atakowania aplikacji webowych i API](/pl/lab/web-app-hacking/), otwórz je w profilu testowym. Jego
   żądania do `127.0.0.1` też pojawią się w **HTTP history**.

## Gdy coś nie działa

- **`http://burpsuite` się nie otwiera albo żadna strona się nie ładuje.** Burp nie działa albo FoxyProxy nie jest
  ustawione na **Burp**. Jeśli to jest w porządku, sprawdź nasłuch Burpa: w **Settings** w Burpie przejdź do **Tools >
  Proxy**. W **Proxy listeners** przy `127.0.0.1:8080` powinno być zaznaczone **Running**.
- **Każda strona HTTPS pokazuje ostrzeżenie o bezpieczeństwie.** Certyfikat nie jest zaimportowany do tego profilu
  albo nie zaznaczono **This certificate can identify websites**. Każda instalacja Burpa tworzy własny certyfikat,
  więc po ponownej instalacji Burpa usuń stary i zaimportuj nowy.
- **Laboratorium się ładuje, ale jego żądań nie ma w Burpie.** `network.proxy.allow_hijacking_localhost` w tym
  profilu wciąż ma wartość `false`.
- **Żeby później usunąć certyfikat Burpa:** wróć do **View Certificates > Authorities**, wybierz **PortSwigger CA**,
  kliknij **Delete or Distrust**, potem **OK** i uruchom Firefoksa ponownie.
