---
# An incident breakdown → lvlulcuma.com/en/news/incidents/orlen-tauron-cyberattacks/
title: "Orlen and Tauron: two cyberattacks on Polish energy companies in one day"
dek: "On 17 December 2026 an attack stopped Orlen's fuel depots and disrupted card payments, and Tauron said customers' personal data may have been taken."
type: ransomware
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-17        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Orlen, Poland's biggest fuel company: its transaction, logistics and trading systems in Poland, Czechia, Lithuania and Slovakia. Tauron, a large Polish power company: the IT systems of its two sales companies, Tauron Sprzedaż and Tauron Sprzedaż GZE. The government says the two attacks aren't linked."
sector: "Energy: fuel and electricity"
entry: "Not known yet. Poland's digital minister said there was first information about how the attackers got into Orlen, but it still had to be checked."
impact: "Orlen: card payments failed at some stations, fuel depots stopped, and some stations in Lithuania and Slovakia closed. The refineries kept working, and the depots were back the next day. Tauron: some IT functions were limited, and a large number of customers' personal data may have been taken. Tauron has about 6 million customers."
timeline:
  - date: 2026-12-14
    text: "Context: Poland's Foreign Ministry blames a unit of russia's FSB for the attacks on Polish energy sites in December 2025. The statement comes three days before the new attacks."
  - date: 2026-12-17
    text: "Orlen says it was hit by a serious cyberattack, “probably from the east”. Card payments fail at some stations, fuel depots stop, and it pauses gas trading on the Polish power exchange."
  - date: 2026-12-17
    text: "A few hours later, Tauron says someone may have accessed data in the systems of its two sales companies. It limits some IT functions and tells customers to lock their PESEL number."
  - date: 2026-12-17
    text: "Prime Minister Donald Tusk holds an emergency meeting. At 21:37 local time, Orlen says its depots are starting to hand out fuel again."
  - date: 2026-12-18
    text: "Digital minister Krzysztof Gawkowski confirms that ransomware was used against Orlen. Experts from the Internal Security Agency (ABW) and the cybercrime police (CBZC) are working at both companies."
  - date: 2026-12-18
    text: "In the evening, Orlen says all its fuel depots are working and stations take cards again. Selected depots stay open longer to catch up on orders."
  - date: 2026-12-19
    text: "Deputy digital minister Dariusz Standerski says the attacks had different goals. Tauron's data was encrypted and a ransom was demanded, he says; Orlen's attack was meant to destroy as much as possible."
  - date: 2026-12-21
    text: "The ministers for state assets and special services are due to meet the heads of state-owned companies about threats to their IT systems."
attack:
  - tactic: "Impact"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "Officials confirmed ransomware at Orlen, and said data at Tauron was encrypted and a ransom was demanded."
detect:
  - "Neither company nor the authorities have published technical signs of these attacks yet. When CERT Polska or the companies do, search your logs for them."
  - "Until then, watch for the usual signs before ransomware. Security tools or backups get switched off, new administrator accounts appear, or a lot of data leaves the network."
  - "Alert on many files being changed or renamed in a short time, above all on file servers and virtual machine hosts."
check:
  - "Tauron customers: lock your PESEL number in the mObywatel app, at a bank, a municipal office or a post office. Tauron also asks you to report attempted identity theft to the police."
  - "Don't share passwords, authorization codes or bank details with anyone who contacts you “from Tauron” or “from Orlen”. Check news only on the companies' official channels."
  - "If you used the same password for an energy account elsewhere, change it everywhere and turn on two-factor authentication."
  - "Companies: decide now which systems you'd cut off first. Orlen disconnected servers and email itself to stop the attack from spreading, a government source told Money.pl."
  - "Practice selling, paying and delivering without your main IT systems, for example with cash, paper orders and phone lists."
  - "Keep backups offline and test a full restore. Keep the systems that run plants and pipelines separate from office IT."
unknown:
  - "How the attackers got in, and how long they were inside."
  - "Who did it. Orlen and the energy minister point to russia. Standerski says the method may point to russian services. Gawkowski says it's too early to name anyone."
  - "Whether Orlen's attack was meant to destroy data. Standerski says it was. A government source told Money.pl it wasn't a destructive attack."
  - "How many Tauron customers are affected, and which of their data was reached."
  - "How much money was demanded from Tauron. The company hasn't confirmed a demand. Orlen hasn't said whether it got one."
  - "Whether any customer data was taken from Orlen. The company hasn't confirmed a leak."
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

Orlen runs refineries in Poland, Czechia and Lithuania and gas stations across the region. On Thursday, 17 December 2026, it said a serious cyberattack had hit its systems. Drivers noticed first: at some stations, card payments stopped working. Behind the scenes it was worse. The fuel depots, where tanker trucks fill up, stopped handing out fuel. Wholesale orders got stuck in Czechia. Some stations in Lithuania and Slovakia closed, and planes at Warsaw's Chopin Airport waited longer for fuel.

The refineries themselves never stopped. What failed were the office systems around them: sales, logistics and trading. That's enough to cause trouble at the pumps: without them, it's hard to send out a truck or take a card payment. The depots began working again that evening. By Friday evening, Orlen said all of them were running and stations took cards again.

A few hours after Orlen, the power company Tauron reported its own incident. Someone may have reached the personal data of a large number of its customers. Tauron says its day-to-day work isn't at risk. It informed the data protection office and told customers to lock their PESEL, the national ID number, so nobody can use it to borrow money.

Same day, same sector: it looked like one campaign. The government says it wasn't. Dariusz Standerski, the deputy digital minister, described two different attacks. At Tauron, data was encrypted and someone asked for money. At Orlen, he said, the attack was complex, precisely aimed and built to destroy. He said the method may point to russian services, but the services still have to establish who did it. Digital minister Krzysztof Gawkowski confirmed ransomware at Orlen and warned against blaming anyone before the facts are checked.
