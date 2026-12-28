---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/krakow-city-hall-cyberattack/
title: "Urząd Miasta Krakowa odcina się od internetu po cyberataku"
dek: "Po ataku 23 i 24 grudnia 2026 roku Kraków odłączył urząd miasta od internetu, a większość usług dla mieszkańców stanęła."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Urząd Miasta Krakowa, drugiego co do wielkości miasta Polski, oraz mieszkańcy, którzy korzystają z jego usług i aplikacji mKraków."
sector: "Samorząd"
entry: "Na razie nie wiadomo. Miasto mówi o cyberataku na swoją infrastrukturę teleinformatyczną i nie podało, jak napastnicy dostali się do środka."
impact: "Stanęła większość usług online, a także wydawanie dokumentów, płatności w kasach, korespondencja mailowa i kontakt telefoniczny. W aplikacji mKraków przestały działać płatności za parkowanie i bilety okresowe. Jak dotąd miasto nie stwierdziło zaszyfrowania ani masowego zniszczenia danych i sprawdza, czy wyciekły dane osobowe."
timeline:
  - date: 2026-12-23
    text: "Zaczyna się atak: miasto datuje go na 23 i 24 grudnia."
  - date: 2026-12-24
    text: "Miasto wykrywa incydent i zgłasza go odpowiednim służbom oraz CSIRT NASK. W porozumieniu z CSIRT NASK odłącza swoją infrastrukturę od internetu."
  - date: 2026-12-24
    text: "Część usług aplikacji mKraków i portal Open Data przestają działać. Miasto zaczyna sprawdzać, czy wyciekły dane osobowe."
  - date: 2026-12-27
    text: "Część mKraków wciąż nie działa, a pasażerowie komunikacji miejskiej nadal zgłaszają problemy."
  - date: 2026-12-27
    text: "Miasto podaje, że nie stwierdziło zaszyfrowania ani masowego zniszczenia danych. Większość systemów działa, ale pozostaje wyłączona dla bezpieczeństwa. Nie da się jeszcze wskazać, kiedy wszystko wróci."
  - date: 2026-12-27
    text: "Miasto prosi mieszkańców, żeby przychodzili do urzędu tylko w pilnych sprawach. Od 28 grudnia przy kontroli biletów wystarczy potwierdzenie zakupu."
detect:
  - "Miasto nie opublikowało żadnych śladów ataku, których mogliby szukać inni."
  - "Uważaj na wiadomości, które wykorzystują atak jako przynętę: fałszywe pisma od miasta o płatnościach, mandatach, biletach albo dokumentach."
check:
  - "Mieszkańcy: przychodźcie do urzędu tylko w pilnych sprawach i śledźcie komunikaty na krakow.pl oraz na facebookowym profilu miasta."
  - "Na razie płać za parkowanie w innej aplikacji, na przykład moBILET albo SkyCash."
  - "Zachowaj potwierdzenie zakupu biletu okresowego z mKraków. Bilet jest nadal ważny."
  - "Uważaj na telefony, SMS-y i maile, które powołują się na atak i proszą o dane, kody albo pieniądze."
  - "Samorządy: zaplanujcie, jak wydawać dokumenty i przyjmować płatności przy odciętej sieci. Kraków wykonuje kluczowe zadania w trybie zastępczym, według procedur ciągłości działania."
  - "Ustalcie z waszym CSIRT z góry, kiedy odłączacie się od internetu, żeby decyzja zapadła szybko, gdy będzie potrzebna."
unknown:
  - "Jak napastnicy dostali się do środka i kim są."
  - "Jaki to był atak. Zaszyfrowania jak dotąd nie stwierdzono, a nikt nie wspomniał o żądaniu okupu."
  - "Czy wyciekły dane osobowe mieszkańców."
  - "Kiedy wrócą wszystkie usługi."
jobs: [incident-responder, incident-response-manager, security-manager, data-protection-officer, soc-analyst, cybercrime-investigator]
topics: [incident-response-process, business-continuity, crisis-communications, data-breach-response, incident-reporting-rules, backup-resilience]
sources:
  - name: "Kraków.pl: Cyberatak na Urząd Miasta Krakowa"
    url: "https://krakow.pl/aktualnosci/351190,29,komunikat,cyberatak_na_urzad_miasta_krakowa___informacje_o_funkcjonowaniu_urzedu_od_28_grudnia_i_dostepnosci_uslug_miejskich.html"
  - name: "Gazeta Krakowska: Cyberatak w Krakowie. Część usług aplikacji mKraków wciąż jest niedostępna. Urzędnicy zwrócili się z apelem do mieszkańców"
    url: "https://gazetakrakowska.pl/cyberatak-na-urzad-miasta-krakowa-trzy-dni-po-incydencie-czesc-uslug-aplikacji-mkrakow-wciaz-jest-niedostepna/ar/c1p2-29639863"
  - name: "RMF24: Cyberatak w Krakowie. Urząd miasta został odłączony od internetu, usługi nie działają"
    url: "https://www.rmf24.pl/regiony/krakow/news-cyberatak-w-krakowie-urzad-miasta-zostal-odlaczony-od-intern,nIdn,1031854"
  - name: "Onet: Cyberatak na Urząd Miasta Krakowa. Mieszkańcy bez dostępu do usług online"
    url: "https://wiadomosci.onet.pl/kraj/cyberatak-na-urzad-miasta-krakowa-mieszkancy-bez-dostepu-do-uslug-online/tw0f8fx"
---

Urząd Miasta Krakowa załatwia wiele spraw mieszkańców online: zaświadczenia, decyzje, płatności i korespondencję. Aplikacja mKraków dokłada płatności za parkowanie, Kartę Krakowską i bilety komunikacji miejskiej.

Miasto podaje, że napastnicy uderzyli 23 i 24 grudnia. W Wigilię urząd zgłosił incydent i odłączył całą swoją infrastrukturę od internetu, w porozumieniu z CSIRT NASK. To od razu zatrzymało większość usług elektronicznych. Urząd przestał też wydawać dokumenty i przyjmować płatności w kasach. Nie mógł odbierać maili ani telefonów.

Do 27 grudnia miasto poinformowało, że nie stwierdziło zaszyfrowania ani masowego zniszczenia danych. Większość systemów działa technicznie. Są wyłączone z powodu działań zabezpieczających. Urząd wykonuje najważniejsze zadania w trybie zastępczym, ma zespół kryzysowy i współpracuje z policją, w tym z Centralnym Biurem Zwalczania Cyberprzestępczości (CBZC). Wciąż trwa sprawdzanie, czy wyciekły dane osobowe.

Odcięcie sieci to trudna decyzja. Chroni dane i zatrzymuje rozprzestrzenianie się ataku. Ale zostawia też mieszkańców bez możliwości zapłaty za parkowanie czy odebrania zaświadczenia. Kraków nie podał, jak napastnicy dostali się do środka ani kim są, i nie wskazał jeszcze daty pełnego przywrócenia usług.
