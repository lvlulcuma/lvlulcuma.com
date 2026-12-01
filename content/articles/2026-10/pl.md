---
title: "Dziesięć lat Mirai: botnet z Minecrafta, który wciąż bije rekordy"
date: 2026-10-26
topic: research
dek: "21 października 2016 r. zhakowane kamery i rejestratory wideo na kilka godzin utrudniły dostęp do Twittera, Netflixa i Reddita. Rozbieram kod, który za nimi stał, porównuję rok 2016 z 2026 i spisuję, co warto sprawdzić w domu."
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

W piątek, 21 października 2016 r., Twitter, Amazon, Reddit, Spotify, Netflix i inne duże serwisy przez kilka godzin były
trudno dostępne ([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/)).
Żadnego z nich nie zaatakowano bezpośrednio. Celem był Dyn — firma, która obsługiwała ich zapytania DNS. Jej serwery
zalało do 100 000 zhakowanych urządzeń, głównie kamer monitoringu i rejestratorów wideo, na których działało złośliwe
oprogramowanie o nazwie Mirai
([The Register](https://www.theregister.co.uk/2016/10/27/how_many_internet_of_st_devices_knocked_out_dyn_fewer_than_you_expect/)).

> [!ASIDE] DNS
> Książka adresowa internetu: zamienia nazwę taką jak twitter.com na adres serwera. Gdy nie działa, strona wciąż istnieje,
> ale przeglądarki nie potrafią jej znaleźć.

Najdziwniejsze wyszło na jaw później. Badacze, którzy przeanalizowali polecenia ataku, zauważyli, że ten sam atakujący
jednocześnie uderzał w serwery PlayStation. Ich wniosek: prawdziwym celem były najpewniej gry, a klienci Dyn ucierpieli
przy okazji ([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)).

Dziesięć lat później interesują mnie dwie rzeczy: jak dokładnie Mirai dostawał się do urządzeń i co od tego czasu się
zmieniło. Krótka odpowiedź: <mark>stare drzwi wciąż są otwarte, a największe ataki są ponad 30 razy silniejsze.</mark>

## Botnet zbudowany dla Minecrafta

Mirai napisało latem i jesienią 2016 r. trzech młodych Amerykanów, którzy rok później, przyznając się do winy, mieli 20
i 21 lat ([Departament Sprawiedliwości USA](https://www.justice.gov/opa/pr/justice-department-announces-charges-and-guilty-pleas-three-computer-crime-cases-involving)).
Dwaj z nich prowadzili firmę sprzedającą ochronę przed atakami DDoS — zalewami śmieciowego ruchu, które wyłączają stronę
([KrebsOnSecurity](https://krebsonsecurity.com/2017/12/mirai-iot-botnet-co-authors-plead-guilty/)). Według FBI plan
polegał na tym, by wyłączać serwery Minecrafta konkurencji i przejmować ich klientów. Dlatego botnet wziął na cel OVH —
francuskiego dostawcę hostingu, którego ochrona przed DDoS osłaniała wiele serwerów Minecrafta
([Wired](https://www.wired.com/story/mirai-botnet-minecraft-scam-brought-down-the-internet/)).

> [!ASIDE] Botnet
> Wiele zhakowanych urządzeń, które wykonują polecenia jednego serwera sterującego. Każde wysyła trochę ruchu, a razem
> zasypują cel. Więcej w temacie [Najczęstsze ataki](/pl/roadmap/topics/common-attacks/#odmowa-usługi).

Wieczorem 20 września 2016 r. Mirai uderzył w stronę Briana Krebsa, dziennikarza zajmującego się cyberbezpieczeństwem,
z siłą około 620 gigabitów na sekundę — prawie dwa razy większą niż największy atak, jaki wcześniej odnotowała firma
Akamai, która chroniła stronę za darmo
([KrebsOnSecurity](https://krebsonsecurity.com/2016/09/krebsonsecurity-hit-with-record-ddos/)). Akamai wycofała darmową
ochronę ([KrebsOnSecurity](https://krebsonsecurity.com/2016/11/akamai-on-the-record-krebsonsecurity-attack/)), a strona
nie działała przez prawie cztery dni.

30 września użytkownik o nicku „Anna-senpai” opublikował kod źródłowy Mirai na forum hakerskim Hackforums
([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/)). Według śledczych
miało to odwrócić od autorów podejrzenia. Przy okazji oddali broń wszystkim chętnym: FBI powiedziało Wired, że cała trójka
nie stała za atakiem na Dyn trzy tygodnie później, a ich zarzuty o nim nie wspominają. We wrześniu 2018 r. dostali pięć
lat dozoru kuratorskiego, 2500 godzin prac społecznych i 127 000 dolarów odszkodowania, ale nie więzienie, bo pomogli FBI
w innych sprawach
([Prokuratura USA dla Alaski](https://www.justice.gov/usao-ak/pr/hackers-cooperation-fbi-leads-substantial-assistance-other-complex-cybercrime)).

## Co widać w kodzie

Kod opublikowany w 2016 r. wciąż krąży w kopiach na GitHubie. Oto co widać w jego skanerze, czyli części szukającej
nowych ofiar, na poziomie idei:

- **Pukał do przypadkowych drzwi.** Każde zainfekowane urządzenie losowało adresy w internecie i próbowało Telnetu —
  starej usługi logowania, która wysyła wszystko, łącznie z hasłami, otwartym tekstem: w 9 przypadkach na 10 na port 23,
  w jednym na port 2323.
- **Omijał kilku sąsiadów.** Wpisana na sztywno lista trzymała go z dala od sieci prywatnych i od bloków adresów
  Departamentu Obrony USA, poczty USA (US Postal Service), General Electric i Hewlett-Packard.
- **Próbował 62 loginów, niektórych znacznie częściej niż innych.** Każdy wpis ma wagę. Pierwsza piątka — root/xc3511,
  root/vizxv, root/admin, admin/admin i root/888888 — to 26% wszystkich prób. Na każde urządzenie przypadało do 10 prób.
- **Zamykał za sobą drzwi.** Po wejściu wyłączał na urządzeniu Telnet (a w wersjach budowanych przez jego skrypt także
  SSH) i sam zajmował port, żeby konkurencyjne botnety nie mogły wejść tą samą drogą.
- **Żył tylko w pamięci.** Restart go usuwał. Ale skanowanie trwało tak nieprzerwanie, że urządzenie z tym samym hasłem
  mogło zostać ponownie zainfekowane w ciągu kilku minut
  ([KrebsOnSecurity](https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/)).

> [!ASIDE] Komentarze kłamią
> Loginy w kodzie są zakodowane, a obok każdego stoi komentarz otwartym tekstem. Dwa komentarze są błędne: „admin 1234”
> to naprawdę admin/4321, a „Administrator admin” to Administrator/meinsm. Czytaj kod, nie komentarze.

Ta lista to katalog leniwych ustawień fabrycznych. Jedenaście z 62 wpisów powtarza login jako hasło (admin/admin,
support/support), dwa nie mają hasła wcale, a dwadzieścia składa się z samych cyfr. Badacze Mirai dopasowali wiele haseł
do urządzeń, które miały je fabrycznie
([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)):

<div class="tablewrap">

| Login w kodzie | Urządzenie, do którego należy hasło |
|---|---|
| root / xc3511 | chińskie rejestratory wideo H.264 |
| root / vizxv | kamery IP Dahua |
| root / 888888 | rejestratory wideo Dahua |
| ubnt / ubnt | routery Ubiquiti AirOS |
| root / Zte521 | routery ZTE |
| root / realtek | routery Realtek |
| root / dreambox | odbiorniki TV Dreambox |
| admin / 54321 | telefony internetowe Packet8 |

</div>

Działało to przerażająco dobrze. W ciągu pierwszych 20 godzin Mirai zainfekował 64 500 urządzeń, a pod koniec listopada
2016 r. osiągnął szczyt — około 600 000. Według stanu na 21 września na Brazylię, Kolumbię i Wietnam przypadało 41,5%
wszystkich infekcji. Od września 2016 r. do lutego 2017 r. botnety Mirai dostały 15 194 polecenia ataku; najczęściej
atakowaną ofiarą był Lonestar Cell, operator komórkowy w Liberii — 616 ataków
([USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)).

> [!ASIDE] Cześć po rosyjsku
> Panel sterowania Mirai prosi operatora o „пользователь” i „пароль” (użytkownik i hasło) po rosyjsku. Jego autorami
> było trzech Amerykanów.

## Dziesięć lat później w liczbach

Mirai nigdy nie zniknął. Największy z jego następców, Aisuru, pojawił się w 2024 r.
([Censys](https://censys.com/blog/mirai-and-its-heirs-a-decade-of-structural-neglect-in-iot-security/)) i powstał na
szkielecie kodu z 2016 r. Tak jak Mirai, atakuje głównie serwery Minecrafta
([KrebsOnSecurity](https://krebsonsecurity.com/2025/10/ddos-botnet-aisuru-blankets-us-isps-in-record-ddos/)).

<div class="tablewrap">

| | 2016: Mirai | 2025–2026: następcy |
|---|---|---|
| Największy atak | blisko 1 Tb/s, na OVH | 31,4 Tb/s, koniec 2025 r. |
| Strona Krebsa | około 620 Gb/s | 6,35 Tb/s, maj 2025 r. |
| Zainfekowane | około 600 000 w szczycie | ponad 3 mln w czterech botnetach |
| Droga do środka | 62 fabryczne loginy przez Telnet | stary firmware, ustawienia fabryczne, przejęty serwer aktualizacji, przystawki TV zainfekowane przed sprzedażą |
| Zasięg | urządzenia wystawione do internetu | także urządzenia za domowym routerem |
| Ulubiony cel | serwery Minecrafta | wciąż serwery Minecrafta |

</div>

Liczba dla OVH pochodzi z [SANS Internet Storm Center](https://isc.sans.edu/diary/21511). Atak o sile 31,4 Tb/s trwał
35 sekund ([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2025-q4/)) i jest łączony z Aisuru oraz jego
krewnym, botnetem Kimwolf
([BleepingComputer](https://www.bleepingcomputer.com/news/security/aisuru-botnet-sets-new-record-with-314-tbps-ddos-attack/)).
Pozostałe źródła są niżej.

> [!ASIDE] Gb/s i Tb/s
> Gigabity i terabity na sekundę; 1 Tb/s to 1000 Gb/s. Atak o sile 100 Gb/s wystarczy, by wyłączyć większość
> niechronionych centrów danych ([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2026-h1/)).

**Giganci spowszednieli.** W 2016 r. atak o sile blisko 1 Tb/s należał do największych w historii. Od kwietnia do
czerwca 2026 r. sam Cloudflare zablokował 805 jeszcze większych
([Cloudflare](https://blog.cloudflare.com/ddos-threat-report-2026-h1/)).

**Dróg do środka przybyło.** Aisuru rozrastał się przez routery, kamery i rejestratory wideo ze starym firmware'em albo
ustawieniami fabrycznymi, a w kwietniu 2025 r. także przez przejęty serwer aktualizacji firmware'u producenta routerów
Totolink. W maju 2025 r. wrócił do strony Krebsa z siłą 6,35 Tb/s — dziesięć razy większą niż w 2016 r.
([KrebsOnSecurity](https://krebsonsecurity.com/2025/10/ddos-botnet-aisuru-blankets-us-isps-in-record-ddos/)). Kimwolf,
jego krewny na Androida, zainfekował ponad 2 mln urządzeń, głównie tanich, nieoficjalnych przystawek TV z Androidem,
z których wiele sprzedawano z już zainstalowanym oprogramowaniem proxy
([KrebsOnSecurity](https://krebsonsecurity.com/2026/01/who-benefited-from-the-aisuru-and-kimwolf-botnets/)).

**Domowy router przestał być murem.** Mirai docierał tylko do urządzeń wystawionych do internetu. Operatorzy botnetu
Kimwolf przesyłali polecenia przez sieci residential proxy prosto do domowych sieci ludzi i stamtąd infekowali
urządzenia za routerem
([KrebsOnSecurity](https://krebsonsecurity.com/2026/01/the-kimwolf-botnet-is-stalking-your-local-network/)).

> [!ASIDE] Residential proxy
> Usługa, która wynajmuje cudze domowe łącza internetowe, żeby ruch jej klientów wyglądał jak ruch zwykłego
> gospodarstwa domowego.

**Likwidacje pomagają, ale nie kończą sprawy.** 19 marca 2026 r. USA, Kanada i Niemcy przejęły serwery sterujące
botnetów Aisuru, KimWolf, JackSkid i Mossad. Te cztery botnety opanowały łącznie ponad 3 mln urządzeń, głównie
rejestratorów wideo, kamer internetowych i routerów Wi-Fi, a sam Aisuru wydał ponad 200 000 poleceń ataku
([Departament Sprawiedliwości USA](https://www.justice.gov/usao-ak/pr/authorities-disrupt-worlds-largest-iot-ddos-botnets-responsible-record-breaking-attacks)).
20 maja w Ottawie aresztowano 23-latka, któremu zarzucono kierowanie botnetem KimWolf
([Departament Sprawiedliwości USA](https://www.justice.gov/usao-ak/pr/canadian-man-arrested-international-authorities-charged-administrating-kimwolf-ddos)).
Mimo to w ciągu czterech miesięcy od likwidacji zgłaszana infrastruktura Aisuru urosła ponad dwukrotnie — według danych
społeczności zebranych przez [Censys](https://censys.com/blog/mirai-and-its-heirs-a-decade-of-structural-neglect-in-iot-security/).

**A hasła się nie zmieniły.** Od 21 do 27 września 2026 r. pułapki (honeypoty) APNIC, czyli urządzenia-wabiki
zapisujące każdą próbę logowania, uszeregowały hasła do Telnetu według liczby adresów, z których je próbowano. Pierwsza
ósemka: admin, puste hasło, 1234, Pon521, 12345, 123456, password i Samsung
([APNIC](https://blog.apnic.net/2026/10/26/one-week-on-the-apnic-honeynet-99000-ip-addresses-and-173-million-events/)).
Porównuję je z listą Mirai z 2016 r.: sześć z ośmiu na niej jest, podobnie jak siedem z ośmiu najczęstszych loginów.

## Przepisy wreszcie się zmieniły

Największa zmiana od 2016 r. nie dotyczy złośliwego oprogramowania, tylko prawa.

- **Kalifornia, od 1 stycznia 2020 r.:** podłączone urządzenie musi mieć hasło unikalne dla danego egzemplarza albo
  wymusić ustawienie nowego przed pierwszym użyciem ([SB 327](https://legiscan.com/CA/text/SB327/2017)).
- **Wielka Brytania, od 29 kwietnia 2024 r.:** uniwersalne hasła domyślne i hasła łatwe do odgadnięcia są zakazane
  w konsumenckich urządzeniach podłączanych do sieci. Producenci muszą też podać, jak zgłaszać błędy bezpieczeństwa
  i jak długo produkt będzie dostawał aktualizacje bezpieczeństwa
  ([GOV.UK](https://www.gov.uk/guidance/regulations-consumer-connectable-product-security)).
- **Unia Europejska:** wymagania cyberbezpieczeństwa dla urządzeń radiowych (Wi-Fi, Bluetooth i podobnych) obowiązują
  od sierpnia 2025 r.
  ([Komisja Europejska](https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/radio-equipment-directive-red_en)).
  Na mocy Cyber Resilience Act producenci od 11 września 2026 r. muszą zgłaszać aktywnie wykorzystywane podatności,
  a pełne przepisy zaczną obowiązywać 11 grudnia 2027 r. i zastąpią wymagania dla urządzeń radiowych
  ([Komisja Europejska](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)).

Te przepisy kształtują to, co będzie sprzedawane od teraz. Nie zmienią kamery, która wisi na ścianie od 2016 r., a
przystawki TV wykorzystane przez Kimwolf od początku były nieoficjalnym towarem. Jak napisał Censys w sierpniu, urządzeń
do zaatakowania stale przybywa, a same ataki nie musiały nawet stać się mądrzejsze.

## Sprawdź swój dom w 15 minut

1. **Zobacz, co jest podłączone.** Strona administracyjna routera pokazuje wszystkie urządzenia w twojej sieci. Ustal,
   czym jest każde, którego nie rozpoznajesz.
2. **Zmień wszystkie fabryczne hasła:** do strony administracyjnej routera, kamer, rejestratorów wideo, drukarek.
   Urządzenie, w którym nie da się zmienić hasła, nie powinno być dostępne z internetu.
3. **Wyłącz to, czego nie używasz:** Telnet, zdalną administrację z internetu i UPnP — funkcję, przez którą urządzenia
   same otwierają porty na routerze.
4. **Zaktualizuj firmware i sprawdź okres wsparcia.** Gdy aktualizacje się skończą, zaplanuj wymianę.
5. **Omijaj przystawki TV nieznanych marek, które obiecują darmowe kanały.** FBI wymienia jako sygnały ostrzegawcze
   przystawki sprzedawane jako „odblokowane”, urządzenia, które proszą o wyłączenie Google Play Protect, i aplikacje
   z nieoficjalnych sklepów, a podejrzane urządzenie radzi odłączyć od sieci ([FBI](https://www.ic3.gov/PSA/2025/PSA250605)).
6. **Nie licz na restart.** Usuwa on złośliwe oprogramowanie w stylu Mirai z pamięci, ale przed powrotem chronią tylko
   zamknięte drzwi.

Czy Telnet jest otwarty na twoim routerze? Sprawdź to z komputera w swojej sieci i tylko na własnych urządzeniach.
Zamiast 192.168.1.1 wpisz adres swojego routera:

```
# Linux lub macOS
nc -vz 192.168.1.1 23

# Windows (PowerShell)
Test-NetConnection 192.168.1.1 -Port 23
```

Wiersz kończący się na „succeeded!” (w Ubuntu 24.04) albo `TcpTestSucceeded : True`
([Microsoft](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection)) oznacza, że na porcie
Telnetu coś odpowiada: znajdź to ustawienie i je wyłącz. Cokolwiek innego, na przykład „Connection refused” albo `False`,
oznacza, że nic nie odpowiedziało. Od czasu botnetu Kimwolf liczą się też drzwi, które otwierają się tylko wewnątrz
twojego domu.

Mirai nie potrzebował żadnego nieznanego błędu. Wystarczyły mu 62 loginy, które każdy mógł znaleźć w internecie,
i usługa, której nikt nie wyłączył. Dziesięć lat później coraz więcej przepisów zakazuje pierwszego. Drugie wciąż zależy
od właściciela urządzenia.
