---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/australia-post-data-breach/
title: "Australia Post: intruzi dotarli do danych 5 milionów klientów i 335 tysięcy pracowników"
dek: "8 grudnia 2026 roku Australia Post podała, że 4 grudnia wykryła nieuprawniony dostęp do danych klientów i pracowników: imion i nazwisk, adresów i adresów e-mail około 5 mln klientów oraz szerszych danych osobowych i służbowych około 335 000 obecnych i byłych pracowników. Do 14 grudnia dane były już wystawione na sprzedaż na forum przestępczym."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-08        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "Klienci Australia Post, około 5 mln osób, i około 335 000 obecnych i byłych pracowników Australia Post."
sector: "Poczta i doręczanie paczek"
entry: "Na razie nie wiadomo. Australia Post nie podała, jak intruzi dostali się do środka."
impact: "Klienci: imię i nazwisko, adres i adres e-mail, podaje Australia Post. Pracownicy: imię i nazwisko, adres e-mail, numer telefonu, adres i data urodzenia, a czasem pensja i nazwa funduszu emerytalnego (superannuation). Danych bankowych i kart, numerów podatkowych ani dokumentów tożsamości to nie objęło, a doręczenia działały normalnie."
timeline:
  - date: 2026-12-04
    text: "Australia Post wykrywa incydent cyberbezpieczeństwa z nieuprawnionym dostępem do danych klientów i pracowników."
  - date: 2026-12-08
    text: "Australia Post publikuje oświadczenie i zaczyna powiadamiać klientów i pracowników. Podaje, że incydent opanowano, działalność nie ucierpiała, a Biuro Australijskiego Komisarza ds. Informacji (OAIC) zostało powiadomione. ABC pisze o około 5 mln klientów i 335 000 pracowników."
  - date: 2026-12-08
    text: "Kontekst: tego samego dnia Woolworths, zaatakowana tydzień wcześniej, wyłącza zakupy online, gdy zauważa możliwą działalność przestępców w kolejnych swoich systemach."
  - date: 2026-12-09
    text: "Prezes grupy Paul Graham mówi, że główne systemy nie ucierpiały, a przedświąteczne doręczenia nie będą zagrożone."
  - date: 2026-12-11
    text: "Australia Post zaczyna wysyłać e-maile do poszkodowanych, do których jeszcze nie dotarła, oraz listy do osób bez ważnego adresu e-mail. Podkreśla, że to nie jest nowy incydent."
  - date: 2026-12-14
    text: "ABC podaje, że sprzedawca o nazwie KrimCo oferuje coś, co nazywa danymi Australia Post, za 15 000 dolarów amerykańskich na forum, na którym wystawiono dane Woolworths, i że sprawdzona przez ABC próbka jest prawdziwa. Australia Post mówi, że bada sprawę razem z władzami."
detect:
  - "Klienci: traktujcie z podejrzliwością SMS-y i e-maile o paczkach, nieudanych doręczeniach lub opłatach, które zawierają wasze prawdziwe imię, nazwisko i adres. Oszuści mogą je teraz uwiarygodnić."
  - "Pracownicy: zwracajcie uwagę na wiadomości, które przytaczają waszą datę urodzenia, adres lub fundusz emerytalny, oraz na konta i pożyczki otwarte na wasze nazwisko."
  - "Organizacje: obserwujcie fora przestępcze, na przykład przez usługę threat intelligence, by zauważyć sprzedaż swoich danych. Próbka może wskazać, z którego systemu pochodzą."
check:
  - "Nie klikaj linków w wiadomościach o doręczeniu. Sprawdzaj paczki tylko w oficjalnej aplikacji lub na stronie Australia Post i potwierdzaj każdą prośbę pod oficjalnym numerem telefonu."
  - "Nigdy nie podawaj haseł, kodów weryfikacyjnych ani danych osobowych czy bankowych komuś, kto sam się z tobą kontaktuje."
  - "Używaj silnych, unikalnych haseł i uwierzytelniania wieloskładnikowego na ważnych kontach, zwłaszcza poczty i banku."
  - "Oszustwa zgłaszaj do Scamwatch. IDCARE (1800 595 160) pomaga osobom, których dane zostały nadużyte, a infolinia Australia Post to 1800 867 025 dla klientów i 1800 867 019 dla pracowników."
unknown:
  - "Jak intruzi dostali się do środka i w którym systemie były dane."
  - "Kto za tym stoi. Sprzedawca o nazwie KrimCo oferuje dane, ale nikt nie przyznał się do samego ataku."
  - "Co dokładnie zawierają rekordy klientów. Australia Post mówi, że tylko imię i nazwisko, adres i e-mail, niektóre doniesienia wspominają też numery telefonów i instrukcje doręczenia, a ogłoszenie sprzedaży obiecuje numery telefonów."
  - "Jak 6 781 247 adresów e-mail z ogłoszenia ma się do liczby około 5 mln klientów podawanej przez Australia Post."
  - "Czy ma to związek z włamaniem do Woolworths. Dane są oferowane na tym samym forum, ale nikt nie twierdzi, że ataki są powiązane."
jobs: [incident-responder, data-protection-officer, privacy-analyst, threat-intelligence-analyst, soc-analyst]
topics: [data-breach-response, dark-web-investigations, incident-reporting-rules, phishing-analysis, everyday-threats]
sources:
  - name: "Australia Post: Cyber security incident"
    url: "https://auspost.com.au/disruptions-and-updates/domestic-service-updates/cyber-security-incident"
  - name: "ABC News: Australia Post hack exposes data of 5 million Australians"
    url: "https://www.abc.net.au/news/2026-12-08/australia-post-hack-exposes-data-of-5-million-australians/107477284"
  - name: "ABC News: Australia Post data advertised for sale on dark web for $US15,000"
    url: "https://www.abc.net.au/news/2026-12-14/australia-post-data-for-sale-on-dark-web/107490980"
  - name: "BleepingComputer: Australia Post discloses data breach affecting 5 million customers"
    url: "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/"
  - name: "SecurityWeek: Australia Post Data Breach Impacts 5.3 Million People"
    url: "https://www.securityweek.com/australia-post-data-breach-impacts-5-3-million-people/"
  - name: "SBS News: Could you be affected by the Australia Post cyber attack? Here's what you need to know"
    url: "https://www.sbs.com.au/news/article/australia-post-cyber-attack-data-breach-what-to-know/z1y3j1qj8"
  - name: "Mediaweek: Australia Post hack hits 5m as Woolworths stays offline"
    url: "https://www.mediaweek.com.au/australia-post-data-breach-woolworths-online-shutdown"
---

Australia Post doręcza listy i paczki w całym kraju. W piątek, 4 grudnia 2026 roku, wykryła incydent cyberbezpieczeństwa z nieuprawnionym dostępem do danych klientów i pracowników. Według firmy incydent opanowano, a jej działalność, produkty i usługi nie ucierpiały; we wtorek, 8 grudnia, zaczęła powiadamiać osoby, których to dotyczy.

W przypadku klientów, według ABC około 5 mln osób, dane „ograniczają się do imienia i nazwiska, adresu i adresu e-mail”, podaje Australia Post, choć część relacji o e-mailu do klientów wspomina też numery telefonów i instrukcje doręczenia. W przypadku około 335 000 obecnych i byłych pracowników danych jest więcej: imię i nazwisko, adres e-mail, numer telefonu, adres i data urodzenia, a także dane służbowe, czasem pensja i nazwa funduszu emerytalnego (superannuation). Danych bankowych i kart, numerów podatkowych ani dokumentów tożsamości, takich jak paszporty czy prawa jazdy, to nie objęło. Australia Post powiadomiła Biuro Australijskiego Komisarza ds. Informacji, a prezes grupy Paul Graham powiedział: „Nasze główne systemy nie ucierpiały, więc działamy normalnie”.

Australia Post nie była w tym tygodniu sama. Tego samego dnia, gdy ujawniła incydent, Woolworths, do której bazy klientów dotarto tydzień wcześniej, wyłączyła zakupy online, gdy zauważyła możliwą działalność przestępców w kolejnych swoich systemach. 11 grudnia Australia Post zaczęła wysyłać e-maile do poszkodowanych, do których jeszcze nie dotarła, i listy do osób bez ważnego adresu e-mail, podkreślając, że to nie jest nowy incydent.

14 grudnia (czasu australijskiego) ABC podała, że sprzedawca o nazwie KrimCo oferuje coś, co nazywa danymi Australia Post, za 15 000 dolarów amerykańskich na tym samym forum przestępczym, na którym dane Woolworths wyceniono na 100–200 tysięcy dolarów amerykańskich. Ogłoszenie mówi o 6 781 247 unikalnych adresach e-mail i ponad 3,4 mln „pełnych” rekordów z imionami i nazwiskami, e-mailami i numerami telefonów; według ABC sprawdzona przez nią próbka jest prawdziwa. Australia Post mówi, że bada sprawę „przy wsparciu władz i zewnętrznych ekspertów od cyberbezpieczeństwa”. Nie podała, jak intruzi dostali się do środka.
