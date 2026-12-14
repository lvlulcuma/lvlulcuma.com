---
# An incident breakdown → lvlulcuma.com/en/news/incidents/us-unemployment-systems-attacks/
title: "Attacks on US unemployment systems: portals offline in several states, data taken in New Jersey and South Carolina"
dek: "From 4 December 2026, attacks hit unemployment insurance systems in at least 17 US states over six days, an official told AP, and at least seven states took their portals offline. New Jersey says personal information of 112 people was compromised, and South Carolina says data on about 2,400 workers was downloaded."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-09        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "State workforce agencies that run unemployment insurance systems, at least 17 of them according to an official who spoke to AP. New Jersey and South Carolina confirmed that data was taken; Maryland and Wisconsin took their portals offline in response. Affected are people who claim benefits and workers whose employers report wages through these systems."
sector: "Government (state unemployment insurance)"
entry: "Not known yet. New Jersey saw unusual activity on its single sign-on servers. South Carolina says the vendor of its employer tax system found a new flaw that was being exploited in another state."
impact: "Unemployment portals offline in at least seven states, slowing new claims. Personal information of 112 people compromised in New Jersey; names, last four Social Security digits and one quarter's wages of about 2,400 workers downloaded in South Carolina. States also saw spikes in claims filed in dead people's names and unusual changes to claimants' email and bank details."
timeline:
  - date: 2026-12-02
    text: "In the evening, New Jersey takes its unemployment, disability and family leave insurance and workers' compensation systems offline after the state's homeland security office reports unusual activity on the labor department's single sign-on servers."
  - date: 2026-12-04
    text: "The attacks on state unemployment systems begin, according to an official who spoke to AP."
  - date: 2026-12-07
    text: "Kansas staff spot suspicious activity in its unemployment system; the next day Kansas turns off public access to its benefits website. Kansas later says it has no evidence the system was compromised."
  - date: 2026-12-09
    text: "The US Labor Department is told about the attacks at a meeting with states. In the evening its inspector general, Anthony D'Esposito, says his office is aware of cybersecurity incidents affecting state workforce agencies."
  - date: 2026-12-09
    text: "AP reports that attacks hit at least 17 states over six days and that at least seven took portals offline; that evening it finds sites down in nine states. New Jersey brings its online unemployment adjudication system back, and South Carolina patches and restores its employer tax system."
  - date: 2026-12-10
    text: "New Jersey says personal information of 112 people was compromised and that they have been notified. South Carolina says an unauthorized user downloaded data on about 2,400 workers. A Labor Department spokesperson says there's an open criminal investigation."
detect:
  - "Watch for bursts of new claims in the names of dead people and for many changes to claimants' email addresses and bank details in a short time: the fraud signs states reported."
  - "Watch single sign-on servers for unusual activity; New Jersey's alert came from there."
  - "Alert on large exports or downloads of claimant or wage records. New Jersey's defenses stopped several such attempts before it took the systems offline."
check:
  - "Claimants: use only your state's official website or phone line, check the email address and bank details on your claim, and treat calls, texts and emails about your claim with suspicion."
  - "If you were notified: freeze and monitor your credit, as New Jersey tells affected people. South Carolina says it will offer free credit monitoring."
  - "Agencies: when a vendor reports a flaw exploited at another customer, patch at once, even if it means taking the system down for a day, as South Carolina did."
  - "Agencies: confirm changes to a claimant's bank details or email address through contact details already on file before money goes out."
unknown:
  - "How the attackers got in, and whether the attacks on different states are connected."
  - "Whether and how AI was used. The official who spoke to AP called them AI attacks, but no state has described AI's role."
  - "Who is behind them."
  - "How many people's data was taken in all, and how much money went to fraudulent claims."
  - "Whether every outage on AP's list was an attack. Kansas and Pennsylvania said they had no evidence their systems were compromised."
  - "Whether payroll problems for state workers in Wyoming and Arizona, and sites the vendor CGI took down in Illinois and Iowa, are part of the same attacks. AP reported them, but it isn't clear they're related."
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

In the US, each state runs its own unemployment insurance system. People who lose their job file claims there, and employers use related systems to report wages and pay the tax that funds the benefits. That makes these systems rich in Social Security numbers, wage records and bank details.

From Friday, 4 December 2026, attacks hit these systems in at least 17 states over six days, an official who wasn't authorized to speak told AP, and at least seven states took their portals offline. On the evening of 9 December, AP found sites down in Kansas, Maryland, Missouri, New Jersey, Pennsylvania, South Carolina, South Dakota, Texas and Wisconsin, though it isn't clear that all of those outages were attacks. Maryland changed its notice from “emergency maintenance” to “a cybersecurity incident”, Wisconsin took its portal offline “to protect claimants' information” while still processing claims, and Texas said payments would continue. The official called them AI attacks, but nobody has said how AI was used.

New Jersey had already acted. On the evening of 2 December, after the state's homeland security office reported unusual activity on the labor department's single sign-on servers, it took its unemployment, disability and family leave insurance and workers' compensation systems offline. Its defenses stopped several attempts to export claimant data, it says, but personal information of 112 people was compromised, and they were told how to freeze and monitor their credit. No bank account information was exposed. In South Carolina, an unauthorized user downloaded documents from the system employers use to report wages, with the names, last four Social Security digits and one quarter's wages of about 2,400 workers. The state says the system's vendor had found a new flaw being exploited in another state, and it was patched on 9 December.

The official also described spikes in claims filed in the names of dead people and an unusual number of changes to claimants' email addresses and bank details, both signs of benefit fraud. The Labor Department's inspector general says his office is working with federal and state partners, and the department says there's an open criminal investigation. Nobody has named a suspect or said whether the attacks on different states are connected.
