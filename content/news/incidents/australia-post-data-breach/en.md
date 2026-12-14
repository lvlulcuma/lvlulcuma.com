---
# An incident breakdown → lvlulcuma.com/en/news/incidents/australia-post-data-breach/
title: "Australia Post: intruders reach data on 5 million customers and 335,000 staff"
dek: "On 8 December 2026, Australia Post said it had found unauthorized access to customer and staff data on 4 December: names, addresses and email addresses of about 5 million customers, and fuller personal and work details of about 335,000 current and former staff. By 14 December the data was offered for sale on a criminal forum."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-08        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "Australia Post customers, about 5 million of them, and about 335,000 current and former Australia Post staff."
sector: "Postal and parcel delivery"
entry: "Not known yet. Australia Post hasn't said how the intruders got in."
impact: "Customers: name, address and email address, Australia Post says. Staff: name, email address, phone number, address and date of birth, and in some cases salary and superannuation fund name. No bank or card details, tax file numbers or ID documents were involved, and deliveries weren't affected."
timeline:
  - date: 2026-12-04
    text: "Australia Post identifies a cyber security incident involving unauthorized access to customer and staff data."
  - date: 2026-12-08
    text: "Australia Post publishes a statement and starts notifying customers and staff. It says the incident is contained, that operations aren't affected and that it has told the Office of the Australian Information Commissioner. The ABC reports about 5 million customers and 335,000 staff affected."
  - date: 2026-12-08
    text: "Context: the same day Woolworths, breached the week before, shuts down its online shopping after spotting possible criminal activity in more of its systems."
  - date: 2026-12-09
    text: "Group CEO Paul Graham says core systems weren't affected and deliveries won't be affected over Christmas."
  - date: 2026-12-11
    text: "Australia Post starts emailing affected people it hadn't reached yet, and writing letters where it has no valid email address. It says this isn't a new incident."
  - date: 2026-12-14
    text: "The ABC reports that a seller called KrimCo is offering what it says is Australia Post's data for US$15,000 on the forum where Woolworths' data is listed, and that a sample it checked was genuine. Australia Post says it's investigating with the authorities."
detect:
  - "Customers: be wary of texts and emails about parcels, missed deliveries or fees that use your real name and address. Scammers can now make them look convincing."
  - "Staff: watch for messages that quote your date of birth, address or pension fund, and for accounts or loans opened in your name."
  - "Organizations: watch criminal forums, for example through a threat intelligence service, for listings of your data. A sample can show which system the data came from."
check:
  - "Don't click links in delivery messages. Check parcels only in the official Australia Post app or website, and confirm any request through an official phone number."
  - "Never share passwords, verification codes, or personal or bank details with someone who contacts you."
  - "Use strong, unique passwords and multi-factor authentication for important accounts, especially email and banking."
  - "Report scams to Scamwatch. IDCARE (1800 595 160) helps people whose details are misused, and Australia Post's hotline is 1800 867 025 for customers and 1800 867 019 for staff."
unknown:
  - "How the intruders got in, and which system held the data."
  - "Who is behind it. A seller called KrimCo is offering the data, but nobody has claimed the attack itself."
  - "What exactly the customer records contain. Australia Post says name, address and email only, some reports also mention phone numbers and delivery instructions, and the sale listing claims phone numbers."
  - "How the listing's 6,781,247 email addresses relate to Australia Post's count of about 5 million customers."
  - "Whether it's linked to the Woolworths breach. The data is offered on the same forum, but nobody has said the attacks are connected."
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

Australia Post delivers letters and parcels across the country. On Friday, 4 December 2026, it identified a cyber security incident involving unauthorized access to customer and staff data. It says the incident has been contained and its operations, products and services weren't affected, and on Tuesday, 8 December, it began telling the people involved.

For customers, about 5 million of them according to the ABC, the data is “limited to name, address and email only”, Australia Post says, though some reports of the customer email also mention phone numbers and delivery instructions. For about 335,000 current and former staff it's more: name, email address, phone number, address and date of birth, plus work details, in some cases salary and the name of their superannuation (pension) fund. No bank or card details, tax file numbers or ID documents such as passports or driver's licenses were involved. Australia Post has told the Office of the Australian Information Commissioner, and Group CEO Paul Graham said: “Our core systems were not impacted, so we are operating as usual.”

Australia Post wasn't alone that week. The same day Australia Post went public, Woolworths, whose customer database had been reached the week before, shut down its online shopping after spotting possible criminal activity in more of its systems. On 11 December Australia Post started emailing affected people it hadn't reached yet and writing to those without a valid email address, stressing that this wasn't a new incident.

On 14 December (Australian time) the ABC reported that a seller called KrimCo is offering what it says is Australia Post's data for US$15,000, on the same criminal forum where Woolworths' data is listed for US$100,000 to US$200,000. The listing claims 6,781,247 unique email addresses and more than 3.4 million “complete” records with names, emails and phone numbers; the ABC says a sample it checked was genuine. Australia Post says it's investigating “with the support of the authorities and external cybersecurity experts”. It hasn't said how the intruders got in.
