---
# An incident breakdown → lvlulcuma.com/en/news/incidents/us-justice-department-alert-hack/
title: "The US Justice Department hack: from a server flaw to a list of what to attack next"
dek: "The department confirmed on 16 December 2026 that an old system was hacked; researchers say attackers with AI tools copied its databases."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-16        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "The US Department of Justice: an old system it was retiring. Forbes reported that it sends emergency alerts to staff."
sector: "Government"
entry: "The department hasn't said. The security firm Gambit says it was NemesIIS (CVE-2026-142748), a flaw in Microsoft's web server platform that needs no login. Microsoft fixed it on 8 December, and Gambit dates the break-in to 10 December."
impact: "The system was taken offline, and the department reports no significant disruption. Gambit says databases were copied, and it believes they hold phone numbers and text messages. The department hasn't confirmed that data was taken."
timeline:
  - date: 2026-12-08
    text: "Microsoft fixes NemesIIS, a flaw in ASP.NET that lets one web request run code on a server. The first attacks start within hours."
  - date: 2026-12-10
    text: "Attackers run code on a Justice Department server and copy its files, according to Gambit's report."
  - date: 2026-12-10
    text: "Context: in under 13 hours, one attacker has put web shells on 81 US government servers, the security firm Infrawatch finds. It doesn't name the victims."
  - date: 2026-12-13
    text: "The alert system is offline, Forbes finds. Gambit had warned the department late that week."
  - date: 2026-12-14
    text: "Reuters reports that scores of federal, state and local agencies were hacked. It names NASA, the Energy Department and the Patent and Trademark Office."
  - date: 2026-12-16
    text: "Forbes reports the hack. The department confirms that an incident hit “a legacy system that was being decommissioned” and that it's under investigation."
  - date: 2026-12-17
    text: "Context: a memo seen by Reuters says the State Department took some systems offline after a “potential security incident”. The cause isn't known."
attack:
  - tactic: "Resource development"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "Used AI for the attack: Gambit found logs of the ARTEX framework and the instruction file for the attackers' AI model."
  - tactic: "Reconnaissance"
    id: T1595.002
    name: "Active Scanning: Vulnerability Scanning"
    text: "Scanned 5,620 of the department's public addresses, probed about 3,200 and found two vulnerable servers, Gambit says."
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Used NemesIIS to run code on a server linked to the alert system, according to Gambit."
  - tactic: "Privilege escalation"
    id: T1078.004
    name: "Valid Accounts: Cloud Accounts"
    text: "Used an administrator role in AWS GovCloud, Amazon's cloud for the US government."
  - tactic: "Collection"
    id: T1213.006
    name: "Data from Information Repositories: Databases"
    text: "Took the platform's databases and studied a list of users with hashed passwords."
detect:
  - "In IIS logs since 8 December, look for strange requests followed by new .aspx files you didn't put there."
  - "Alert when the web server process, `w3wp.exe`, starts command-line tools such as `cmd.exe`."
  - "In cloud logs, look for a server's role doing things it never did before: listing other servers, reading databases or using admin rights."
  - "Watch who opens vulnerability reports. A server account reading them is a warning sign."
check:
  - "Install Microsoft's 8 December .NET Framework update and restart the server. A separate Windows update from 10 December fixes a second flaw, CVE-2026-105519."
  - "Change the ASP.NET machine keys, even if you find nothing. A stolen key can let attackers back in after the update."
  - "Take old systems off the internet the day you decide to retire them, not when the project ends."
  - "Give each cloud server only the rights it needs. A web server shouldn't hold an administrator role."
  - "Keep vulnerability reports away from the systems they describe, and limit who can read them."
unknown:
  - "Whether data was really taken, and how much. The department hasn't confirmed any theft."
  - "Whether data on federal law enforcement staff is included. A Forbes source says so, but Reuters couldn't verify it."
  - "Whether NemesIIS was the way in. The department hasn't named a cause."
  - "Who the attackers are. No government has named anyone."
  - "Whether this server is one of the 81 that Infrawatch counted, and whether the State Department incident is related."
jobs: [incident-responder, cloud-security-engineer, vulnerability-analyst, threat-intelligence-analyst, soc-analyst, security-administrator]
topics: [patch-management, vulnerability-prioritization, ai-enabled-threats, cloud-iam, data-exfiltration, attack-surface-management]
sources:
  - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
    url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
  - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
    url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
  - name: "Forbes: Justice Department Hit In Massive AI-Powered Cyberattack Wave"
    url: "https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/"
  - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
    url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
  - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
    url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - name: "HOL: Justice Department alert system hit in NemesIIS CVE-2026-142748 wave"
    url: "https://hol.org/blog/doj-emergency-alert-system-nemesiis-breach"
  - name: "Hackaday: This Week In Security: MediaTek Wi-Fi, Dirty Wrap, NemesIIS Fallout, AI Hulud"
    url: "https://hackaday.com/2026/12/18/this-week-in-security-mediatek-wi-fi-dirty-wrap-nemesiis-fallout-ai-hulud/"
---

On 16 December 2026 the US Justice Department confirmed that a cyberattack had hit one of its systems. It called it an old system that was being retired, and said it was now offline. Forbes, which broke the story, reported that the system sends emergency alerts to the department's staff.

The attackers gave themselves away. They ran their attack with ARTEX, a framework that lets AI agents do the hacking, and left its logs open on the internet. The security firm Gambit found them and warned the department. Its report, seen by Cybersecurity Dive, describes the steps. The attackers scanned thousands of the department's public addresses and found two weak servers. On 10 December they got in through [NemesIIS](/en/news/incidents/nemesiis-iis-flaw/), a flaw Microsoft had fixed two days before.

From there they reached an administrator role in the department's government cloud and took the databases. Gambit believes these hold phone numbers and text messages. Then came the detail that should worry every security team. With admin access, the attackers could read the department's weekly vulnerability reports. They “did not need to scan the network”, Gambit wrote: the reports were a ranked list of the next servers to attack.

The case is part of a bigger wave. Infrawatch found that one campaign, probably run with ARTEX, put web shells on 81 US government servers on 9 and 10 December. On 14 December Reuters named NASA and the Energy Department among the victims. Three days later the State Department switched off some systems, without saying why. Most of these numbers come from researchers reading the attackers' own files, and no agency has confirmed them.
