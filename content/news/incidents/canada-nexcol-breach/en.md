---
# An incident breakdown → lvlulcuma.com/en/news/incidents/canada-nexcol-breach/
title: "Canada's export permit system breached by attackers who appear to use AI tools"
dek: "On 30 November 2026, Canada said attackers who appear to use AI-enabled tools had been active on government networks for weeks and had breached NEXCOL, Global Affairs Canada's export permit system, affecting about 125,000 documents on roughly 4,600 people and organizations."
type: breach
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-30        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Global Affairs Canada, the foreign ministry, and about 4,600 people and organizations whose information was in its NEXCOL system. Other government websites, including the Canadian Armed Forces recruitment portal, were taken offline as a precaution."
sector: "Government (foreign affairs and export controls)"
entry: "Not known yet. The government says the activity appears to come from attackers using AI-enabled tools, but hasn't said which system or weakness they got in through."
impact: "About 125,000 documents with information on roughly 4,600 people and organizations affected; NEXCOL offline until 28 November; some public websites taken offline while patches went in. The government hasn't said what kind of information the documents hold."
timeline:
  - date: 2026-11-25
    text: "Global Affairs Canada becomes aware of a breach of NEXCOL, its online export permit system, after unauthorized activity is detected on government networks."
  - date: 2026-11-28
    text: "NEXCOL, taken offline while protective measures were put in place, is fully restored."
  - date: 2026-11-30
    text: "The government's Chief Information Officer says unauthorized activity has been detected on government networks over several weeks, apparently by attackers using AI-enabled tools, and that some public websites may go offline while security patches are applied."
  - date: 2026-11-30
    text: "Foreign Affairs Minister Anita Anand discloses the NEXCOL breach and directs officials to contact the affected users."
  - date: 2026-12-01
    text: "Anand says about 125,000 documents with information on roughly 4,600 people and organizations were affected, and that all of them have been contacted. Prime Minister Mark Carney says “some data” was compromised."
  - date: 2026-12-01
    text: "Defence Minister David McGuinty says several websites, including a military recruitment site, had to be closed temporarily, and that the Communications Security Establishment (CSE) is investigating with partners at home and abroad."
  - date: 2026-12-03
    text: "The Canadian Centre for Cyber Security says one department has confirmed a serious breach, NEXCOL is running as usual, and the recruitment portal was taken offline as a precaution after CSE detected suspicious activity, with no data breach found there."
detect:
  - "Watch for automated bursts: Canada's Cyber Centre says attackers increasingly use automated and AI-enabled tools to link and repeat attack steps across many targets."
  - "On portals that hold applications or permits, alert when one account or session downloads far more documents than usual."
  - "If you were notified about NEXCOL: expect phishing that uses details from your permit applications, and confirm any request through Global Affairs Canada's official contacts."
check:
  - "Patch internet-facing systems fast. Canada's government says most of the techniques and weaknesses involved are well known, but AI helps attackers find and use them more quickly."
  - "Know which public sites you can take offline quickly and safely while you patch, as Canada did."
  - "Keep logs of who reads and downloads what in systems with sensitive records, so you can tell affected people quickly. Global Affairs Canada contacted everyone affected within a week of finding the breach."
unknown:
  - "How the attackers got in and which weakness they used."
  - "What information the 125,000 documents hold. The defence minister wouldn't say whether Canadians' personal data was compromised."
  - "Who is behind it. Officials say it's hard to tell whether it's a state or a criminal group, and naming the attacker is largely up to CSE."
  - "How many departments were hit. The Cyber Centre says one has confirmed a serious breach; the defence minister said “a few” were affected."
  - "When the activity began, and what evidence points to AI-enabled tools."
jobs: [incident-responder, threat-hunter, soc-analyst, vulnerability-analyst, threat-intelligence-analyst]
topics: [ai-enabled-threats, incident-scoping, patch-management, attack-surface-management, data-breach-response]
sources:
  - name: "Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment"
    url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
  - name: "BNN Bloomberg (CTV News): More than 125,000 files compromised in Global Affairs cyberattack: Anand"
    url: "https://www.bnnbloomberg.ca/business/politics/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/"
  - name: "CTV News: Canada targeted in cyberattack, PM Carney says some data compromised"
    url: "https://www.ctvnews.ca/politics/article/canada-targeted-in-cyberattack-pm-carney-says-some-data-compromised/"
  - name: "SecurityWeek (AP): Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat"
    url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
  - name: "Help Net Security: Canada warns public websites could go offline after detecting AI-enabled cyberattack"
    url: "https://www.helpnetsecurity.com/2026/12/01/canada-ai-cyberattack-nexcol-breach/"
  - name: "The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack"
    url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
---

NEXCOL, short for New Export Controls Online, is the website Canadian companies use to apply for export and brokering permits, including for military and strategic goods. On 25 November 2026, Global Affairs Canada, the country's foreign ministry, found out that it had been breached. The discovery came from a wider alarm: unauthorized activity on government networks that, according to the government, appears to be the work of attackers using AI-enabled tools.

NEXCOL was taken offline and came back on 28 November. On 30 November the government went public. Its Chief Information Officer said the activity had gone on for several weeks and that some public websites might be taken offline while patches were applied. Foreign Affairs Minister Anita Anand disclosed the NEXCOL breach the same day, and on 1 December she said about 125,000 documents with information on roughly 4,600 people and organizations were affected. All of them were contacted. Prime Minister Mark Carney confirmed that “some data” was compromised and said such threats will grow with AI.

Other parts of the government were touched too. The Canadian Armed Forces recruitment portal went offline after the Communications Security Establishment saw suspicious activity there, though the Canadian Centre for Cyber Security said on 3 December that no data breach was found. The defence minister said “a few” departments were affected, while the Cyber Centre says only one has confirmed a serious breach so far.

The government hasn't said how the attackers got in, what the documents contain or who is behind it. Its message to everyone else is that AI isn't inventing new attacks so much as speeding up old ones: the techniques and weaknesses are mostly well known, and AI helps attackers find and use them faster.
