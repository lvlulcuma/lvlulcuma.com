---
# An incident breakdown → lvlulcuma.com/en/news/incidents/blackboard-lms-shutdown/
title: "Blackboard: one break-in, and a learning platform switched off worldwide"
dek: "On 26 December 2026 Blackboard took its learning platform offline in every region after unauthorized access hit some of its customers."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-26        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Blackboard and the schools and universities that use its learning platform, Blackboard LMS. Blackboard says only an isolated group of customers was hit directly, and it hasn't named them."
sector: "Education"
entry: "Not known yet. Blackboard speaks of unauthorized access and of vulnerabilities it is fixing, but hasn't said what they were."
impact: "Blackboard LMS was offline in every region for more than a day and a half before restoration began. Students lost their course pages and materials, in Europe right before January exams. Blackboard hasn't said whether any data was taken."
timeline:
  - date: 2026-12-26
    text: "At 04:47 Eastern Time, Blackboard says it is investigating a security incident. As a precaution, it takes Blackboard LMS offline."
  - date: 2026-12-26
    text: "At 16:48 its status page is corrected to list every affected region. They are the Americas, Europe and the Middle East, Asia Pacific, Africa, Saudi Arabia, the US government cloud and mobile services."
  - date: 2026-12-27
    text: "At 12:36 Blackboard says it is still identifying the affected customers. It believes they are “an isolated subset” of its customers."
  - date: 2026-12-27
    text: "KU Leuven in Belgium opens a temporary archive of course materials and lecture recordings for its students."
  - date: 2026-12-27
    text: "At 13:06 Blackboard mentions “unauthorized access” for the first time. Keeping the platform offline helped it limit the damage and fix vulnerabilities, it says."
  - date: 2026-12-27
    text: "At 19:00 restoration begins for most customers, test systems first. Blackboard expects all services back over 24 to 36 hours."
detect:
  - "Watch for fake “Blackboard is back” emails and texts. KU Leuven warns that neither it nor Blackboard will ask for a password or details through a link."
  - "Schools: keep your login system's records of Blackboard sign-ins from before 26 December. They will help if Blackboard tells you your data was reached."
check:
  - "Read Blackboard's notes before you switch back on. Some customers must change their configuration before access returns."
  - "If you sign in to Blackboard through SAML, check the settings it asks for. Its update on signed SAML assertions, planned for 31 December, comes with the restoration release."
  - "Plan for the day the platform is gone. KU Leuven and the University of Antwerp set up temporary copies of course materials."
  - "Schools in the EU: if Blackboard says your data was reached, GDPR's 72-hour deadline for telling the regulator may apply."
unknown:
  - "How the attacker got in, and which vulnerabilities Blackboard is fixing."
  - "Which schools were hit directly, and how many."
  - "Whether data was copied, and whose."
  - "Who is behind it. Nobody has named a group."
jobs: [incident-responder, iam-engineer, security-administrator, third-party-risk-analyst, soc-analyst, data-protection-officer]
topics: [third-party-incidents, sso-federation, saas-security, business-continuity, data-breach-response, crisis-communications]
sources:
  - name: "Blackboard: Blackboard LMS Service Interruption - Global"
    url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
  - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
    url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
  - name: "N Globe News: Blackboard outage enters day two: company cites 'unauthorized access' for the first time, says fixes nearly done and most schools back within 24–36 hours of restoration"
    url: "https://nglobenews.com/en/article/blackboard-lms-unauthorized-access-restoration-24-36-hours-2026-12-27"
  - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
    url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
---

Blackboard is software for teaching online. Schools put course pages, readings, homework and tests on it. Students log in, often with their school's own account. Blackboard says it serves more than 980 institutions in over 70 countries.

Early on 26 December, Blackboard said it was investigating a security incident. It didn't switch off only the affected part. It took the whole platform offline, in every region, as a precaution. In Belgium, students at KU Leuven and the University of Antwerp lost their course materials days before January exams.

A day later Blackboard first spoke of “unauthorized access”. It says only a limited number of customers were hit directly. It was fixing vulnerabilities before turning the platform back on, but it hasn't said what they were. Its restoration release also brings forward an update on signed SAML assertions. Those are the messages a school's login system sends to vouch for a user.

Restoration began on the evening of 27 December, and some schools must change their settings first. Blackboard says it will contact customers whose information was affected. Until it says more, the main questions stay open: how the attacker got in, who it was, and what they took.
