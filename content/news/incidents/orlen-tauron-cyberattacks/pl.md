---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/orlen-tauron-cyberattacks/
title: "Orlen i Tauron: dwa cyberataki na polską energetykę jednego dnia"
dek: "17 grudnia 2026 roku atak zatrzymał bazy paliw Orlenu i płatności kartą, a Tauron podał, że dane jego klientów mogły zostać przejęte."
type: ransomware
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-17        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Orlen, największa firma paliwowa w Polsce: jego systemy transakcyjne, logistyczne i handlowe w Polsce, Czechach, na Litwie i Słowacji. Tauron, duża polska firma energetyczna: systemy IT dwóch spółek sprzedażowych, Tauron Sprzedaż i Tauron Sprzedaż GZE. Według rządu te dwa ataki nie są powiązane."
sector: "Energetyka: paliwa i prąd"
entry: "Jeszcze nie wiadomo. Minister cyfryzacji powiedział, że są pierwsze dane o tym, jak napastnicy dostali się do Orlenu, ale trzeba je dopiero sprawdzić."
impact: "Orlen: na części stacji nie działały płatności kartą, stanęły bazy paliw, a niektóre stacje na Litwie i Słowacji zamknięto. Rafinerie pracowały, a bazy wróciły do pracy następnego dnia. Tauron: ograniczono część funkcji IT, a dane osobowe wielu klientów mogły zostać przejęte. Tauron ma około 6 mln klientów."
timeline:
  - date: 2026-12-14
    text: "Kontekst: polskie MSZ obwinia jednostkę rosyjskiej FSB o ataki na polską energetykę z grudnia 2025 roku. Oświadczenie pojawia się trzy dni przed nowymi atakami."
  - date: 2026-12-17
    text: "Orlen informuje o poważnym cyberataku, „prawdopodobnie ze wschodu”. Na części stacji nie działają karty, bazy paliw stają, a spółka wstrzymuje handel gazem na Towarowej Giełdzie Energii."
  - date: 2026-12-17
    text: "Kilka godzin później Tauron podaje, że ktoś mógł uzyskać dostęp do danych w systemach dwóch spółek sprzedażowych. Ogranicza część funkcji IT i zaleca klientom zastrzeżenie numeru PESEL."
  - date: 2026-12-17
    text: "Premier Donald Tusk zwołuje pilne spotkanie. O 21:37 Orlen podaje, że bazy zaczynają znów wydawać paliwo."
  - date: 2026-12-18
    text: "Minister cyfryzacji Krzysztof Gawkowski potwierdza, że Orlen zaatakowano ransomware. W obu firmach pracują eksperci ABW i Centralnego Biura Zwalczania Cyberprzestępczości (CBZC)."
  - date: 2026-12-18
    text: "Wieczorem Orlen podaje, że wszystkie bazy paliw działają, a na stacjach znów można płacić kartą. Wybrane bazy pracują dłużej, by nadrobić zamówienia."
  - date: 2026-12-19
    text: "Wiceminister cyfryzacji Dariusz Standerski mówi, że ataki miały różne cele. W Tauronie zaszyfrowano dane i żądano okupu, a w Orlenie chodziło o jak największe zniszczenia."
  - date: 2026-12-21
    text: "Minister aktywów państwowych i minister koordynator służb specjalnych mają spotkać się z szefami państwowych spółek. Temat: zagrożenia dla ich systemów IT."
attack:
  - tactic: "Wpływ"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "Przedstawiciele rządu potwierdzili ransomware w Orlenie i podali, że dane w Tauronie zaszyfrowano, żądając okupu."
detect:
  - "Ani firmy, ani władze nie opublikowały jeszcze technicznych śladów tych ataków. Gdy zrobi to CERT Polska lub same spółki, poszukaj ich w swoich logach."
  - "Do tego czasu wypatruj typowych oznak przed ransomware. Ktoś wyłącza zabezpieczenia lub kopie zapasowe, pojawiają się nowe konta administratorów, z sieci wypływa dużo danych."
  - "Ustaw alert na wiele plików zmienianych lub przemianowanych w krótkim czasie. Najważniejsze jest to na serwerach plików i hostach maszyn wirtualnych."
check:
  - "Klienci Taurona: zastrzeżcie numer PESEL w aplikacji mObywatel, w banku, urzędzie gminy albo na poczcie. Tauron prosi też, by próby kradzieży tożsamości zgłaszać policji."
  - "Nie podawaj haseł, kodów autoryzacyjnych ani danych bankowych nikomu, kto kontaktuje się „z Taurona” lub „z Orlenu”. Wiadomości sprawdzaj tylko w oficjalnych kanałach firm."
  - "Jeśli hasło do konta w firmie energetycznej działa też gdzie indziej, zmień je wszędzie i włącz uwierzytelnianie dwuskładnikowe."
  - "Firmy: zdecydujcie zawczasu, które systemy odetniecie najpierw. Według rządowego źródła Money.pl Orlen sam odłączył serwery i pocztę, by atak się nie rozszerzał."
  - "Przećwiczcie sprzedaż, płatności i dostawy bez głównych systemów IT: z gotówką, papierowymi zamówieniami i listą telefonów."
  - "Trzymajcie kopie zapasowe offline i testujcie pełne odtworzenie. Systemy, które sterują zakładami i rurociągami, trzymajcie osobno od biurowego IT."
unknown:
  - "Jak napastnicy dostali się do środka i jak długo tam byli."
  - "Kto to zrobił. Orlen i minister energii wskazują na rosję. Standerski mówi, że sposób ataku może wskazywać na rosyjskie służby. Gawkowski uważa, że jest za wcześnie, by kogoś wskazywać."
  - "Czy atak na Orlen miał zniszczyć dane. Standerski mówi, że tak. Rządowe źródło powiedziało Money.pl, że nie był to atak niszczący."
  - "Ilu klientów Taurona to dotyczy i do jakich danych ktoś dotarł."
  - "Ile pieniędzy żądano od Taurona. Spółka nie potwierdziła żądania. Orlen nie podał, czy je dostał."
  - "Czy z Orlenu wyciekły dane klientów. Spółka nie potwierdziła wycieku."
jobs: [incident-responder, incident-response-manager, soc-analyst, ot-security-analyst, security-manager, risk-manager]
topics: [ransomware-response, business-continuity, backup-resilience, data-breach-response, crisis-communications, actor-attribution]
sources:
  - name: "Notes from Poland: Polish state energy firms Orlen and Tauron hit by cyberattacks"
    url: "https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/"
  - name: "Money.pl: Nie tylko Orlen. Tauron potwierdza cyberatak. Mówi, co powinni zrobić klienci"
    url: "https://www.money.pl/biznes/nie-tylko-orlen-tauron-potwierdza-cyberatak-jest-zalecenie-dla-klientow-7362654271232224a.html"
  - name: "Rzeczpospolita: Orlen wraca do normalnej pracy po cyberataku. Wszystkie bazy paliwowe działają"
    url: "https://energia.rp.pl/paliwa/art45660161-orlen-wraca-do-normalnej-pracy-po-cyberataku-wszystkie-bazy-paliwowe-dzialaja"
  - name: "Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na rosję"
    url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
  - name: "CyberDefence24: Orlen padł ofiarą ataku ransomware. Gawkowski potwierdza"
    url: "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/orlen-padl-ofiara-ataku-ransomware-gawkowski-potwierdza"
  - name: "CyberDefence24: Służby są w Orlenie i Tauronie. Wiceminister cyfryzacji: nie siejmy paniki"
    url: "https://cyberdefence24.pl/cyberbezpieczenstwo/cyberataki/sluzby-sa-w-orlenie-i-tauronie-wiceminister-cyfryzacji-nie-siejmy-paniki"
  - name: "Money.pl: Hakerzy mieli żądać okupu. Znamy kulisy ataków na Orlen i Tauron"
    url: "https://www.money.pl/gospodarka/hakerzy-mieli-zadac-okupu-znamy-kulisy-atakow-na-orlen-i-tauron-7362947312835040a.html"
  - name: "Satkurier: Cyberataki w Polsce. Co jest faktem, a co tylko medialną plotką?"
    url: "https://satkurier.pl/news/254735/cyberataki-w-polsce-co-jest-faktem-a-co-tylko-medialna-plotka.html"
  - name: "Business Insider Polska: Cyberatak na Orlen. Jest nowy komunikat"
    url: "https://businessinsider.com.pl/gielda/orlen-i-tauron-mierza-sie-z-cyberatakiem-nowe-informacje/k7cg6xq"
  - name: "Rzeczpospolita: Hakerzy, którzy zaatakowali polskie koncerny energetyczne, żądają okupu"
    url: "https://www.rp.pl/bezpieczenstwo/art45658451-hakerzy-ktorzy-zaatakowali-polskie-koncerny-energetyczne-zadaja-okupu"
  - name: "Dark Reading: Hackers Hit 2 Polish Energy Companies, Cause Disruption"
    url: "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption"
---

Orlen ma rafinerie w Polsce, Czechach i na Litwie oraz stacje w całym regionie. W czwartek, 17 grudnia 2026 roku, poinformował o poważnym cyberataku na swoje systemy. Pierwsi zauważyli to kierowcy: na części stacji przestały działać karty. Na zapleczu było gorzej. Bazy, w których tankują cysterny, przestały wydawać paliwo. W Czechach utknęły zamówienia hurtowe. Niektóre stacje na Litwie i Słowacji zamknięto, a samoloty na Lotnisku Chopina dłużej czekały na paliwo.

Same rafinerie nie stanęły. Zawiodły systemy biurowe wokół nich: sprzedaż, logistyka, handel. To wystarczy, by na stacjach zrobił się kłopot: bez nich trudno wysłać cysternę albo przyjąć płatność kartą. Bazy zaczęły wracać do pracy jeszcze tego wieczoru. W piątek wieczorem Orlen podał, że działają wszystkie, a stacje znów przyjmują karty.

Kilka godzin po Orlenie swój incydent zgłosił Tauron. Ktoś mógł dotrzeć do danych osobowych dużej liczby jego klientów. Tauron podaje, że bieżącej pracy firmy nic nie zagraża. Spółka powiadomiła Urząd Ochrony Danych Osobowych. Klientom zaleciła zastrzeżenie numeru PESEL, żeby nikt nie wziął kredytu na ich dane.

Ten sam dzień, ta sama branża: wyglądało to na jedną kampanię. Rząd mówi, że nią nie było. Wiceminister cyfryzacji Dariusz Standerski opisał dwa różne ataki. W Tauronie zaszyfrowano dane i żądano pieniędzy. Atak na Orlen był według niego złożony, precyzyjnie wymierzony i nastawiony na zniszczenie. Sposób działania może wskazywać na rosyjskie służby, mówi, ale sprawców muszą dopiero ustalić służby. Minister cyfryzacji Krzysztof Gawkowski potwierdził ransomware w Orlenie i ostrzegł, by nikogo nie obwiniać, zanim fakty nie zostaną sprawdzone.
