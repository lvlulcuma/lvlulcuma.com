---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/woolworths-customer-data-breach/
title: "Woolworths: przestępcy dostali się do bazy z 14 mln rekordów klientów"
dek: "4 grudnia 2026 roku australijska sieć supermarketów Woolworths poinformowała, że cyberprzestępcy uzyskali nieuprawniony dostęp do jej bazy danych klientów, zawierającej około 14 mln rekordów australijskich członków programu lojalnościowego i klientów z imionami, datami urodzenia, adresami, danymi kontaktowymi i numerami kart Everyday Rewards."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-04        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Woolworths Group oraz jej australijscy klienci i członkowie programu Everyday Rewards. Liczbę poszkodowanych wciąż się ustala; klienci z Nowej Zelandii i klienci biznesowi nie są zagrożeni, według Woolworths."
sector: "Handel detaliczny (supermarkety i program lojalnościowy)"
entry: "Na razie nieznane. Woolworths nie podał, jak przestępcy dostali się do systemu."
impact: "Nieuprawniony dostęp do bazy z około 14 mln rekordów australijskich członków programu i klientów: imiona i nazwiska, daty urodzenia, adresy, adresy e-mail, numery telefonów i numery kart Everyday Rewards. Według Woolworths baza nie zawiera danych kart ani kont bankowych, haseł, dokumentów tożsamości ani historii zakupów. Dostęp do aplikacji i strony Everyday Rewards ograniczono, a bazę wyłączono."
timeline:
  - date: 2026-12-03
    text: "W czwartek wieczorem Woolworths wykrywa nietypową aktywność w swoich systemach, podaje agencja AAP."
  - date: 2026-12-04
    text: "Rano Woolworths potwierdza, że dane klientów zostały naruszone, podaje AAP."
  - date: 2026-12-04
    text: "Woolworths informuje australijską giełdę, że cyberprzestępcy uzyskali dostęp do jej bazy klientów z około 14 mln rekordów, ogranicza dostęp do aplikacji i strony Everyday Rewards oraz powiadamia Australijskie Centrum Cyberbezpieczeństwa i australijskiego Komisarza ds. Informacji."
  - date: 2026-12-04
    text: "Prezeska Amanda Bardwell przeprasza i mówi, że firma nie dostała żądania okupu. Baza pozostaje wyłączona."
  - date: 2026-12-06
    text: "Woolworths aktualizuje komunikat: nagród odkładanych w opcji „Bank for Christmas” na razie nie można wydać, a cyfrowych kart podarunkowych nie widać w aplikacji, choć działają z e-mailem potwierdzającym."
  - date: 2026-12-07
    text: "ABC News podaje, że sprzedawca na forum przestępczym oferuje dane, jak twierdzi, 10,3 mln klientów Woolworths. Woolworths dowiedział się o ogłoszeniu od ABC; nikt go nie zweryfikował."
detect:
  - "Spodziewaj się fałszywych maili, SMS-ów i telefonów z prawdziwymi danymi klientów, takimi jak imiona, adresy czy numery kart lojalnościowych. Woolworths wskazuje taki phishing ukierunkowany jako główne ryzyko."
  - "Zespoły prowadzące bazy klientów: ustawcie alerty na duże odczyty lub eksporty danych oraz na dostęp z kont, serwerów czy miejsc, które zwykle z tych danych nie korzystają."
  - "Gdy Everyday Rewards wróci, sprawdź saldo punktów pod kątem wymian, których klient nie zrobił."
check:
  - "Klienci Woolworths: firma zapewnia, że nigdy nie dzwoni ani nie pisze z prośbą o hasło czy dane bankowe. Oszustwa zgłaszaj do Scamwatch, a jeśli ktoś nadużyje twoich danych, zwróć się do IDCARE, bezpłatnej australijskiej pomocy w sprawach tożsamości."
  - "Przechowuj tylko te dane klientów, których naprawdę potrzebujesz. Daty urodzenia i adresu domowego nie da się zmienić, a oszustom przydają się latami."
  - "Przygotuj sposób na szybkie zamknięcie aplikacji lojalnościowej z zachowaniem punktów i możliwości zakupów, tak jak zrobił Woolworths."
unknown:
  - "Jak przestępcy dostali się do systemu."
  - "Ile z 14 mln rekordów należy do różnych osób i ile skopiowano. Woolworths najpierw pisał, że dane skradziono, a w aktualizacji z 6 grudnia, że zostały „ujawnione”."
  - "Czy dane wystawione na sprzedaż są prawdziwe i kompletne."
  - "Kto za tym stoi. Żadna grupa nie przyznała się do ataku."
  - "Kiedy aplikacja i strona Everyday Rewards w pełni wrócą."
jobs: [incident-responder, data-protection-officer, privacy-analyst, soc-analyst, awareness-specialist]
topics: [data-breach-response, phishing-analysis, everyday-threats, customer-identity, crisis-communications]
sources:
  - name: "Woolworths Group: Woolworths Group cyber incident"
    url: "https://woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html"
  - name: "SBS News: Scam warning after Woolworths hack exposes personal information of millions of Australians"
    url: "https://www.sbs.com.au/news/article/woolworths-my-rewards-hack-scam/xk1258mn4"
  - name: "The Register: Woolworths suspends loyalty program as 14 million members' PII compromised"
    url: "https://www.theregister.com/cyber-crime/2026/12/04/woolworths-suspends-loyalty-program-as-14-million-members-pii-compromised/5314540"
  - name: "BleepingComputer: Woolworths discloses data breach affecting up to 14 million Australians"
    url: "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/"
  - name: "ABC News: Hackers advertise personal data of 10.3 million Woolworths customers on dark web"
    url: "https://www.abc.net.au/news/2026-12-07/woolworths-hack-customer-data-on-dark-web/107468870"
  - name: "Breach News: Woolworths Confirms Cyber Criminals Accessed Database of 14 Million Customer Records"
    url: "https://breachnews.com/breaches/woolworths-data-breach-14-million-customer-records/"
---

Woolworths Group prowadzi supermarkety w całej Australii i program lojalnościowy Everyday Rewards, w którym członkowie zbierają punkty za zakupy. W czwartek, 3 grudnia 2026 roku, wieczorem jej systemy wykazały nietypową aktywność, a następnego ranka firma potwierdziła, że dane klientów zostały naruszone.

W piątek, 4 grudnia, Woolworths poinformował giełdę, że cyberprzestępcy uzyskali nieuprawniony dostęp do jego bazy danych klientów. Baza zawiera około 14 mln rekordów australijskich członków programu i klientów z imionami i nazwiskami, datami urodzenia, adresami, adresami e-mail, numerami telefonów i numerami kart Everyday Rewards. Według firmy nie dotyczy to danych kart i kont bankowych ani haseł, a także paszportów, praw jazdy czy historii zakupów. Liczba 14 mln oznacza rekordy, nie osoby: ilu klientów to dotyczy, wciąż się ustala. Prezeska Amanda Bardwell przeprosiła i powiedziała, że nie było żądania okupu.

Dla ostrożności Woolworths ograniczył dostęp do aplikacji i strony Everyday Rewards i trzyma bazę wyłączoną. Zakupy odbywają się normalnie, punkty wciąż się nalicza, ale osoby odkładające nagrody w opcji „Bank for Christmas” na razie nie mogą ich wydać. Woolworths powiadomił Australijskie Centrum Cyberbezpieczeństwa i urząd ochrony prywatności oraz współpracuje z zewnętrznymi ekspertami od bezpieczeństwa.

Nikt nie powiedział, jak przestępcy dostali się do systemu ani kim są. 7 grudnia ABC News podało, że sprzedawca na forum przestępczym oferuje dane, jak twierdzi, 10,3 mln klientów; Woolworths o tym nie wiedział, a nikt tego nie zweryfikował. Główne ryzyko dla klientów to teraz oszustwa: wiadomości i telefony, które brzmią jak od Woolworths, bo zawierają prawdziwe imiona, adresy czy numery kart.
