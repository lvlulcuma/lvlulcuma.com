---
# An incident breakdown → lvlulcuma.com/en/news/incidents/papercut-ai-built-attacks/
title: "PaperCut NG/MF: AI-built attacks on print servers, days before the fix"
dek: "On 24 December 2026 PaperCut warned that AI-generated attack chains are hitting its print servers that face the internet."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Organizations running PaperCut NG or MF print management servers that can be reached from the internet. PaperCut hasn't said how many were attacked. Hive, Pocket, Mobility Print and Print Deploy aren't affected."
sector: "Schools, universities and offices of every kind"
entry: "Several flaws in PaperCut NG/MF, chained together and used against servers reachable from the internet. PaperCut will publish the flaws' CVE numbers with the fix."
impact: "PaperCut's list of signs includes new admin accounts, unknown plugins and edited logs on the server. It hasn't said how many servers were hit. It also says it can't assess the full impact of a compromised server."
timeline:
  - date: 2023-05-11
    text: "Context: CISA and the FBI warn that attackers, the Bl00dy ransomware gang among them, use an earlier PaperCut flaw against schools."
  - date: 2026-08-26
    text: "Context: Huntress sees attacks on another PaperCut zero-day. GreyNoise later counts at least 440 servers at 395 organizations in 48 countries."
  - date: 2026-12-10
    text: "PaperCut publishes a bulletin with eight flaws, fixed in 26.0.7 and 25.0.14. Those versions don't fix everything in the coming update."
  - date: 2026-12-24
    text: "At 16:00 AEDT (05:00 UTC) PaperCut publishes an advance notice. It warns of targeted attacks on internet-facing servers and schedules a fix."
  - date: 2026-12-28
    text: "Planned: at 23:00 UTC, PaperCut releases 26.0.8 and 25.0.15 to every customer at the same time."
attack:
  - tactic: "Resource development"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "PaperCut says the attacks are AI-generated, citing briefings from intelligence groups and Anthropic's security research lab."
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Chained several flaws against PaperCut servers that can be reached from the internet."
detect:
  - "Look for admin or user accounts you don't recognize, and for accounts that were created and then deleted."
  - "Look for scan actions or changes to site servers that nobody can explain."
  - "Check the `server/lib-ext/` folder in the PaperCut install for plugin files you didn't install."
  - "A `server.log` file that is missing, cut short or edited is a warning sign."
  - "Watch for restarts nobody can explain, and for the Application Server connecting out to unfamiliar addresses."
  - "Check what your EDR, SIEM and IDS/IPS tools saw on the PaperCut server."
check:
  - "Find out whether the server can be reached from the internet: firewall rules, port forwarding, reverse proxies, load balancers and published services."
  - "Block all inbound connections from the internet to it at the firewall, including through a reverse proxy. A reverse proxy alone isn't enough, PaperCut says."
  - "Use a VPN instead. Hiding the address or changing the port doesn't protect the server."
  - "Install 26.0.8 or 25.0.15 as soon as it's out. Version 24 and older get no fix, so plan the move to version 26."
  - "Update internal-only servers too. PaperCut says their risk is lower, “but it isn't zero”."
  - "If you find signs of a break-in, secure your backups first. Then wipe and rebuild the Application Server, and restore a backup from before the suspicious activity."
unknown:
  - "Which flaws are used. The CVE numbers come with the fix."
  - "Whether an attacker needs to log in first."
  - "How many servers were attacked, and what the attackers did next."
  - "Who the attackers are. PaperCut says it hasn't been told."
  - "What makes the attacks AI-generated. PaperCut hasn't published technical evidence."
jobs: [security-administrator, vulnerability-analyst, incident-responder, soc-analyst, network-security-engineer, threat-hunter]
topics: [patch-management, attack-surface-management, vulnerability-prioritization, ai-enabled-threats, ai-vulnerability-discovery, secure-remote-access]
sources:
  - name: "PaperCut: Advance notice: PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
    url: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
  - name: "Cloud Security Alliance: PaperCut Again: AI Exploit Chains and the Offline-Until-Patched Decision"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-papercut-second-ai-exploit-wave-20261226-c/"
---

PaperCut NG and MF manage printing across an office or a campus. They know every user who prints, and they usually link to the staff directory. Their web pages are meant for admins, but some organizations leave them reachable from the internet.

Print servers have been a target before. In 2023, attackers used a PaperCut flaw against schools, and a ransomware gang was among them. In August 2026 another zero-day hit at least 440 servers at 395 organizations, GreyNoise counted. On 10 December PaperCut fixed eight more flaws.

On 24 December PaperCut warned of a new wave. It speaks of “complex AI generated multi-step attacks” that chain several flaws. Anthropic's security researchers spotted the activity, PaperCut says. With help from Claude, they found the likely exploits and reproduced them in a lab. PaperCut thinks the timing is deliberate, to take advantage of low staffing over the holidays.

The fix comes at 23:00 UTC on 28 December, for every customer at once. PaperCut warns that bots turn a published fix into a working attack within 24 to 48 hours. So the safest step is the one it asks for now: take the server off the internet, and keep it off until it's updated.
