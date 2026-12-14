---
# An incident breakdown → lvlulcuma.com/en/news/incidents/border-systems-passport-exposure/
title: "“God mode” at the border: six countries' immigration systems left millions of passport and visa records open"
dek: "On 10 December 2026, the researcher Eaton Zveare showed at Black Hat Europe how flaws in the immigration systems of Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana let him read passport and visa records, and in some cases decide visas, without an account. The flaws are now fixed, but he found traces of intruders who got there first."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-10        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "People whose passport, visa and immigration records sit in the systems of Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana, among them heads of state, royals and business leaders, and the governments and contractors that run those systems."
sector: "Government (immigration and border control)"
entry: "Flaws in the web code of the systems' public login pages: checks on who may see what ran in the visitor's browser instead of on the server, so no account was needed. In Nigeria, an unknown actor had separately tricked the border system's AI assistant into handing over e-visa records."
impact: "In Nigeria, about 2.47 million domestic and 830,000 international passport applications, about 5 million airline passenger records and a watchlist of 1,278 people; in Ethiopia about 1.3 million e-visa applications; in Ghana up to 1.5 million visa applications; in Fiji about 24,000 visa and permit applications; in Sri Lanka about 40,000 deportation and readmission files; in Zambia passport details searchable by name. Some systems also let him approve or refuse visas. How much others copied before the fixes isn't known."
timeline:
  - date: 2026-12-10
    text: "Zveare presents “God Mode at the Border” at Black Hat Europe in London and publishes his report with redacted passport and visa images of well-known travelers. He says all the flaws are fixed and there's no active threat."
  - date: 2026-12-10
    text: "Nigeria's government confirms a large-scale breach of its migration database, AP reports."
  - date: 2026-12-11
    text: "The Nigeria Immigration Service says the cyberattack happened in 2025, during system upgrades and maintenance, and that it has fixed the flaws and added layers of security. Interior Minister Olubunmi Tunji-Ojo tells ARISE News: “It was a breach.”"
  - date: 2026-12-11
    text: "The UK government says it's urgently investigating a potential breach of British nationals' data from international databases, and Sri Lanka says it's investigating whether data was compromised."
  - date: 2026-12-11
    text: "Ghana's Cyber Security Authority says the flaws affected its former visa system, which has since been replaced."
detect:
  - "In web and API logs, look for requests to data or admin endpoints that come without a valid session, or from a session that doesn't belong to the records it asks for."
  - "Review the chat logs of any AI assistant built into an internal system for requests that pull records in bulk. That's how the earlier abuse in Nigeria showed up."
  - "Watch for changes to logos, pages and settings in admin panels that nobody on your team made. A changed agency logo was the trace of an earlier intruder in Sri Lanka."
check:
  - "Check access on the server for every request and every record. Never rely on the page in the browser to hide data or block a button: anyone can change what runs there."
  - "Keep back-office and admin login pages off the open internet, behind a VPN or a list of allowed addresses."
  - "Limit what a built-in AI assistant can fetch to what the signed-in user may see, and log what it returns."
  - "Give researchers a working way to report flaws. Zveare says he often couldn't get through to the official national CERTs and had to find other contacts."
  - "Travelers who applied online to one of these countries: be wary of messages that quote your passport details or travel plans."
unknown:
  - "Whether anyone copied the data before the fixes, and how much. Zveare warns that foreign intelligence services very likely found the same flaws."
  - "Who abused Nigeria's AI assistant and who changed the logo in Sri Lanka's system."
  - "What the 2025 attack on Nigeria's border system exposed. The immigration service hasn't said which records."
  - "Whether affected travelers will be told. Nigeria's immigration service and ministry haven't confirmed formal notifications."
  - "What the UK and Sri Lankan investigations find, and how Ethiopia, Fiji and Zambia respond."
jobs: [appsec-engineer, penetration-tester, bug-bounty-hunter, vulnerability-researcher, data-protection-officer]
topics: [authorization-design, access-control-in-code, api-security, vulnerability-disclosure, prompt-injection-defense, data-breach-response]
sources:
  - name: "The Record: Vulnerabilities in six countries’ immigration systems allow broad access to passports"
    url: "https://therecord.media/passport-systems-breached-hacked-researcher-eaton-zveare"
  - name: "ClickOnDetroit (AP): Nigeria confirms data breach after passports of royals and world leaders appear to be posted online"
    url: "https://www.clickondetroit.com/news/world/2026/12/11/nigeria-confirms-data-breach-after-passports-of-royals-and-world-leaders-appear-to-be-posted-online/"
  - name: "Innovation Village: Nigeria Immigration Service confirms 2025 cyberattack on border control systems"
    url: "https://innovation-village.com/nigeria-immigration-service-confirms-2025-cyberattack-on-border-control-systems/"
  - name: "Al Jazeera: Harry, Meghan, Altman: What we know about the global passport data exposure"
    url: "https://www.aljazeera.com/news/2026/12/12/harry-meghan-altman-what-we-know-about-the-global-passport-data-exposure"
  - name: "Gizmodo: From Bill Gates to Sam Altman, World’s Elite Had Passports Exposed Via ‘God Mode’ Access in Immigration Systems"
    url: "https://gizmodo.com/from-bill-gates-to-sam-altman-worlds-elite-had-passports-exposed-via-god-mode-access-in-immigration-systems-2000851869"
  - name: "The Next Web: Flaws in six countries’ immigration systems exposed millions of passports"
    url: "https://thenextweb.com/news/flaws-in-six-countries-immigration-systems-exposed-millions-of-passports"
  - name: "IBTimes UK: Border Security Flaws in Six Countries Exposed Passport Data of Sam Altman, Bill Gates and Prince Harry"
    url: "https://www.ibtimes.co.uk/immigration-system-security-flaws-expose-millions-records-1838012"
  - name: "Security Magazine: Passports, Visa Applications of World Leaders, Prominent Figures Exposed"
    url: "https://www.securitymagazine.com/articles/102788-passports-visa-applications-of-world-leaders-prominent-figures-exposed"
---

Immigration systems are where people apply for passports and visas and where border officers check who arrives. On 10 December 2026, at the Black Hat Europe conference in London, the US researcher Eaton Zveare showed how the systems of six countries, Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana, let him in without an account. The flaws sat in the web code of the public login pages, not on the servers: the page in the visitor's browser decided what the visitor could see, and anyone can change that page.

What he could reach depended on the country. In Nigeria it was about 2.47 million domestic and 830,000 international passport applications, about 5 million airline passenger records, a watchlist of 1,278 people and admin dashboards; in Ethiopia about 1.3 million e-visa applications, with the power to approve or refuse visas and change how long they're valid; in Ghana up to 1.5 million visa applications; in Fiji about 24,000 visa and permit applications; in Sri Lanka about 40,000 deportation and readmission files, some with fingerprints, his report says. To show the risk was real, he published redacted passport and visa images of famous travelers, among them Prince Harry and Meghan, Boris Johnson, Tony Blair, Emmanuel Macron, Narendra Modi, Bill Gates and Sam Altman. OpenAI says Altman has since replaced the passport he used on a 2023 trip to Nigeria.

He reported the flaws from late 2025 on. Fixes took from two days in Sri Lanka to about eight months in Fiji, and he often couldn't reach the official national CERTs, so he contacted contractors and other people instead. All six systems are now fixed or offline, he says. He found the flaws by hand, and warns that today's AI models could find the same kind of bugs in under a day.

Others had been there first. In Nigeria, chat logs showed that an unknown actor had manipulated the border system's AI assistant into handing over e-visa records; in Sri Lanka, an earlier intruder had changed an agency logo on the readmission platform. Nigeria's immigration service said a cyberattack hit its border control system in 2025 during upgrades and maintenance, and its interior minister said: “It was a breach. I'm not denying that.” Ghana says the flaws were in a visa system it has since replaced. The UK says it's urgently investigating a potential breach of British nationals' data, and Sri Lanka is investigating too. “There's no way that foreign intelligence services hadn't discovered this as well,” Zveare told WIRED.
