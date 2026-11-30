---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/dwp-cyberattack/
title: "Cyberatak na DWP: brytyjskie usługi świadczeń i emerytur wyłączone"
dek: "27 listopada 2026 roku brytyjski Departament Pracy i Emerytur podał, że poważny cyberincydent zmusił go do wyłączenia prawie wszystkich usług online, a 28 listopada potwierdził celową próbę uzyskania nieuprawnionego dostępu do swoich systemów; według departamentu wypłaty trwają, a nie ma dowodów na wyciek danych osobowych."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-27        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Departament Pracy i Emerytur (DWP), który w Wielkiej Brytanii odpowiada za świadczenia takie jak Universal Credit i PIP oraz za emeryturę państwową, i osoby korzystające z jego usług online"
sector: "Administracja publiczna (świadczenia i emerytury)"
entry: "Na razie nieznane. DWP mówi o „próbie uzyskania nieuprawnionego dostępu do naszych systemów”."
impact: "Prawie wszystkie usługi online DWP wyłączone, w tym portale Universal Credit, PIP i emerytury państwowej oraz Tell Us Once; przy próbie logowania pojawia się komunikat o błędzie. DWP zapewnia, że świadczenia i emerytury są wypłacane normalnie, a urzędnicy nie widzą dowodów na to, że dane osobowe zostały wykradzione."
timeline:
  - date: 2026-11-26
    text: "W czwartek w nocy DWP wykrywa incydent. Minister pracy i emerytur Pat McFadden mówi, że dostał informację w nocy z czwartku na piątek."
  - date: 2026-11-27
    text: "McFadden nazywa to „poważnym cyberincydentem” i mówi, że nie może jeszcze podać przyczyny. Usługi online zostają wyłączone dla bezpieczeństwa."
  - date: 2026-11-27
    text: "Downing Street podaje, że nie ma dowodów na to, by ktoś atakował inne ministerstwa."
  - date: 2026-11-28
    text: "DWP potwierdza celowy atak: „próbę uzyskania nieuprawnionego dostępu do naszych systemów”. Podaje, że współpracuje z Narodowym Centrum Cyberbezpieczeństwa i Rządowym Centrum Koordynacji Cyberbezpieczeństwa, a brytyjski organ ochrony danych jest w kontakcie z departamentem."
  - date: 2026-11-28
    text: "W sobotę usługi online świadczeń i emerytur wciąż nie działają. McFadden zapowiada, że wrócą „jak najszybciej”, i wyjaśnia, że wypłaty są zlecane z kilkudniowym wyprzedzeniem, więc nie powinny ucierpieć."
detect:
  - "Jeśli korzystasz z usług DWP: departament zapewnia, że nigdy nie wysyła wiadomości z prośbą o dane bankowe ani o kliknięcie w link. Każda wiadomość o tym incydencie, która robi jedno lub drugie, to oszustwo."
  - "Brytyjska organizacja konsumencka Which? radzi przerywać każdą niespodziewaną rozmowę rzekomo od DWP albo banku, samemu kontaktować się z instytucją i dzwonić pod 159, żeby trafić do działu banku ds. oszustw."
  - "Zespoły prowadzące usługi publiczne: logujcie, kto co odczytuje w bazach danych i na portalach, żeby po incydencie móc powiedzieć, czy dane wyciekły, a nie tylko że nie ma na to dowodów."
check:
  - "Jeśli świadczenie albo emerytura nie dotarły, skontaktuj się z DWP jak zwykle, w godzinach pracy. McFadden mówi, że system wypłaca około 2,5 mln świadczeń dziennie i że są one zlecane z wyprzedzeniem."
  - "Zaplanuj, jak twoja usługa działa bez strony internetowej: jak idą wypłaty, jak ludzie mogą się skontaktować i jak ostrzec ich przed oszustami. DWP mówi, że jego „dobrze przećwiczone plany na takie sytuacje” uruchomiono natychmiast."
  - "Ustal z góry, kto i kiedy może wyłączyć usługi publiczne. DWP wyłączył portale dla bezpieczeństwa, zanim wiedział, co się stało."
unknown:
  - "Kto stoi za atakiem. Nikt nikogo nie wskazał, a żadna grupa się nie przyznała."
  - "Jak napastnicy się dostali i jak daleko zaszli."
  - "Czy wyciekły jakieś dane. Urzędnicy mówią, że nie ma dowodów na naruszenie danych osobowych, ale dochodzenie trwa."
  - "Kiedy usługi online wrócą. DWP nie podał daty."
jobs: [incident-response-manager, incident-responder, security-manager, soc-analyst]
topics: [crisis-communications, incident-command, incident-recovery, data-breach-response, phishing-analysis]
sources:
  - name: "ITV News: DWP confirms it was targeted by cyber attack"
    url: "https://www.itv.com/news/2026-11-28/dwp-confirms-it-was-targeted-by-cyber-attack"
  - name: "BBC News (via Yahoo News): DWP confirms cyber attack forced it to take pension and benefits systems offline"
    url: "https://www.yahoo.com/news/world/articles/dwp-confirms-cyber-attack-pensions-162549293.html"
  - name: "BBC News (via Yahoo News): What we know about Department for Work and Pensions 'cyber incident'"
    url: "https://www.yahoo.com/news/world/articles/know-department-pensions-cyber-incident-101312762.html"
---

Departament Pracy i Emerytur (DWP) odpowiada w Wielkiej Brytanii za świadczenia socjalne i emerytury państwowe. Przez jego usługi online ludzie składają wnioski o emeryturę państwową albo PIP, świadczenie dla osób z niepełnosprawnościami, a odbiorcy Universal Credit załatwiają swoje sprawy.

W czwartek 26 listopada 2026 roku w nocy departament wykrył coś, co później nazwał „próbą uzyskania nieuprawnionego dostępu do naszych systemów”. Minister pracy i emerytur Pat McFadden mówi, że dostał informację w nocy. W piątek nazwał to „poważnym cyberincydentem”, a prawie wszystkie usługi online DWP wyłączono dla bezpieczeństwa, od portali Universal Credit, PIP i emerytury państwowej po Tell Us Once. W sobotę 28 listopada DWP potwierdził, że był to celowy atak.

DWP zapewnia, że świadczenia i emerytury są wypłacane normalnie. McFadden wyjaśnił, że wypłaty są zlecane z kilkudniowym wyprzedzeniem, a system wypłaca około dwóch i pół miliona świadczeń dziennie. Urzędnicy mówią, że nie ma dowodów na naruszenie danych osobowych. Departament współpracuje z Narodowym Centrum Cyberbezpieczeństwa i Rządowym Centrum Koordynacji Cyberbezpieczeństwa, a brytyjski organ ochrony danych jest z nim w kontakcie. Downing Street podało, że nie ma dowodów na ataki na inne ministerstwa. Helen Whately, ministra pracy i emerytur w gabinecie cieni, nazwała atak „bardzo niepokojącym”.

Nikt nie podał, kto stoi za atakiem ani jak napastnicy się dostali, a w sobotę usługi wciąż nie działały i nie podano daty ich powrotu. DWP ostrzega przed oszustami: nigdy nie prosi o dane osobowe ani finansowe SMS-em czy e-mailem i nie prosi o klikanie w linki.
