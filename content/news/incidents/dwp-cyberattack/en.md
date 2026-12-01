---
# An incident breakdown → lvlulcuma.com/en/news/incidents/dwp-cyberattack/
title: "The DWP cyberattack: UK benefits and pension services knocked offline"
dek: "On 27 November 2026, the UK's Department for Work and Pensions said a serious cyber incident had forced it to take nearly all its online services offline, and on 28 November it confirmed a deliberate attempt to gain unauthorized access to its systems; it says payments continue and there's no evidence personal details were taken."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-27        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "The Department for Work and Pensions (DWP), which runs UK benefits such as Universal Credit and PIP and the State Pension, and the people who use its online services"
sector: "Government (welfare and pensions)"
entry: "Not known yet. The DWP calls it “an attempt to gain unauthorised access to our systems”."
impact: "Nearly all DWP online services offline, including the Universal Credit, PIP and State Pension portals and Tell Us Once; people trying to sign in see an error message. The DWP says benefit and pension payments continue as normal, and officials have seen no evidence that personal details were taken."
timeline:
  - date: 2026-11-26
    text: "On Thursday night, the DWP detects the incident. Work and Pensions Secretary Pat McFadden says he was alerted overnight between Thursday and Friday morning."
  - date: 2026-11-27
    text: "McFadden calls it a “serious cyber incident” and says he can't yet say what caused it. Online services are taken offline as a precaution."
  - date: 2026-11-27
    text: "Downing Street says there's no evidence that a malicious actor has targeted other government departments."
  - date: 2026-11-28
    text: "The DWP confirms a deliberate attack: “an attempt to gain unauthorised access to our systems”. It says it's working with the National Cyber Security Centre and the Government Cyber Coordination Centre, and the UK's data protection regulator is in contact with the department."
  - date: 2026-11-28
    text: "Online benefits and pension services are still down on Saturday. McFadden says they'll return “as soon as possible” and that payments are cleared several days in advance, so they shouldn't be affected."
detect:
  - "If you use DWP services: the DWP says it will never message you to ask for bank details or to click on links. Treat any message about this incident that does either as a scam."
  - "The consumer group Which? advises ending any unexpected call that claims to be from the DWP or a bank, contacting the organization directly, and calling 159 to reach your bank's fraud team."
  - "For teams running public services: log who reads what in databases and portals, so that after an incident you can say whether data was taken instead of only that there's no evidence."
check:
  - "If a benefit or pension payment is missing, contact the DWP as normal during working hours. McFadden says the system makes about 2.5 million payments a day and that payments are cleared in advance."
  - "Plan how your service keeps running with its website down: how payments continue, how people reach you and how you warn them about scams. The DWP says its “well-rehearsed plans for these scenarios” were put into action at once."
  - "Decide in advance who can take public services offline and when. The DWP took its portals down as a precaution before it knew what had happened."
unknown:
  - "Who was behind the attack. Nobody has named anyone, and no group has claimed it."
  - "How the attackers got in, and how far they got."
  - "Whether any data was taken. Officials say there's no evidence personal details were compromised, but the investigation goes on."
  - "When the online services will be back. The DWP hasn't given a date."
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

The Department for Work and Pensions (DWP) runs the UK's benefits and state pensions. Its online services are how people apply for the State Pension or PIP, a disability benefit, and how Universal Credit claimants manage their claims.

On Thursday night, 26 November 2026, the department detected what it later called “an attempt to gain unauthorised access to our systems”. Work and Pensions Secretary Pat McFadden says he was alerted overnight. On Friday he called it a “serious cyber incident”, and nearly all the DWP's online services were taken offline as a precaution, from the Universal Credit, PIP and State Pension portals to Tell Us Once. On Saturday, 28 November, the DWP confirmed it was a deliberate attack.

The DWP says benefit and pension payments are still being made as normal. McFadden said payments are cleared several days in advance and that the system pays out about two and a half million payments every day. Officials say there's no evidence that personal details were compromised. The department is working with the National Cyber Security Centre and the Government Cyber Coordination Centre, and the UK's data protection regulator is in contact with it. Downing Street said there was no evidence that other departments had been targeted. Shadow work and pensions secretary Helen Whately called the attack “extremely concerning”.

Nobody has said who was behind the attack or how the attackers got in, and the services were still down on Saturday with no date for their return. The DWP warns people to watch out for scams: it will never ask for personal or financial information by text message or email, or ask people to click on links.
