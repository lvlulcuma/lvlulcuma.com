---
title: "Wystarczy tablica rejestracyjna: jak luki w serwisach internetowych pozwalały obcym otwierać, uruchamiać i śledzić auta"
date: 2026-08-31
topic: api
dek: "Badacze otwierali, uruchamiali i śledzili cudze samochody, nie dotykając ich — przez strony internetowe, które stoją za tymi autami. Dziewięć przypadków z lat 2022–2026 pokazuje, czego potrzebował atakujący, którymi drzwiami wchodził i co mogą zrobić właściciele oraz twórcy API."
related: "lab/web-app-hacking"
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

W czerwcu 2024 roku niewielki zespół badaczy bezpieczeństwa zbudował narzędzie, które działało w dwóch krokach. Wpisać
numer rejestracyjny samochodu Kia, odczekać około 30 sekund i wysłać do auta polecenie: otwórz, uruchom, zatrąb,
zlokalizuj. Działało to na samochodach Kia wyprodukowanych po 2013 roku, niezależnie od tego, czy właściciel płacił za
usługi łączności Kia. Właściciel nie dostawał żadnej wiadomości, że coś się zmieniło
([Sam Curry i zespół](https://samcurry.net/hacking-kia);
[Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).

Nikt nie dotykał samochodu. Nikt nie kopiował kluczyka ani nie nagrywał sygnału radiowego. Każdy krok był zwykłym
żądaniem do serwera Kia, takim samym, jakie przeglądarka wysyła, gdy logujesz się w sklepie internetowym.

Kia naprawiła błąd i twierdzi, że nigdy nie wykorzystano go przeciwko prawdziwym właścicielom. Ale Kia nie była jedyna.
Od listopada 2022 do sierpnia 2026 roku badacze opublikowali dziewięć przypadków, w tym ten z Kią. W każdym obcy mogli
sterować cudzymi autami albo je śledzić przez systemy internetowe producentów samochodów i firm z branży technologii
motoryzacyjnych. Zestawione obok siebie składają się w wyraźny obraz: <mark>żaden z dziewięciu nie wymagał samochodu,
kluczyka ani hasła właściciela. Wystarczał co najwyżej numer rejestracyjny, VIN, imię i nazwisko albo e-mail. W pięciu
przypadkach droga prowadziła przez drzwi zbudowane dla personelu.</mark>

> [!ASIDE] VIN
> 17-znakowy numer seryjny samochodu. Jest umieszczony na desce rozdzielczej i widać go przez lewy dolny róg przedniej
> szyby ([NHTSA](https://www.nhtsa.gov/recalls)). W USA i Wielkiej Brytanii serwisy online potrafią zamienić numer
> rejestracyjny na VIN i narzędzie do aut Kia korzystało z jednego z nich
> ([Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).

## Twoje auto ma konto

Samochód z łącznością ma w środku modem komórkowy, ale nie przyjmuje poleceń bezpośrednio z twojego telefonu. Gdy
w aplikacji stukniesz „otwórz”, aplikacja pyta serwery producenta, a dopiero one przekazują polecenie samochodowi.
W przypadku Kii strona dla właścicieli przesyłała każde polecenie przez API zaplecza, które zajmowało się wykonywaniem
poleceń w samochodach
([SecurityWeek](https://www.securityweek.com/millions-of-kia-cars-were-vulnerable-to-remote-hacking-researchers/)).
Samochód słucha swoich serwerów.

Te serwery odpowiadają nie tylko aplikacji właścicieli. Dealerzy przypisują przez nie nowe auto do konta kupującego
([Malwarebytes](https://www.malwarebytes.com/blog/news/2024/09/millions-of-kia-vehicles-were-vulnerable-to-remote-attacks-with-just-a-license-plate-number)).
Obsługa klienta wyszukuje w nich klientów i ich samochody
([Sam Curry i Shubham Shah](https://samcurry.net/hacking-subaru)). Inżynierowie zbierają z nich dane, by ulepszać
baterie i oprogramowanie ([heise](https://heise.de/-10220700)). Do każdego z tych zadań jest osobna strona albo
narzędzie i każde może sięgnąć do tych samych samochodów.

Dlatego samochód jest bezpieczny tylko na tyle, na ile najsłabsza strona, która może rozmawiać z jego serwerami.
Aplikacja właściciela to tylko jedna z nich.

> [!ASIDE] Telematyka
> Połączona z siecią część samochodu: modem, serwery za nim i usługi, które na nich działają — od zdalnego uruchamiania
> po powiadomienia o wypadku i namierzanie skradzionego auta.

## Dziewięć przypadków obok siebie

Tabela pokazuje każdy przypadek opublikowany od listopada 2022 do sierpnia 2026 roku, w którym ktoś z zewnątrz mógł
przez system internetowy sterować samochodami albo ustalać, gdzie są. W każdym badacze wskazali system z błędem. „Personel”
oznacza drzwi zbudowane dla własnych ludzi firmy: dealerów, obsługi klienta, administratorów albo narzędzi
wewnętrznych.

> [!ASIDE] Jak dobrano przypadki
> Raport z 2023 roku, z którego pochodzą wiersze o Spireon i Reviver, wymienia też Porsche, Forda, Nissana i Kię. Nie
> wyjaśnia jednak, który system zawiódł ani jak, więc nie zostały policzone. Pominięto też wycieki samych danych, bez
> możliwości sterowania autami czy ich namierzania.

<div class="tablewrap">

| Publikacja | Czyje auta | Drzwi | Co było potrzebne na start | Co się otworzyło |
|---|---|---|---|---|
| lis 2022 | Hyundai, Genesis | Właściciele: sprawdzanie logowania w aplikacji | e-mail właściciela | zamki, silnik, klakson, światła, bagażnik |
| lis 2022 | Honda, Nissan, Infiniti, Acura | Właściciele: usługa SiriusXM, na której działają aplikacje | VIN | otwieranie, uruchamianie, lokalizacja; profil właściciela |
| sty 2023 | lokalizatory Spireon, także we flotach policji i karetek | Personel: panel administracyjny całej firmy | nic | ok. 15,5 mln urządzeń: lokalizacja, otwieranie, uruchamianie, blokada rozrusznika |
| sty 2023 | cyfrowe tablice rejestracyjne Reviver | Właściciele: konto klienta, które mogło nadać sobie uprawnienia admina | darmowe konto | śledzenie aut, zmiana tablic, oznaczanie aut jako skradzionych |
| wrz 2024 | Kia, roczniki 2014–2025 | Personel: portal dealerski | numer rejestracyjny | otwieranie, uruchamianie, lokalizacja, kamera; imię i nazwisko, telefon i adres właściciela |
| gru 2024 | elektryczne VW, Audi, Seat, Skoda | Personel: strona debugowania narzędzia wewnętrznego | nic | historia lokalizacji ok. 460 000 aut |
| sty 2025 | Subaru w USA, Kanadzie i Japonii | Personel: portal administracyjny dla pracowników | nazwisko i kod pocztowy, e-mail, telefon albo numer rejestracyjny | otwieranie, uruchamianie, lokalizacje z całego roku |
| sie 2025 | nienazwany producent, ponad 1000 dealerów w USA | Personel: portal dealerski | imię i nazwisko albo VIN | przypisanie dowolnego auta do dowolnego konta, otwieranie; bieżąca lokalizacja aut zastępczych |
| maj 2026 | Audi | Właściciele: dodanie dowolnego auta do swojego konta jako gość | VIN | stan zamków; lokalizacja właściciela po poleceniu „zatrąb i mrugnij światłami” |

</div>

## Co pokazuje tabela

### Nie trzeba było niczego tajnego

Auta Hyundai i Genesis dało się przejąć, znając e-mail właściciela
([The Record](https://therecord.media/researchers-find-bugs-allowing-access-remote-control-of-cars/)). Usługa SiriusXM
traktowała sam VIN jako dowód, że wolno ci wysyłać polecenia
([The Register](https://www.theregister.com/2022/11/30/siriusxm_connected_cars_hacking/)). Portal Audi pozwalał każdemu
kontu dodać dowolne auto jako gość, podając jego VIN ([Decoder](https://decoder.cloud/2026/05/08/oh-myaudi/)).

> [!ASIDE] Jeden dostawca, wiele marek
> W 2022 roku SiriusXM podawało, że jego usługi łączności działają w ponad 12 mln aut w Ameryce Północnej, od Acury i BMW po Subaru
> i Toyotę ([SecurityWeek](https://www.securityweek.com/several-car-brands-exposed-hacking-flaw-sirius-xm-connected-vehicle-service/)).
> Lukę potwierdzono w czterech z tych marek.

Portal Subaru wyszukiwał auta po nazwisku i kodzie pocztowym. Narzędzie wyszukiwania nienazwanego producenta szukało
wyłącznie po imieniu i nazwisku
([TechCrunch](https://techcrunch.com/2025/08/10/security-flaws-in-a-carmakers-web-portal-let-one-hacker-remotely-unlock-cars-from-anywhere/)).
Logowanie do panelu Spireon można było ominąć przez SQL injection, stary trik, który przemyca polecenia bazy danych do
formularza logowania. Narzędzie VW nie pytało o nic.

Wszystko to łatwo znaleźć: na przedniej szybie, w dowodzie rejestracyjnym, na wizytówce albo w publicznym profilu. Silne
hasło chroni konto. Nie ochroni jednak samochodu przed serwerem, który nigdy o nie nie pyta.

### Drzwi dla personelu są najszersze

Przeszło przez nie pięć z dziewięciu przypadków, w tym cztery z pięciu opublikowanych od 2024 roku. W Subaru badacze
zaczęli od aplikacji dla właścicieli i uznali, że jest dobrze zabezpieczona. Błąd tkwił w portalu administracyjnym dla
pracowników Subaru. Reset hasła nie sprawdzał tam kodu resetu, a drugi krok logowania działał tylko w przeglądarce
([Sam Curry i Shubham Shah](https://samcurry.net/hacking-subaru)). W Kii zespół też zaczął od strony i aplikacji dla
właścicieli. Do środka dostał się przez portal dealerski, gdzie do rejestracji jako dealer wystarczało jedno
spreparowane żądanie.

Narzędzia dla personelu są potężne z założenia. Dealer musi móc przypisać dowolne auto do dowolnego kupującego.
Pracownik obsługi klienta musi móc znaleźć dowolnego klienta. Pisząc o portalu Subaru, Sam Curry zauważył, że cały system
„opiera się na zaufaniu”. Subaru potwierdziło magazynowi Wired, że jego pracownicy nadal mogą przez ten system śledzić
auta klientów
([Kelley Blue Book](https://www.kbb.com/car-news/security-researchers-we-could-remotely-start-track-subarus)).

Jeden błąd w takim narzędziu oddaje więc osobie z zewnątrz dostęp wszystkich naraz. W przypadku VW Group odsłonięte były
dane około 800 000 aut elektrycznych, z dokładną lokalizacją mniej więcej 460 000
([Engadget](https://www.engadget.com/transportation/evs/huge-volkswagen-data-leak-exposed-the-locations-of-460000-ev-drivers-194000006.html)).
Portal nienazwanego producenta obsługiwał ponad 1000 salonów dealerskich
([Eaton Zveare](https://eaton-works.com/2025/10/13/def-con-33/)).

> [!ASIDE] Wycieki samych danych
> Układają się podobnie. W raporcie z 2023 roku badacze dotarli do BMW i Rolls-Royce'a przez logowanie dla pracowników.
> Do Mercedes-Benz dotarli przez narzędzia wewnętrzne, a do Ferrari przez jego zaplecze biurowe
> ([Sam Curry i zespół](https://samcurry.net/web-hackers-vs-the-auto-industry)). Tata Motors zostawiła klucze do swojej
> chmury w kodzie własnego sklepu z częściami ([Eaton Zveare](https://eaton-works.com/2025/10/28/tata-motors-hack/)).

### Właścicieli nikt nie uprzedził

W teście Subaru badacze dodali się jako użytkownicy auta swojej znajomej i je otworzyli. Nie dostała żadnego
powiadomienia, SMS-a ani e-maila. W Kii nic nie informowało właściciela, że ktoś uzyskał dostęp do auta ani że zmienił,
kto nim steruje.

## Jak szybko naprawiono

Po zgłoszeniu większość firm działała szybko, ale nie wszystkie:

- **W ciągu doby:** SiriusXM ([The Register](https://www.theregister.com/2022/11/30/siriusxm_connected_cars_hacking/)),
  Reviver, Subaru (około 16 godzin po zgłoszeniu) i Cariad, firma programistyczna VW Group. Cariad załatał dziurę
  w ciągu kilku godzin ([futurezone](https://futurezone.at/digital-life/datenleck-bei-vw-bewegungprofile-kundendaten-volkswagen-e-auto-oesterreich/402992558)).
- **Mniej więcej w tydzień:** Spireon
  ([The Record](https://therecord.media/ferrari-bmw-rolls-royce-porsche-and-more-fix-vulnerabilities-giving-car-takeover-capabilities/))
  i nienazwany producent, w lutym 2025 roku.
- **Przed publikacją:** Hyundai dowiedział się o błędzie mniej więcej dwa miesiące przed jego upublicznieniem
  ([The Daily Swig](https://portswigger.net/daily-swig/critical-vulnerability-allowed-attackers-to-remotely-unlock-control-hyundai-genesis-vehicles)).
- **64 dni:** Kia. Badacze zgłosili problem 11 czerwca 2024 roku, czterokrotnie o nim przypominali i dopiero 14 sierpnia
  usłyszeli, że został naprawiony.
- **Częściowo:** Audi. Gdy w maju 2026 roku badacz opublikował swój raport, goście nie widzieli już oczekujących żądań
  właściciela, czyli tych, które zawierały lokalizację. Dodawanie dowolnego auta po VIN i podgląd numerów karty SIM
  wciąż były w ocenie, a na kolejne wiadomości badacza nikt już nie odpowiadał.

Kia, Subaru, SiriusXM, Cariad i nienazwany producent zapewnili, że nie znaleźli śladów, by ktoś inny skorzystał z luki.
Każdy przypadek z tej listy znaleźli ludzie, którzy go zgłosili i czekali. Tabela nie pokaże przypadków znalezionych
przez tych, którzy nic nie zgłosili.

## Sprawdź swoje auto

Większość naprawiania to zadanie producentów. Każdy błąd z tabeli siedział na ich serwerach, więc i każda poprawka
nastąpiła tam, a właściciele nie musieli niczego instalować. Kilka rzeczy jest jednak w twoich rękach:

1. **Zobacz, kto może korzystać z twojego auta.** Otwórz aplikację i znajdź listę użytkowników, kierowców albo
   udostępnień. Usuń osoby, których nie znasz, i co jakiś czas sprawdzaj ponownie: test Subaru pokazał, że nowy
   użytkownik może się pojawić bez żadnej wiadomości.
2. **Sprzedajesz? Odłącz auto, a potem je zresetuj.** Usuń samochód ze swojego konta w aplikacji. Samo usunięcie
   aplikacji nie odbiera ci dostępu
   ([Which?](https://www.which.co.uk/news/2020/06/high-numbers-of-used-cars-sold-could-contain-previous-owners-personal-data/)).
   Potem przywróć ustawienia fabryczne i anuluj albo przenieś subskrypcje usług łączności, bo sam reset może ich nie
   zakończyć ([FTC](https://consumer.ftc.gov/blog/2018/08/selling-your-car-clear-your-personal-data-first)).
3. **Kupujesz używane? Upewnij się, że poprzedni właściciel został odłączony.** W 2020 roku kierowca opowiedział
   KrebsOnSecurity o leasingowanym Fordzie, którego oddał cztery lata wcześniej. Jego stary login nadal pokazywał, gdzie
   jest auto, i pozwalał je uruchamiać, zamykać i otwierać. Ford odpowiedział, że dealerzy powinni resetować używane auta, co
   odcina wcześniejsze konta
   ([KrebsOnSecurity](https://krebsonsecurity.com/2020/02/when-your-used-car-is-a-little-too-mobile/)). Poproś
   sprzedającego o potwierdzenie, a potem załóż własne konto.
4. **Nie licz na rezygnację z subskrypcji.** Atak na Kię działał niezależnie od tego, czy auto miało aktywny plan
   Kia Connect. Modem i tak jest na miejscu.
5. **Zapytaj, co przechowują.** Portal Subaru trzymał historię lokalizacji z całego roku z dokładnością do 5 metrów.
   W UE prawo dostępu z RODO pozwala poprosić producenta o kopię danych osobowych, które o tobie przechowuje
   ([EDPB](https://www.edpb.europa.eu/system/files/2025-09/right-of-access-guidelines-summary_en.pdf)).

## Jeśli budujesz API

Żaden z tych błędów nie jest typowy tylko dla aut. To te same pomyłki, które OWASP API Security Top 10 (wydanie
z 2023 roku) opisuje dla każdego API ([OWASP](https://owasp.org/www-project-api-security/)):

<div class="tablewrap">

| Ryzyko | Błąd | Gdzie się zdarzył |
|---|---|---|
| API1 | identyfikator traktowany jak dowód własności (Broken Object Level Authorization) | SiriusXM, Audi |
| API2 | sprawdzanie e-maila, które da się oszukać (Broken Authentication) | Hyundai, Genesis |
| API2 | reset hasła bez kodu resetu i krok logowania działający tylko w przeglądarce (Broken Authentication) | Subaru |
| API3 | użytkownicy, którzy mogą sami nadać sobie rolę (Broken Object Property Level Authorization) | Reviver |
| API5 | funkcje dla personelu dostępne dla każdego, kto się zarejestruje (Broken Function Level Authorization) | Kia, nienazwany producent |
| API8 | strona debugowania otwarta na internet (Security Misconfiguration) | VW Group |

</div>

Błąd z API1 ma tu własną stronę: [IDOR: gdy zmiana ID pokazuje cudze dane](/pl/cwe/639/). Warto wyciągnąć pięć lekcji:

- **Portal dla personelu to produkt w internecie.** Daj mu te same kontrole po stronie serwera co API dla klientów.
  Dawaj każdemu kontu tylko to, czego wymaga jego praca: dealer widzi swoich klientów, a nie cały kraj. Eaton Zveare
  nazwał funkcje pozwalające adminom działać w imieniu innych użytkowników „koszmarami bezpieczeństwa, które tylko
  czekają, by się wydarzyć”
  ([TechCrunch](https://techcrunch.com/2025/08/10/security-flaws-in-a-carmakers-web-portal-let-one-hacker-remotely-unlock-cars-from-anywhere/)).
- **Sprawdzaj na serwerze, za każdym razem.** Drugi krok logowania, który działa tylko w przeglądarce, można z niej po
  prostu usunąć.
- **Niech właściciel będzie alarmem.** Wysyłaj wiadomość za każdym razem, gdy dochodzi nowy użytkownik, zmienia się
  właściciel albo wykonywane jest zdalne polecenie. W przypadkach Subaru i Kii taka wiadomość byłaby dla właściciela
  jedynym ostrzeżeniem.
- **Znaj każdy swój host.** Dane VW Group znaleziono dzięki wyszukiwaniu subdomen firmy. Doprowadziło ono do swobodnie
  dostępnego zrzutu pamięci ([heise](https://heise.de/-10246010)) z kluczami do chmury zapisanymi w nim otwartym
  tekstem
  ([CSO](https://www.csoonline.com/article/3631055/volkswagen-massive-data-leak-caused-by-a-failure-to-secure-aws-credentials.html)).
- **Nie zostawiaj kluczy w niczym, co wypuszczasz na zewnątrz.** Zaplecze Ferrari miało dane logowania w kodzie
  JavaScript. Sklep Tata Motors trzymał klucze do chmury w kodzie strony, potrzebne tylko do pobrania 4-kilobajtowego
  pliku z kodami podatkowymi. Klucz, który może odczytać przeglądarka, może odczytać każdy.

> [!ASIDE] Przepisy nadrobiły zaległości
> Od lipca 2024 roku nowy samochód można sprzedać w UE tylko wtedy, gdy jego producent ma zatwierdzony system
> zarządzania cyberbezpieczeństwem ([INCIBE](https://incibe.es/en/incibe-cert/segmentados/segmentados-desarrollo)).
> Lista zagrożeń w tych przepisach zaczyna się od serwerów zaplecza, a pierwszy przykład to pracownicy nadużywający
> swojego dostępu ([Regulamin EKG ONZ nr 155](https://eur-lex.europa.eu/eli/reg/2025/5/oj/eng/pdf)).

Aby poćwiczyć na tych samych rodzajach błędów, nie dotykając niczyjego auta, możesz użyć OWASP crAPI: zmyślonego
serwisu dla właścicieli samochodów, podatnego celowo. Działa na twoim własnym komputerze
w [laboratorium do atakowania aplikacji webowych i API](/pl/lab/web-app-hacking/#dodaj-crapi-opcjonalnie).

Kluczyk do twojego auta wciąż jest w twojej kieszeni. Jego pozostałe klucze żyją na serwerach, których nigdy nie
zobaczysz, za portalami dla dealerów, obsługi klienta i inżynierów. Najbezpieczniejsze są te samochody, których
producenci pilnują drzwi dla personelu tak samo starannie jak frontowych.
