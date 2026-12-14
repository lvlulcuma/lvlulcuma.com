---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/us-unemployment-systems-attacks/
title: "Ataki na systemy zasiłków dla bezrobotnych w USA: portale wyłączone w kilku stanach, dane wykradzione w New Jersey i Karolinie Południowej"
dek: "Od 4 grudnia 2026 roku w ciągu sześciu dni ataki uderzyły w systemy ubezpieczenia na wypadek bezrobocia w co najmniej 17 stanach USA, powiedział AP urzędnik, a co najmniej siedem stanów wyłączyło swoje portale. New Jersey podaje, że naruszono dane osobowe 112 osób, a Karolina Południowa, że pobrano dane około 2400 pracowników."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-09        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "Stanowe urzędy prowadzące systemy ubezpieczenia na wypadek bezrobocia, co najmniej 17 według urzędnika, który rozmawiał z AP. New Jersey i Karolina Południowa potwierdziły wykradzenie danych; Maryland i Wisconsin w odpowiedzi wyłączyły swoje portale. Poszkodowani to osoby pobierające zasiłki i pracownicy, których pracodawcy zgłaszają przez te systemy wynagrodzenia."
sector: "Administracja publiczna (stanowe ubezpieczenie na wypadek bezrobocia)"
entry: "Na razie nie wiadomo. New Jersey zauważył nietypową aktywność na swoich serwerach pojedynczego logowania. Karolina Południowa podaje, że dostawca jej systemu podatkowego dla pracodawców znalazł nową lukę, którą już wykorzystano w innym stanie."
impact: "Portale z zasiłkami wyłączone w co najmniej siedmiu stanach, co spowalnia nowe wnioski. W New Jersey naruszono dane osobowe 112 osób; w Karolinie Południowej pobrano imiona i nazwiska, ostatnie cztery cyfry numerów ubezpieczenia społecznego i zarobki z jednego kwartału około 2400 pracowników. Stany widziały też skoki liczby wniosków w imieniu zmarłych i nietypowe zmiany adresów e-mail i danych bankowych wnioskodawców."
timeline:
  - date: 2026-12-02
    text: "Wieczorem New Jersey wyłącza swoje systemy zasiłków dla bezrobotnych, ubezpieczenia na wypadek czasowej niezdolności do pracy, urlopu rodzinnego i odszkodowań pracowniczych, gdy stanowe biuro bezpieczeństwa wewnętrznego zgłasza nietypową aktywność na serwerach pojedynczego logowania departamentu pracy."
  - date: 2026-12-04
    text: "Zaczynają się ataki na stanowe systemy zasiłków, według urzędnika, który rozmawiał z AP."
  - date: 2026-12-07
    text: "Pracownicy Kansas zauważają podejrzaną aktywność w systemie zasiłków; następnego dnia stan wyłącza publiczny dostęp do strony z zasiłkami. Później Kansas podaje, że nie ma dowodów na naruszenie systemu."
  - date: 2026-12-09
    text: "Departament Pracy USA dowiaduje się o atakach na spotkaniu ze stanami. Wieczorem jego inspektor generalny Anthony D'Esposito oświadcza, że jego biuro wie o incydentach cyberbezpieczeństwa w stanowych urzędach pracy."
  - date: 2026-12-09
    text: "AP podaje, że w ciągu sześciu dni ataki uderzyły w co najmniej 17 stanów, a co najmniej siedem wyłączyło portale; tego wieczoru agencja znajduje niedziałające strony w dziewięciu stanach. New Jersey przywraca internetowy system rozpatrywania wniosków, a Karolina Południowa łata i przywraca system podatkowy dla pracodawców."
  - date: 2026-12-10
    text: "New Jersey podaje, że naruszono dane osobowe 112 osób i że je powiadomiono. Karolina Południowa mówi, że nieuprawniony użytkownik pobrał dane około 2400 pracowników. Rzecznik Departamentu Pracy mówi o toczącym się śledztwie karnym."
detect:
  - "Obserwuj nagłe skoki liczby nowych wniosków w imieniu zmarłych oraz wiele zmian adresów e-mail i danych bankowych wnioskodawców w krótkim czasie: takie oznaki oszustw zgłosiły stany."
  - "Obserwuj nietypową aktywność na serwerach pojedynczego logowania; sygnał w New Jersey przyszedł właśnie stamtąd."
  - "Ustaw alerty na duże eksporty lub pobrania danych wnioskodawców i wynagrodzeń. Zabezpieczenia New Jersey zatrzymały kilka takich prób, zanim stan wyłączył systemy."
check:
  - "Wnioskodawcy: korzystajcie tylko z oficjalnej strony lub infolinii swojego stanu, sprawdźcie adres e-mail i dane bankowe we wniosku i traktujcie telefony, SMS-y i e-maile w sprawie wniosku z podejrzliwością."
  - "Jeśli przyszło powiadomienie: zamroź historię kredytową i ją monitoruj, jak radzi poszkodowanym New Jersey. Karolina Południowa zapowiada bezpłatny monitoring historii kredytowej."
  - "Urzędy: gdy dostawca zgłasza lukę wykorzystaną u innego klienta, łatajcie od razu, nawet jeśli trzeba wyłączyć system na dzień, jak zrobiła Karolina Południowa."
  - "Urzędy: zanim wyślecie pieniądze, potwierdzajcie zmianę danych bankowych lub adresu e-mail wnioskodawcy przez dane kontaktowe, które już są w aktach."
unknown:
  - "Jak napastnicy dostali się do środka i czy ataki na różne stany są ze sobą powiązane."
  - "Czy i jak użyto AI. Urzędnik, który rozmawiał z AP, nazwał je atakami z użyciem AI, ale żaden stan nie opisał roli AI."
  - "Kto za nimi stoi."
  - "Ile w sumie danych wykradziono i ile pieniędzy trafiło do oszukańczych wniosków."
  - "Czy każda awaria z listy AP była atakiem. Kansas i Pensylwania podały, że nie mają dowodów na naruszenie swoich systemów."
  - "Czy problemy z wypłatą pensji pracownikom stanowym w Wyoming i Arizonie oraz strony wyłączone przez dostawcę CGI w Illinois i Iowa to część tych samych ataków. AP o nich informowała, ale nie wiadomo, czy są powiązane."
jobs: [incident-responder, soc-analyst, cybercrime-investigator, iam-engineer, ciso]
topics: [fraud-investigations, data-breach-response, identity-attacks, ai-enabled-threats, third-party-incidents]
sources:
  - name: "New Jersey Department of Labor: Directed by Governor Sherrill, New Jersey Department of Labor Proactively Protects Workers and Families after Systems Incident"
    url: "https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml"
  - name: "ABC News (AP): AI attacks hit at least 17 states’ unemployment systems and 7 take portals offline, AP source says"
    url: "https://abcnews.com/US/wireStory/ai-attacks-hit-17-states-unemployment-systems-7-138804384"
  - name: "WYFF (AP): Cyberattack exposed data on about 2,400 South Carolina workers, agency says"
    url: "https://www.wyff4.com/article/cyberattack-south-carolina-dew-website/74675273"
  - name: "ABC7 (AP): Cyberattacks are affecting unemployment claims and government paychecks in multiple states"
    url: "https://abc7.com/story/us-labor-department-says-investigating-ai-assisted-attacks-hit-state-unemployment-systems/20142431/"
  - name: "CBS News: Suspected AI cyberattacks hit multiple state unemployment websites"
    url: "https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/"
  - name: "ABC News: Multiple state unemployment sites unavailable amid 'cybersecurity incidents'"
    url: "https://abcnews.com/US/multiple-state-unemployment-sites-unavailable-amid-cybersecurity-incidents/story?id=138813621"
  - name: "New Jersey Globe: Cyberattack compromises personal information of 112 New Jersey workers"
    url: "https://newjerseyglobe.com/governor/cyberattack-compromises-personal-information-of-112-new-jersey-workers/"
  - name: "Nextgov/FCW: State unemployment websites hit by AI-driven cyberattacks"
    url: "https://www.nextgov.com/cybersecurity/2026/12/state-unemployment-websites-hit-ai-driven-cyberattacks/417703/"
---

W USA każdy stan ma własny system ubezpieczenia na wypadek bezrobocia. Osoby, które tracą pracę, składają w nim wnioski, a pracodawcy przez powiązane systemy zgłaszają wynagrodzenia i płacą podatek, z którego finansuje się zasiłki. Te systemy są więc pełne numerów ubezpieczenia społecznego, danych o zarobkach i danych bankowych.

Od piątku, 4 grudnia 2026 roku, w ciągu sześciu dni ataki uderzyły w takie systemy w co najmniej 17 stanach, powiedział AP urzędnik, który nie był upoważniony do publicznych wypowiedzi, a co najmniej siedem stanów wyłączyło swoje portale. Wieczorem 9 grudnia AP znalazła niedziałające strony w Kansas, Maryland, Missouri, New Jersey, Pensylwanii, Karolinie Południowej, Dakocie Południowej, Teksasie i Wisconsin, choć nie wiadomo, czy wszystkie te awarie były atakami. Maryland zmienił komunikat z „awaryjnej konserwacji” na „incydent cyberbezpieczeństwa”, Wisconsin wyłączył portal, „by chronić informacje wnioskodawców”, ale dalej rozpatrywał wnioski, a Teksas zapewnił, że wypłaty będą kontynuowane. Urzędnik nazwał je atakami z użyciem AI, ale nikt nie wyjaśnił, jak tej AI użyto.

New Jersey zareagował jeszcze wcześniej. Wieczorem 2 grudnia, gdy stanowe biuro bezpieczeństwa wewnętrznego zgłosiło nietypową aktywność na serwerach pojedynczego logowania departamentu pracy, stan wyłączył systemy zasiłków dla bezrobotnych, ubezpieczenia na wypadek czasowej niezdolności do pracy, urlopu rodzinnego i odszkodowań pracowniczych. Według stanu zabezpieczenia zatrzymały kilka prób wyeksportowania danych wnioskodawców, ale dane osobowe 112 osób zostały naruszone, a poszkodowanym wyjaśniono, jak zamrozić i monitorować historię kredytową. Dane rachunków bankowych nie wyciekły. W Karolinie Południowej nieuprawniony użytkownik pobrał z systemu, w którym pracodawcy zgłaszają wynagrodzenia, dokumenty z imionami i nazwiskami, ostatnimi czterema cyframi numerów ubezpieczenia społecznego i zarobkami z jednego kwartału około 2400 pracowników. Stan podaje, że dostawca systemu znalazł nową lukę wykorzystywaną w innym stanie, i 9 grudnia ją załatano.

Urzędnik opisał też skoki liczby wniosków składanych w imieniu zmarłych i nietypowo wiele zmian adresów e-mail i danych bankowych wnioskodawców, czyli oznaki oszustw na zasiłkach. Inspektor generalny Departamentu Pracy mówi, że jego biuro współpracuje z partnerami federalnymi i stanowymi, a departament informuje o toczącym się śledztwie karnym. Nikt nie wskazał podejrzanych ani nie powiedział, czy ataki na różne stany są ze sobą powiązane.
