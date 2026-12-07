---
# An incident breakdown → lvlulcuma.com/en/news/incidents/woolworths-customer-data-breach/
title: "Woolworths: criminals reach a database of 14 million customer records"
dek: "On 4 December 2026, the Australian supermarket group Woolworths said cyber criminals had gained unauthorized access to its customer database, which holds about 14 million Australian member and customer records with names, dates of birth, addresses, contact details and Everyday Rewards card numbers."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-04        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Woolworths Group and its Australian customers and Everyday Rewards members. How many people are affected is still being assessed; New Zealand and business customers aren't affected, Woolworths says."
sector: "Retail (supermarkets and a loyalty program)"
entry: "Not known yet. Woolworths hasn't said how the criminals got in."
impact: "Unauthorized access to a database of about 14 million Australian member and customer records: names, dates of birth, addresses, email addresses, phone numbers and Everyday Rewards card numbers. No card or bank details, passwords, ID documents or transaction histories, Woolworths says. The Everyday Rewards app and website were restricted, and the database was taken offline."
timeline:
  - date: 2026-12-03
    text: "Woolworths detects unusual activity in its systems on Thursday night, the AAP news agency reports."
  - date: 2026-12-04
    text: "In the morning Woolworths confirms that customer information was compromised, AAP reports."
  - date: 2026-12-04
    text: "Woolworths tells the Australian stock exchange that cyber criminals accessed its customer database of about 14 million records, restricts the Everyday Rewards app and website, and notifies the Australian Cyber Security Centre and the Office of the Australian Information Commissioner."
  - date: 2026-12-04
    text: "CEO Amanda Bardwell apologizes and says the company hasn't received a ransom demand. The database stays offline."
  - date: 2026-12-06
    text: "Woolworths updates its notice: “Bank for Christmas” rewards can't be spent for now, and digital gift cards can't be viewed in the app but still work with their confirmation email."
  - date: 2026-12-07
    text: "ABC News reports that a seller on a criminal forum is offering what they say is the data of 10.3 million Woolworths customers. Woolworths learned of the listing from the ABC, and it hasn't been verified."
detect:
  - "Expect scam emails, texts and calls that quote real customer details such as names, addresses or loyalty card numbers. Woolworths names this targeted phishing as the main risk."
  - "For teams running customer databases: alert on large reads or exports, and on access from accounts, servers or places that don't normally touch the data."
  - "Once Everyday Rewards is back, check points balances for redemptions that customers didn't make."
check:
  - "Woolworths customers: the company says it will never call or message you to ask for your password or banking details. Report scams to Scamwatch, and contact IDCARE, Australia's free identity support service, if your details are misused."
  - "Keep only the customer data you really need. Dates of birth and home addresses can't be changed and help scammers for years."
  - "Prepare a way to lock down a loyalty app quickly while keeping points safe, so customers can still shop, as Woolworths did."
unknown:
  - "How the criminals got in."
  - "How many of the 14 million records belong to different people, and how many were copied. Woolworths first said data had been stolen, and its 6 December update says “exposed”."
  - "Whether the data offered for sale is real and complete."
  - "Who is behind it. No group has claimed the attack."
  - "When the Everyday Rewards app and website will be fully back."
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

Woolworths Group runs supermarkets across Australia and the Everyday Rewards loyalty program, which members use to collect points when they shop. On the night of Thursday, 3 December 2026, its systems showed unusual activity, and the next morning the company confirmed that customer information had been compromised.

On Friday, 4 December, Woolworths told the stock exchange that cyber criminals had gained unauthorized access to its customer database. The database holds about 14 million Australian member and customer records with first and last names, dates of birth, addresses, email addresses, phone numbers and Everyday Rewards card numbers. Card and bank details and passwords aren't affected, the company says, and neither are passports, driver's licenses or transaction histories. The 14 million figure counts records, not people: how many customers are affected is still being assessed. CEO Amanda Bardwell apologized, and said there had been no ransom demand.

As a precaution, Woolworths restricted access to the Everyday Rewards app and website and kept the database offline. Shopping goes on as usual and members can still collect points, but those saving their rewards with “Bank for Christmas” can't spend them for now. Woolworths notified the Australian Cyber Security Centre and the privacy regulator and is working with outside security experts.

Nobody has said how the criminals got in or who they are. On 7 December, ABC News reported that a seller on a criminal forum was offering what they claim is the data of 10.3 million customers; Woolworths hadn't known about it, and the claim hasn't been verified. The main risk for customers now is scams: messages and calls that use real names, addresses or card numbers to sound like Woolworths.
