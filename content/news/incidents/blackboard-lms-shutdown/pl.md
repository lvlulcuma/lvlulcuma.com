---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/blackboard-lms-shutdown/
title: "Blackboard: jedno włamanie i platforma do nauki wyłączona na całym świecie"
dek: "26 grudnia 2026 roku Blackboard wyłączył swoją platformę do nauki we wszystkich regionach, po tym jak nieuprawniony dostęp dotknął część klientów."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-26        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Blackboard oraz szkoły i uczelnie, które korzystają z jego platformy do nauki, Blackboard LMS. Firma mówi, że bezpośrednio ucierpiała tylko niewielka, wyodrębniona grupa klientów, i ich nie wymienia."
sector: "Edukacja"
entry: "Na razie nie wiadomo. Blackboard mówi o nieuprawnionym dostępie i o lukach, które łata, ale nie podał, jakie to luki."
impact: "Blackboard LMS nie działał we wszystkich regionach przez ponad półtorej doby, zanim zaczęło się przywracanie. Studenci stracili dostęp do stron kursów i materiałów, w Europie tuż przed styczniowymi egzaminami. Blackboard nie podał, czy zabrano jakieś dane."
timeline:
  - date: 2026-12-26
    text: "O 04:47 czasu wschodniego USA Blackboard podaje, że bada incydent bezpieczeństwa. Na wszelki wypadek wyłącza Blackboard LMS."
  - date: 2026-12-26
    text: "O 16:48 strona statusu zostaje poprawiona, żeby pokazywała wszystkie dotknięte regiony. To obie Ameryki, Europa i Bliski Wschód, Azja i Pacyfik, Afryka, Arabia Saudyjska, rządowa chmura USA i usługi mobilne."
  - date: 2026-12-27
    text: "O 12:36 Blackboard podaje, że wciąż ustala, których klientów to dotyczy. Uważa, że to „wyodrębniona, niewielka grupa” klientów."
  - date: 2026-12-27
    text: "Belgijski KU Leuven otwiera dla studentów tymczasowe archiwum materiałów z kursów i nagrań wykładów."
  - date: 2026-12-27
    text: "O 13:06 Blackboard po raz pierwszy wspomina o „nieuprawnionym dostępie”. Według firmy wyłączona platforma pomogła ograniczyć szkody i załatać luki."
  - date: 2026-12-27
    text: "O 19:00 zaczyna się przywracanie dla większości klientów, najpierw systemów testowych. Blackboard spodziewa się, że wszystkie usługi wrócą w ciągu 24–36 godzin."
detect:
  - "Uważaj na fałszywe maile i SMS-y „Blackboard znowu działa”. KU Leuven ostrzega, że ani uczelnia, ani Blackboard nie poproszą o hasło czy dane przez link."
  - "Uczelnie: zachowajcie zapisy swojego systemu logowania o logowaniach do Blackboard sprzed 26 grudnia. Przydadzą się, jeśli Blackboard poinformuje, że wasze dane zostały naruszone."
check:
  - "Zanim włączysz platformę z powrotem, przeczytaj uwagi Blackboard. Część klientów musi zmienić konfigurację, zanim odzyska dostęp."
  - "Jeśli logujecie się do Blackboard przez SAML, sprawdźcie ustawienia, o które prosi firma. Aktualizacja dotycząca podpisanych asercji SAML, planowana na 31 grudnia, przychodzi z wydaniem przywracającym."
  - "Zaplanuj dzień, w którym platformy nie będzie. KU Leuven i Uniwersytet w Antwerpii przygotowały tymczasowe kopie materiałów z kursów."
  - "Uczelnie w UE: jeśli Blackboard poinformuje, że wasze dane zostały naruszone, może obowiązywać 72-godzinny termin RODO na zgłoszenie do organu nadzorczego."
unknown:
  - "Jak napastnik dostał się do środka i jakie luki łata Blackboard."
  - "Które uczelnie ucierpiały bezpośrednio i ile ich jest."
  - "Czy skopiowano dane i czyje."
  - "Kto za tym stoi. Nikt nie wskazał żadnej grupy."
jobs: [incident-responder, iam-engineer, security-administrator, third-party-risk-analyst, soc-analyst, data-protection-officer]
topics: [third-party-incidents, sso-federation, saas-security, business-continuity, data-breach-response, crisis-communications]
sources:
  - name: "Blackboard: Blackboard LMS Service Interruption - Global"
    url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
  - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
    url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
  - name: "N Globe News: Blackboard outage enters day two: company cites 'unauthorized access' for the first time, says fixes nearly done and most schools back within 24–36 hours of restoration"
    url: "https://nglobenews.com/en/article/blackboard-lms-unauthorized-access-restoration-24-36-hours-2026-12-27"
  - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
    url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
---

Blackboard to oprogramowanie do nauczania online. Szkoły i uczelnie wrzucają do niego strony kursów, materiały, zadania domowe i testy. Studenci logują się tam, często kontem swojej uczelni. Blackboard podaje, że obsługuje ponad 980 instytucji w ponad 70 krajach.

Wcześnie rano 26 grudnia Blackboard podał, że bada incydent bezpieczeństwa. Nie wyłączył tylko dotkniętej części. Na wszelki wypadek wyłączył całą platformę we wszystkich regionach. W Belgii studenci KU Leuven i Uniwersytetu w Antwerpii stracili materiały z kursów na kilka dni przed styczniowymi egzaminami.

Dzień później Blackboard po raz pierwszy wspomniał o „nieuprawnionym dostępie”. Według firmy bezpośrednio ucierpiała tylko niewielka liczba klientów. Przed włączeniem łatał luki, ale nie podał, jakie. Wydanie przywracające przyspiesza też aktualizację dotyczącą podpisanych asercji SAML. To wiadomości, którymi system logowania uczelni poręcza za użytkownika.

Przywracanie ruszyło wieczorem 27 grudnia, a część uczelni musi najpierw zmienić ustawienia. Blackboard zapowiada, że skontaktuje się z klientami, których dane ucierpiały. Dopóki nie powie więcej, główne pytania pozostają otwarte: jak napastnik wszedł, kim był i co zabrał.
