---
title: "Pół sekundy za wolno: śladami backdoora w xz na własnym Linuksie"
date: 2026-09-28
topic: lab
dek: "W marcu 2024 roku powolne logowanie przez SSH zdradziło backdoor, którego podłożenie trwało dwa lata. Jak się ukrywał, co pokazuje historia samego projektu i sześć testów dla twojego Linuksa."
# revisions:          # after publishing, add a line for each change (the page shows the latest date)
#   - date: 2026-12-02
#     note: "Fixed a typo in the table"
---

W piątek 29 marca 2024 roku Andres Freund, programista PostgreSQL w Microsofcie
([TechTarget](https://www.techtarget.com/cybersecurity/news/366577602/XZ-backdoor-discovery-reveals-Linux-supply-chain-attack)),
wysłał ostrzeżenie na oss-security, publiczną listę mailingową o problemach z bezpieczeństwem w otwartym
oprogramowaniu ([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)). Zaczęło się od drobnych
dziwactw w niestabilnej gałęzi Debiana: logowanie przez SSH zużywało sporo procesora, a Valgrind, narzędzie, które
sprawdza, jak programy korzystają z pamięci, zgłaszał błędy. Freund zmierzył próbę logowania z nazwą użytkownika,
który nie istnieje: 0,299 sekundy przed, 0,807 sekundy po.

> [!ASIDE] xz i liblzma
> XZ Utils to narzędzie do kompresji obecne niemal w każdym Linuksie. liblzma to jego biblioteka, którą wczytują inne
> programy, gdy muszą spakować albo rozpakować dane.

Dodatkowe pół sekundy pochodziło z liblzma. Jej wersje 5.6.0 i 5.6.1 zawierały backdoor wymierzony w serwer SSH,
program, przez który administratorzy logują się do maszyn z Linuksem przez sieć. A raport Freunda pokazał coś jeszcze
dziwniejszego: <mark>przełącznika, który uruchamiał backdoor, nigdy nie było w kodzie, który czytają ludzie. Istniał
tylko w pobieranym pliku.</mark>

To laboratorium odtwarza całą historię: dwa lata cierpliwości, miejsca, w których ukryto części backdoora, to, co
miał robić, i testy, które możesz uruchomić na własnej maszynie. Każde polecenie poniżej sprawdzono na Ubuntu 24.04.

## Dwa lata cierpliwości

XZ Utils utrzymywał jeden wolontariusz, Lasse Collin. Nacisk na niego odbywał się jawnie, na liście mailingowej
projektu ([oś czasu Russa Coxa](https://research.swtch.com/xz-timeline)):

<div class="tablewrap">

| Kiedy | Co się stało |
|---|---|
| paź 2021 | Jia Tan wysyła pierwszą małą poprawkę |
| kwi–cze 2022 | Dwa nowe nazwiska, Jigar Kumar i Dennis Ens, naciskają na Lassego: szybciej albo oddaj projekt |
| cze 2022 | Lasse pisze, że Jia może dostać większą rolę i praktycznie jest już współmaintainerem |
| mar 2023 | Jia po raz pierwszy publikuje wydanie (5.4.2); ostatnie wydanie Lassego ukazało się w styczniu |
| lip 2023 | Jia wyłącza ifunc, na którym później oprze się backdoor, w testach Google oss-fuzz |
| lut–mar 2024 | Backdoor trafia do plików testowych; wychodzą wydania 5.6.0 (24 lutego) i 5.6.1 (9 marca) |
| 25–28 mar 2024 | Hans Jansen, od którego w 2023 roku przyszły poprawki do ifunc, i Jia proszą Debiana i Ubuntu o 5.6.1 |
| 29 mar 2024 | Ostrzeżenie Freunda staje się publiczne |

</div>

Nacisk był bezceremonialny. „Postępu nie będzie, dopóki nie pojawi się nowy maintainer” — taki list od Jigara Kumara
przyszedł w czerwcu 2022 roku. Lasse odpisał, że ma ograniczone siły na projekt z powodu długotrwałych problemów ze
zdrowiem psychicznym i że to hobby, za które nikt mu nie płaci. Trzy tygodnie później nazwał Jia praktycznie
współmaintainerem.

> [!ASIDE] Maintainer
> Osoba, która decyduje, co trafia do projektu, i publikuje jego wydania. W wielu projektach open source to jeden
> wolontariusz.

Nie wiadomo, kto stoi za nazwą Jia Tan. Badacze Kaspersky'ego uważają ją za najpewniej fikcyjną tożsamość, a konto na
GitHubie założono 26 stycznia 2021 roku
([Securelist](https://securelist.com/xz-backdoor-story-part-2-social-engineering/112476/)).

## Co pokazuje historia

Historia projektu w gicie pokazuje tę cierpliwość w liczbach. Oto commity aż do wydania 5.6.1 — według autora i roku.
Jia Tan używa czterech nieco różnych nazw i adresów; tutaj liczą się jako jeden autor.

<div class="tablewrap">

| Rok | Jia Tan | Lasse Collin | Inni |
|---|---|---|---|
| 2022 | 48 | 255 | 2 |
| 2023 | 305 | 170 | 24 |
| Pocz. 2024 | 100 | 103 | 3 |

</div>

Pierwszy commit Jia Tan pochodzi z 28 stycznia 2022 roku, ostatni z 9 marca 2024: razem 453 z 2330 commitów w całej
historii, która zaczyna się w 2007 roku. W 2023 roku na Jia przypada 305 z 499 commitów, czyli 61%. Sądząc po ich
tytułach, największe grupy to kod biblioteki (101), tłumaczenia (81), narzędzie xz (49), testy (46) i automatyczne
budowanie (44). Dwa lata pożytecznej, codziennej pracy kupiły zaufanie.

> [!ASIDE] Jak to policzono
> `git log v5.6.1`, pogrupowane według roku, w którym napisano każdy commit. Każdy adres, którego używa Jia Tan, zawiera
> „jiat”.

Tagi mówią to samo. Od marca 2023 do marca 2024 roku każde wydanie ma tag od Jia Tan — 11 wydań, w tym dwa testowe.
Są wśród nich 5.4.5 i 5.4.6, czyli wersje, do których po odkryciu kazały wracać Debian i CISA
([Debian](https://www.debian.org/security/dsa-5649),
[Help Net Security](https://www.helpnetsecurity.com/2024/03/29/cve-2024-3094-linux-backdoor/)). Żadna z nich nie ma
backdoora: strona Lassego o incydencie wymienia tylko 5.6.0 i 5.6.1 ([Tukaani](https://tukaani.org/xz-backdoor/)).
Ubuntu 24.04 wciąż dostarcza 5.4.5.

## Gdzie się ukrył

Każde wydanie xz istniało w dwóch postaciach. Jest repozytorium git, w którym programiści mogą przeczytać każdą zmianę.
I jest archiwum wydania (tarball), które dystrybucje Linuksa faktycznie pobierają i budują. Atak rozdzielono między nie
([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)):

- **W gicie:** 23 lutego 2024 roku pojawia się kilka „plików testowych” od Jia Tan — małych skompresowanych plików,
  które sprawdzają, jak xz radzi sobie z poprawnymi i uszkodzonymi danymi. Dwa z nich, bad-3-corrupt_lzma2.xz
  (484 bajty) i good-large_compressed.lzma (35 430 bajtów), ukrywały kod backdoora. Freund zauważył, że żaden
  test w 5.6.0 nawet z nich nie korzystał.
- **Tylko w archiwach:** skrypt budowania m4/build-to-host.m4 miał dodatkową linię. Tej linii nie ma w oryginalnym
  pliku, a samego pliku w ogóle nie ma w repozytorium git xz.
- **Podczas budowania:** ta linia uruchamiała łańcuch, który wyciągał ukryty kod z plików testowych i wbudowywał go
  w liblzma. Tylko na 64-bitowym Linuksie x86, tylko z kompilatorem gcc i linkerem GNU i tylko podczas budowania
  pakietu dla Debiana albo RPM.

> [!ASIDE] Archiwum wydania (tarball)
> Spakowane wydanie, często z dodatkowymi plikami, które generują narzędzia do budowania i których git nie
> przechowuje. To z niego dystrybucje budują swoje pakiety.

Opis CVE od Red Hata mówi to wprost: w wersji z gita brakuje makra M4, które uruchamia budowanie backdoora
([Red Hat](https://access.redhat.com/security/cve/CVE-2024-3094)). Ktoś, kto przeglądał gita, widział pliki testowe
i nic, co by z nich korzystało.

Wokół tego układają się dwa małe commity. 15 lutego Jia Tan dopisuje build-to-host.m4 do listy plików, które git
ignoruje. Na pierwszy rzut oka to rutyna: pozostałe pliki z tej listy też podkładają narzędzia do budowania. Ale dzięki
temu zmieniona kopia nigdy nie pokazałaby się jako zmiana. A 26 lutego od Jia Tan przychodzi „poprawka” do testu, który
sprawdza, czy xz może korzystać z Landlocka — funkcji Linuksa, dzięki której program może sam odciąć sobie dostęp do
niepotrzebnych plików. W wersji tego testu dla CMake program testowy miał teraz linię z jedną kropką. Nigdy się nie
skompiluje, więc test zawsze po cichu kończy się porażką i xz powstaje bez piaskownicy. Lasse zatwierdził tę zmianę
dwa dni później. 30 marca zatytułował swoją poprawkę „CMake: Fix sabotaged Landlock sandbox check”, czyli naprawa
sabotowanego testu piaskownicy Landlock.

## Co miał robić

OpenSSH, typowy serwer SSH w Linuksie, nie korzysta z liblzma. Ale Debian, Fedora i inne dystrybucje zmieniają go tak,
żeby informował systemd, program uruchamiający usługi, że jest gotowy. Robią to przez bibliotekę libsystemd, a
libsystemd wczytuje liblzma ([Openwall](https://www.openwall.com/lists/oss-security/2024/03/29/4)). To była droga do
środka.

W serwerze SSH backdoor wślizgiwał się dzięki IFUNC już na starcie i przejmował RSA_public_decrypt, funkcję, którą
serwer sprawdza podpisy. Podmieniona funkcja czekała na wiadomość podpisaną własnym kluczem Ed448 atakującego i
wykonywała ukryte w niej polecenie. Filippo Valsorda podsumował pierwszą analizę tak: „RCE, not auth bypass, and
gated/unreplayable” — zdalne wykonanie kodu, a nie obejście uwierzytelniania, i tylko dla właściciela klucza
([Openwall](https://www.openwall.com/lists/oss-security/2024/03/30/36)). Mówiąc prościej: kto miał ten klucz
prywatny, mógł przez SSH wykonywać polecenia na każdym zainfekowanym serwerze, a nikt inny nie mógł, nawet z kopią
udanej próby. CVE dostało najwyższą możliwą ocenę, 10,0 ([NVD](https://nvd.nist.gov/vuln/detail/CVE-2024-3094)).

> [!ASIDE] IFUNC
> Funkcja glibc, głównej biblioteki C w Linuksie: przy starcie programu wybiera, której wersji funkcji użyć, na
> przykład szybszej dla twojego procesora. Backdoor przejmował właśnie ten wczesny moment.

Na szczęście złapano go wcześnie. Wersje 5.6.0 i 5.6.1 zdążyły trafić tylko do wersji rozwojowych i dystrybucji
z ciągłymi aktualizacjami, które dostają wszystko najwcześniej:

<div class="tablewrap">

| System | Co się stało |
|---|---|
| Debian | tylko testing, unstable i experimental, nigdy stable |
| Fedora | Rawhide i beta Fedory 40; RHEL nigdy |
| openSUSE | Tumbleweed i MicroOS, 7–28 marca 2024; Leap i SUSE Linux Enterprise nigdy |
| Kali | 26–29 marca 2024 |
| Arch | miał 5.6.x, ale jego serwer SSH nie wczytuje liblzma |

</div>

Źródła: [Debian](https://www.debian.org/security/dsa-5649),
[Red Hat](https://www.redhat.com/en/blog/urgent-security-alert-fedora-40-and-rawhide-users),
[openSUSE](https://news.opensuse.org/2024/03/29/xz-backdoor/),
[Kali](https://www.kali.org/blog/about-the-xz-backdoor/) i
[Arch](https://archlinux.org/news/the-xz-package-has-been-backdoored/). Było o włos. Fedora 40 była też punktem wyjścia
dla CentOS Stream 10, podstawy kolejnego Red Hat Enterprise Linux, a Fedora Magazine zauważył, że gdyby backdoor
odkryto dwa, trzy miesiące później, trafiłby także do tych wersji
([Fedora Magazine](https://fedoramagazine.org/cve-2024-3094-security-alert-f40-rawhide/)).

> [!ASIDE] Ed448
> Nowoczesna metoda podpisu cyfrowego. Backdoor miał tylko publiczną połowę klucza atakującego; bez prywatnej połowy
> nikt inny nie mógł otworzyć tych drzwi.

## Laboratorium: sprawdź swojego Linuksa

Potrzebujesz komputera albo maszyny wirtualnej z Linuksem, z git, curl i gpg, oraz około 20 minut. Uruchamiaj to tylko
na maszynach, które należą do ciebie albo którymi się opiekujesz. Każdy krok tylko odczytuje dane: żaden nie buduje
ani nie uruchamia wersji z backdoorem.

**1. Jaką masz wersję xz?**

```
xz --version
```

Na Ubuntu 24.04 wypisuje to `xz (XZ Utils) 5.4.5` i `liblzma 5.4.5`. Jeśli widzisz 5.6.0 albo 5.6.1, zaktualizuj
system od razu. Tej linii ufaj bardziej niż nazwie pakietu: poprawka Debiana nazywała się 5.6.1+really5.4.5-1, a
w środku był kod 5.4.5 ([Debian](https://www.debian.org/security/dsa-5649)).

**2. Czy twój serwer SSH wczytuje liblzma?**

```
ldd /usr/sbin/sshd | grep -E 'libsystemd|liblzma'
```

Ten sam test z `ldd` podał w swoim ostrzeżeniu Arch. Na Ubuntu 24.04 nie wypisuje niczego. To celowe: we wpisie
w dzienniku zmian z 5 kwietnia 2024 roku Ubuntu przebudowało swój serwer SSH bez libsystemd, a sam wpis mówi, że
backdoor w xz był lekcją: sshd powinien mieć jak najmniej zależności. Sprawdź to samodzielnie:

```
zcat /usr/share/doc/openssh-server/changelog.Debian.gz \
  | grep -A3 'Remove dependency on libsystemd'
```

Jeśli w twoim systemie widać obie biblioteki, nie oznacza to infekcji. Oznacza tylko, że droga, której potrzebował
backdoor, istnieje, więc dbaj o aktualne xz. Sama libsystemd na Ubuntu 24.04 wciąż zależy od liblzma; z libsystemd
zrezygnował tylko sshd.

**3. Zmierz nieudane logowanie, tak jak Freund.** Na maszynie, na której działa serwer SSH, na przykład na
laboratoryjnej maszynie wirtualnej:

```
time ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new nonexistent@localhost
```

`BatchMode` sprawia, że ssh nie pyta o hasło, a `accept-new` akceptuje klucz serwera przy pierwszym połączeniu. Na testowej
maszynie z Ubuntu 24.04 odpowiedź to `Permission denied (publickey,password).`, a czas `real` wynosi od 0,15 do 0,17
sekundy w kilku próbach. Twój wynik
zależy od maszyny. Liczy się nagła zmiana względem twojej normy — właśnie to zauważył Freund.

**4. Porównaj archiwum wydania z gitem.** Weź aktualne wydanie 5.8.4 z 9 września 2026 roku:

```
git clone https://github.com/tukaani-project/xz
url=https://github.com/tukaani-project/xz/releases/download/v5.8.4
curl -LO $url/xz-5.8.4.tar.gz
curl -LO $url/xz-5.8.4.tar.gz.sig

tar -tzf xz-5.8.4.tar.gz | grep -v '/$' | sed 's|^xz-5.8.4/||' | sort > tarball.txt
git -C xz ls-tree -r --name-only v5.8.4 | sort > git.txt
wc -l tarball.txt git.txt                  # 655 i 527 plików
comm -23 tarball.txt git.txt | wc -l       # 147 tylko w archiwum
comm -23 tarball.txt git.txt | grep build-to-host
```

Te 147 plików jest w większości wygenerowanych: skrypt configure, tłumaczenia stron podręcznika i samego programu
(100), skrypty budowania (25). I wśród nich m4/build-to-host.m4. W 5.8.4 to prawdziwy plik napisany dla GNU; jak podaje
jego nagłówek, autorem jest Bruno Haible. Ale to dokładnie taki plik, którego nie zobaczy nikt, kto czyta gita.
19 plików, które są tylko w gicie, to głównie ustawienia automatycznego budowania.

**5. Przyjrzyj się podpisom.**

```
gpg --verify xz-5.8.4.tar.gz.sig xz-5.8.4.tar.gz
git -C xz verify-tag v5.8.4      # RSA key 3690C240CE51B4670D30AD1C38EE757D69184620
git -C xz verify-tag v5.6.1      # RSA key 22D465F2B4C173803B20C6DE59FCF207FEA7F445
git -C xz verify-tag v5.4.5      # RSA key 22D465F2B4C173803B20C6DE59FCF207FEA7F445
```

„Can't check signature: No public key” jest tu spodziewane: gpg i tak podaje klucz, którym złożono podpis. Żeby
dokończyć sprawdzanie, zaimportuj klucz maintainera ze źródła, któremu ufasz. Archiwum i tag 5.8.4 podpisano tym samym
kluczem, a podpis tagu wskazuje adres Lassego Collina w domenie tukaani.org. Teraz spójrz na 5.6.1 i 5.4.5: oba podpisano jednym kluczem,
tym, którym podpisywano wydania Jia Tan. Wydania z backdoorem były porządnie podpisane; na stronie Lassego czytamy, że
te archiwa są „created and signed by Jia Tan”, czyli przygotowane i podpisane przez Jia Tan
([Tukaani](https://tukaani.org/xz-backdoor/)). Podpis dowodzi, kto opublikował wydanie, a nie tego, że wydanie jest
bezpieczne.

**6. Znajdź ślady.** W tej samej kopii repozytorium z kroku 4:

```
cd xz
git log --format='%h %ad %an  %s' --date=short -- \
  tests/files/bad-3-corrupt_lzma2.xz tests/files/good-large_compressed.lzma
git show 4323bc3e
git show a100f911 -- CMakeLists.txt | grep -n '^+\.$'
```

Pierwsze polecenie pokazuje całe życie dwóch plików testowych: dodane jako commit Jia Tan 23 lutego 2024 roku („Tests:
Add a few test files.”), „zaktualizowane” 9 marca, w dniu wydania 5.6.1, i usunięte przez Lassego Collina 8 kwietnia
2024 roku w commicie, który wymienia CVE. Drugie pokazuje zmianę listy ignorowanych plików z 15 lutego. Trzecie znajduje
samotną kropkę w 28. linii swojego wyniku.

## Co zmieniło się potem

- **xz:** 29 maja 2024 roku Lasse wydał 5.6.2 bez backdoora, a Sam James dołączył jako maintainer wspierający
  ([Phoronix](https://www.phoronix.com/news/XZ-5.6.2-Released)). To wydanie usunęło też IFUNC, choć jego notatki mówią,
  że chodziło o mniejszą złożoność, a nie o bezpieczeństwo. Od tamtej pory każde wydanie, aż po 5.8.4, ma tag od
  Lassego.
- **systemd:** zmianę, która usuwała liblzma z libsystemd, przyjęto już 5 marca 2024 roku, cztery dni przed 5.6.1;
  zdaniem Russa Coxa udaremniłaby ona atak. Od systemd 256 (czerwiec 2024 roku) libsystemd wczytuje takie biblioteki
  dopiero wtedy, gdy są potrzebne ([Phoronix](https://www.phoronix.com/news/systemd-256-rc1)).
- **OpenSSH:** wersja 9.8, wydana 1 lipca 2024 roku, sama powiadamia systemd o gotowości, bez libsystemd. Jej gałąź
  wydania w gicie zawiera teraz także wygenerowane pliki, takie jak configure, żeby dokładnie zgadzała się
  z podpisanym archiwum ([ogłoszenie OpenSSH](https://seclists.org/oss-sec/2024/q3/0)).
- **Arch** przestawił swój pakiet xz na budowanie z gita zamiast z archiwum dzień przed ujawnieniem
  ([oś czasu Russa Coxa](https://research.swtch.com/xz-timeline)).

Backdoora w xz nie wykrył audyt, skaner ani sprawdzanie podpisu. Znaleziono go, bo logowanie trwało pół sekundy dłużej,
niż powinno, a ktoś chciał wiedzieć dlaczego. Z tego laboratorium warto wynieść dwa nawyki: wiedzieć, co wczytuje twój
serwer SSH, i pamiętać, że buduje się często z archiwum wydania, a nie z kodu, który czytasz na GitHubie.
