---
# A weekly digest → lvlulcuma.com/pl/news/2026-w52/ (the folder name is the year and ISO week number)
title: "Backdoor ukryty przez rok i hakerzy, którzy pracowali w święta"
dek: "Napastnicy zabrali klucze, które klienci trzymali w chmurowym helpdesku Ivanti, i czytali nimi pocztę. Google znalazło backdoor, który przez rok siedział w narzędziu dla Linuksa. Blackboard wyłączył swoją platformę do nauki na całym świecie po włamaniu. Do tego świąteczna kradzież w Coinbase, ataki tworzone z pomocą AI na serwery druku PaperCut i cyberatak na krakowski magistrat."
date: 2026-12-28   # when this digest was published
action: "Jeśli twoja firma korzystała z chmurowego helpdesku Ivanti (ITSM), uznaj wszystkie hasła i klucze w nim zapisane za skradzione. Wymień je, zaczynając od poczty i systemów logowania."
stories:
  - title: "Napastnicy zabierają klucze z chmurowego helpdesku Ivanti, a potem czytają pocztę klientów"
    type: accounts
    text:
      - "Ivanti robi oprogramowanie dla działów IT. Jej chmurowa usługa ITSM obsługuje firmowe helpdeski: zgłoszenia, prośby i spisy urządzeń. Żeby to działało, klienci łączą ją z innymi swoimi systemami i zapisują w niej potrzebne hasła i klucze. 17 grudnia Ivanti zauważyła podejrzaną aktywność. Okazało się, że ktoś dotarł do bazy danych, w której trzymane są te dane logowania. Do 21 grudnia firma wyłączyła całą chmurę ITSM i nie podała, kiedy ją przywróci."
      - "22 grudnia Microsoft opisał, co było dalej. Napastników nazywa Storm-3429. Od 18 grudnia logowali się na chmurowe konta klientów w Microsofcie skradzionymi kluczami aplikacji. Przeglądali listy użytkowników, grup i ról administratorów. Dodawali też własne klucze do innych aplikacji, żeby mieć drogę powrotu. Potem szukali w skrzynkach pocztowych haseł. Microsoft uważa, że pracę wykonywał framework do włamań oparty na AI. Według Ivanti o próbach poinformowały setki klientów."
    notes:
      - label: "Czego szukali"
        text: "Microsoft opublikował zapytanie, którym napastnicy przeszukiwali pocztę: „password”, „secret”, „vpn”, „sql”, „connection string”, „api key” i „passwd”."
      - label: "Sekret aplikacji (client secret)"
        text: "Hasło nie dla człowieka, tylko dla programu. Aplikacja loguje się nim sama, więc nikt nie widzi okna logowania ani nie wpisuje kodu z drugiego kroku."
    why: "Helpdesk jest połączony prawie ze wszystkim, więc z czasem trzyma klucze prawie do wszystkiego. A klucze aplikacji omijają drugi krok logowania, który chroni konta ludzi."
    do: "Klienci Ivanti: wymieńcie wszystkie dane logowania zapisane w jej chmurze, zaczynając od poczty i systemów zarządzania dostępem. Ivanti nie zrobi tego za was. Potem przejrzyjcie logi logowań tych aplikacji od 17 grudnia i poszukajcie kluczy, których nikt z zespołu nie dodał."
    incident: ivanti-itsm-cloud-breach
    sources:
      - name: "Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
      - name: "CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools"
        url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
      - name: "CSO Online: Ivanti takes ITSM cloud service offline, urges customers to rotate credentials"
        url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customers-to-rotate-credentials.html"
  - title: "Backdoor przez rok siedział w narzędziu dla Linuksa, zanim znalazło go Google"
    type: supply-chain
    text:
      - "Anacron to małe narzędzie dla Linuksa, które uruchamia regularne zadania, na przykład codzienne sprzątanie, także na komputerach, które nie działają cały czas. 24 grudnia zespół bezpieczeństwa Google ujawnił backdoor w wersji anacrona dla Debiana. Kod pojawił się w grudniu 2025 roku jako nowa funkcja, która sprawdza zadania przed uruchomieniem. Jeden z kontrybutorów poprosił o nią w zgłoszeniu błędu, a potem sam napisał do niej kod."
      - "Backdoor uruchamia jeden konkretny plik jako root, czyli konto z pełną kontrolą. Plik musi mieć dokładnie 4 KB, leżeć w folderze /tmp pod nazwą zależną od zegara i pasować do ukrytego odcisku. Napastnik musiałby więc najpierw mieć jak położyć plik na komputerze. Kod trafił do testowych gałęzi Debiana (testing i unstable), do Kali Linux i Ubuntu 26.10. Debian usunął go 24 grudnia. Nikt nie podał, kto za tym stoi, a o atakach nie słychać."
    notes:
      - label: "Kryjówka"
        text: "Tajny odcisk nie był wpisany w kod wprost. Siedział w komunikacie o błędzie, zakodowany w Base64, popularnym sposobie zamiany danych na litery."
      - label: "Backdoor"
        text: "Ukryte wejście do systemu, które omija zwykłe kontrole. Kto zna sekret, ten z niego korzysta, a reszta go nawet nie widzi."
    why: "Jak backdoor w xz w 2024 roku, wykryto go, zanim trafił do stabilnych wydań, na których działa większość serwerów. Ale przez cały rok leżał w publicznym kodzie, który każdy mógł przeczytać."
    do: "W Debianie testing, Kali lub Ubuntu 26.10 uruchom `apt-cache policy anacron`. Backdoor jest w wersjach od 2.3-46 do 2.3-53. Zaktualizuj do 2.3-53.1, a w Ubuntu 26.10 do 2.3-50ubuntu1.1. Luka ma numer CVE-2026-159651."
    incident: anacron-debian-backdoor
    sources:
      - name: "oss-security: backdoor in upstream anacron since Dec 2025"
        url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
      - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
        url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
      - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
        url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - title: "Blackboard wyłącza swoją platformę do nauki na całym świecie po włamaniu"
    type: breach
    text:
      - "Blackboard prowadzi internetowe sale lekcyjne dla szkół i uczelni: strony kursów, zadania domowe i testy. 26 grudnia o 04:47 czasu wschodniego USA firma podała, że bada incydent bezpieczeństwa. Na wszelki wypadek wyłączyła platformę we wszystkich regionach. Uczelnie od USA po Belgię i Hongkong straciły dostęp."
      - "27 grudnia Blackboard po raz pierwszy wspomniał o „nieuprawnionym dostępie”. Według firmy bezpośrednio ucierpiała tylko niewielka, wyodrębniona grupa klientów. Nie podała, jak napastnik dostał się do środka ani czy zabrał dane. Przywracanie ruszyło tego samego wieczoru, a Blackboard spodziewał się, że potrwa 24–36 godzin. Część uczelni musi najpierw zmienić ustawienia, żeby odzyskać dostęp."
    notes:
      - label: "Zły moment"
        text: "Egzaminy na Uniwersytecie w Antwerpii zaczynają się 4 stycznia. KU Leuven umieścił materiały z kursów i nagrania wykładów w tymczasowym archiwum."
      - label: "Pojedyncze logowanie (SAML)"
        text: "Jedno szkolne logowanie do wielu usług. System logowania uczelni poręcza za ciebie podpisaną wiadomością. Poprawka Blackboard przyspiesza aktualizację dotyczącą tych podpisów."
    why: "Jedna platforma trzyma zajęcia setek uczelni, więc jedno włamanie zatrzymało je wszystkie tuż przed egzaminami. A studenci to łatwy cel dla fałszywych wiadomości „Blackboard znowu działa”."
    do: "Studenci i wykładowcy: nie logujcie się i nie zmieniajcie hasła przez link w wiadomości o awarii. KU Leuven mówi, że ani uczelnia, ani Blackboard o to nie proszą. Zespoły IT: przed włączeniem przeczytajcie uwagi Blackboard o zmianie w SAML."
    incident: blackboard-lms-shutdown
    sources:
      - name: "Blackboard: Blackboard LMS Service Interruption - Global"
        url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
      - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
        url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
      - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
        url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
  - title: "Coinbase: w Boże Narodzenie złodzieje przez błąd zabrali część jej własnych pieniędzy"
    type: breach
    text:
      - "Coinbase to jedna z największych giełd kryptowalut w USA. 25 grudnia jej szef bezpieczeństwa Jeff Lunglhofer napisał, że ktoś wykorzystał „błąd w przetwarzaniu wpłat”. Według niego złodzieje zabrali „niewielką kwotę naszych firmowych środków”. Coinbase mówi, że pieniądze klientów nie ucierpiały, a błąd załatano. Firma ściga sprawców."
      - "Śledzący blockchain widzą więcej. Lookonchain powiązał 40 portfeli z wypłatami na około 85,6 mln dolarów. Pieniądze wymieniono na 42 454 ether i 18,68 mln DAI. Coinbase nie potwierdziła tej kwoty ani tego, że te wypłaty wynikają z błędu. Nie wyjaśniła też, jak błąd działał."
    notes:
      - label: "W liczbach"
        text: "Jeśli śledzący mają rację, strata przekracza zysk operacyjny Coinbase za trzeci kwartał: 61,7 mln dolarów."
      - label: "Stablecoin"
        text: "Kryptowaluta, która ma być warta jednego dolara, na przykład USDC albo DAI. Według jednego ze śledzących większość pieniędzy przeszła przez USDC."
    why: "Giełda jest zbudowana do szybkiego przesyłania pieniędzy. Dlatego pomyłka w liczeniu wpłat w ciągu kilku godzin zamienia się w prawdziwe straty."
    do: "Klienci Coinbase: ignorujcie wiadomości o kradzieży, które każą przenieść kryptowaluty albo potwierdzić konto. Oszuści lubią korzystać z takich newsów."
    sources:
      - name: "Fox Business: Hackers exploit Coinbase platform bug to steal 'small amount' of corporate cash, exchange says"
        url: "https://www.foxbusiness.com/technology/hackers-exploit-coinbase-platform-bug-steal-small-amount-corporate-cash-exchange-says"
      - name: "Yahoo Finance (BeInCrypto): Coinbase Hacked on Christmas Day, Loss Could Exceed Q3 Profit"
        url: "https://finance.yahoo.com/markets/crypto/articles/coinbase-hacked-christmas-day-loss-160237940.html"
      - name: "Benzinga: Coinbase Calls Christmas Day Hack 'Small' as Blockchain Trackers Flag More Than $86 Million in Withdrawals"
        url: "https://benzinga.com/crypto/cryptocurrency/26/12/64442211/coinbase-calls-christmas-day-hack-small-as-blockchain-trackers-flag-more-than-86-million-in-withdrawals"
  - title: "PaperCut ostrzega przed atakami tworzonymi z pomocą AI na serwery druku, zaplanowanymi na święta"
    type: vulnerability
    text:
      - "PaperCut robi oprogramowanie, które zarządza drukowaniem w szkołach i biurach. Jego serwery NG i MF śledzą, kto co drukuje. 24 grudnia firma ostrzegła, że napastnicy włamują się na serwery PaperCut dostępne z internetu. Nazywa to „złożonymi, wieloetapowymi atakami wygenerowanymi przez AI”, które łączą kilka luk. Według PaperCut aktywność zauważyli badacze bezpieczeństwa Anthropic. Z pomocą Claude'a, modelu AI Anthropic, znaleźli prawdopodobne exploity i je odtworzyli."
      - "Poprawka ma wyjść 28 grudnia o 23:00 UTC, w wersjach 26.0.8 i 25.0.15. Wszyscy klienci dostaną ją w tym samym czasie. Wersje 24 i starsze nie dostaną poprawki, więc trzeba je zaktualizować do wersji 26. PaperCut nie nazwał luk ani nie podał, ile serwerów zaatakowano. Do czasu poprawki radzi zablokować cały ruch z internetu do serwera."
    notes:
      - label: "Wybór terminu"
        text: "PaperCut uważa, że atak „celowo zaplanowano na tę porę roku, żeby wykorzystać braki kadrowe”."
      - label: "Łańcuch exploitów"
        text: "Kilka luk użytych jedna po drugiej. Każda z osobna może niewiele, ale razem oddają cały serwer."
    why: "O serwerach druku łatwo zapomnieć, a stoją w środku sieci i często łączą się z katalogiem pracowników. PaperCut ostrzega też, że boty zamieniają opublikowaną poprawkę w działający atak w 24–48 godzin."
    do: "Jeśli masz PaperCut NG lub MF, zablokuj teraz ruch przychodzący z internetu do serwera albo schowaj go za VPN. Zainstaluj 26.0.8 lub 25.0.15, gdy tylko wyjdą. Poszukaj kont administratorów, których nikt nie rozpoznaje."
    incident: papercut-ai-built-attacks
    sources:
      - name: "PaperCut: Advance notice: PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
        url: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
      - name: "Cloud Security Alliance: PaperCut Again: AI Exploit Chains and the Offline-Until-Patched Decision"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-papercut-second-ai-exploit-wave-20261226-c/"
  - title: "Cyberatak wyłącza w święta większość usług miejskich Krakowa"
    type: breach
    text:
      - "Kraków to drugie co do wielkości miasto Polski. 23 i 24 grudnia napastnicy dostali się do systemów informatycznych urzędu miasta. Miasto odcięło swoją sieć od internetu w porozumieniu z CSIRT NASK, jednym z krajowych zespołów reagowania. Stanęła większość usług online dla mieszkańców. Urząd nie mógł wydawać dokumentów, przyjmować płatności w kasach ani odbierać maili i telefonów. W aplikacji mKraków nie dało się zapłacić za parkowanie ani kupić biletu okresowego."
      - "Jak dotąd, według miasta, nie stwierdzono zaszyfrowania ani masowego zniszczenia danych. Większość systemów działa, ale pozostaje wyłączona dla bezpieczeństwa. Miasto współpracuje z policją, w tym z Centralnym Biurem Zwalczania Cyberprzestępczości (CBZC). Powołano zespół kryzysowy. Miasto wciąż sprawdza, czy wyciekły dane osobowe. 27 grudnia nie potrafiło podać, kiedy wszystko wróci."
    notes:
      - label: "Obejście"
        text: "Bilety okresowe kupione w aplikacji są nadal ważne. Od 28 grudnia przy kontroli wystarczy potwierdzenie zakupu."
      - label: "CSIRT"
        text: "Zespół reagowania na incydenty komputerowe. Polska ma trzy krajowe; CSIRT NASK obsługuje m.in. samorządy."
    why: "Urzędy miast trzymają najbardziej osobiste dane mieszkańców, a mieszkańcy nie mogą pójść do innego urzędu. Wyłączenie wszystkiego ogranicza szkody, ale zatrzymuje też codzienne życie, od parkowania po zaświadczenia."
    do: "Mieszkańcy Krakowa: przychodźcie do urzędu tylko w pilnych sprawach, jak prosi miasto. Uważajcie na telefony, SMS-y i maile, które powołują się na atak i proszą o dane lub pieniądze."
    incident: krakow-city-hall-cyberattack
    sources:
      - name: "Kraków.pl: Cyberatak na Urząd Miasta Krakowa"
        url: "https://krakow.pl/aktualnosci/351190,29,komunikat,cyberatak_na_urzad_miasta_krakowa___informacje_o_funkcjonowaniu_urzedu_od_28_grudnia_i_dostepnosci_uslug_miejskich.html"
      - name: "RMF24: Cyberatak w Krakowie. Urząd miasta został odłączony od internetu, usługi nie działają"
        url: "https://www.rmf24.pl/regiony/krakow/news-cyberatak-w-krakowie-urzad-miasta-zostal-odlaczony-od-intern,nIdn,1031854"
      - name: "Gazeta Krakowska: Cyberatak w Krakowie. Część usług aplikacji mKraków wciąż jest niedostępna. Urzędnicy zwrócili się z apelem do mieszkańców"
        url: "https://gazetakrakowska.pl/cyberatak-na-urzad-miasta-krakowa-trzy-dni-po-incydencie-czesc-uslug-aplikacji-mkrakow-wciaz-jest-niedostepna/ar/c1p2-29639863"
      - name: "Onet: Cyberatak na Urząd Miasta Krakowa. Mieszkańcy bez dostępu do usług online"
        url: "https://wiadomosci.onet.pl/kraj/cyberatak-na-urzad-miasta-krakowa-mieszkancy-bez-dostepu-do-uslug-online/tw0f8fx"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Jedno słowo w rekordzie domeny i z X zniknęły wszystkie zdjęcia"
  text:
    - "22 grudnia na X przestały się ładować zdjęcia i filmy. Wpisy były na miejscu, ale zamiast obrazków widniała pustka."
    - "Prawdopodobna przyczyna to jeden status domeny twimg.com, z której X serwuje zdjęcia i filmy. Od 18:07 do 19:08 UTC rekordy domeny pokazywały „clientHold”. Wstrzymana domena wypada z książki adresowej internetu."
    - "Statusy zaczynające się od „client” ustawia się przez rejestratora domeny — tu firmę CSC. Ani X, ani CSC nie wyjaśnili, czemu tak się stało. Jedno słowo w jednym rekordzie i jedna z największych stron świata została bez obrazków."
  sources:
    - name: "The Cyber Sec Guru"
      url: "https://thecybersecguru.com/analysis/x-images-not-loading-twimg-clienthold/"
    - name: "Pasquale Pillitteri"
      url: "https://pasqualepillitteri.it/en/news/45430/x-down-twimg-registrar-block"
    - name: "Tom's Guide"
      url: "https://www.tomsguide.com/news/live/x-outage-december-22-2026"
---

Ataki z tego tygodnia szły przez to, czemu ludzie ufają i na co rzadko patrzą: klucze w helpdesku, małe narzędzie dla Linuksa, serwer druku. Kilka trafiło w święta, gdy pilnowało mniej osób. Dlatego wiedz, co przechowują twoje narzędzia, co widać z internetu i kto odbierze alarm 25 grudnia.
