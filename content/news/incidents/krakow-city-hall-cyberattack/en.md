---
# An incident breakdown → lvlulcuma.com/en/news/incidents/krakow-city-hall-cyberattack/
title: "Kraków's city hall cuts itself off from the internet after a cyberattack"
dek: "After an attack on 23 and 24 December 2026, Kraków disconnected its city hall from the internet, and most services for residents stopped."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Urząd Miasta Krakowa, the city hall of Poland's second-largest city, and the residents who use its services and the mKraków app."
sector: "Local government"
entry: "Not known yet. The city calls it a cyberattack on its IT infrastructure and hasn't said how the attackers got in."
impact: "Most online services stopped, and so did documents, cash-desk payments, email and phone contact. In the mKraków app, parking payments and season tickets stopped working. So far the city has found no encrypted or mass-destroyed data, and it is checking whether personal data leaked."
timeline:
  - date: 2026-12-23
    text: "The attack begins, according to the city, which dates it to 23 and 24 December."
  - date: 2026-12-24
    text: "The city detects the incident and reports it to the authorities and CSIRT NASK. In agreement with CSIRT NASK, it cuts its infrastructure off from the internet."
  - date: 2026-12-24
    text: "Parts of the mKraków app and the Open Data portal go offline. The city starts checking whether personal data leaked."
  - date: 2026-12-27
    text: "Parts of mKraków are still down, and public transport passengers still report problems."
  - date: 2026-12-27
    text: "The city says it has found no encryption or mass destruction of data. Most systems work, but stay off as a precaution. It can't yet say when everything will be back."
  - date: 2026-12-27
    text: "The city asks residents to come to the office only for urgent matters. From 28 December, a proof of purchase is enough at a ticket check."
detect:
  - "The city hasn't published any signs of the attack that others could search for."
  - "Watch for messages that use the attack as bait: fake notices from the city about payments, fines, tickets or documents."
check:
  - "Residents: visit the city hall only for urgent matters, and follow krakow.pl and the city's Facebook page for updates."
  - "Pay for parking with another app for now, such as moBILET or SkyCash."
  - "Keep the proof of purchase for a season ticket bought in mKraków. The ticket stays valid."
  - "Be careful with calls, texts and emails that mention the attack and ask for data, codes or money."
  - "Councils: plan how you'd issue documents and take payments with the network cut off. Kraków runs its key tasks in a substitute mode, under continuity procedures."
  - "Agree with your CSIRT in advance when you'd disconnect from the internet, so the decision is quick when it counts."
unknown:
  - "How the attackers got in, and who they are."
  - "What kind of attack it was. The city has found no encryption so far, and nobody has mentioned a ransom demand."
  - "Whether residents' personal data leaked."
  - "When all services will be back."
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

Kraków's city hall handles much of residents' paperwork online: certificates, decisions, payments and email. Its mKraków app adds parking payments, the city's resident card and public transport tickets.

The city says attackers struck on 23 and 24 December. On Christmas Eve it reported the incident and cut its whole infrastructure off from the internet, in agreement with CSIRT NASK. That stopped most electronic services at once. The office also stopped issuing documents and taking payments at its cash desks. It couldn't receive email or answer the phone.

By 27 December the city said it had found no encryption and no mass destruction of data. Most of its systems still work. They're off because of the protective measures. The office runs its most important tasks in a substitute mode, has a crisis team, and works with the police and their cybercrime bureau, CBZC. Whether personal data leaked is still being checked.

Cutting the network off is a hard choice. It protects the data and stops the attack from spreading. But it also leaves residents unable to pay for parking or get a certificate. Kraków hasn't said how the attackers got in or who they are, and it couldn't yet name a date for full restoration.
