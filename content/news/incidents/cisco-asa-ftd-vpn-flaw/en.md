---
# An incident breakdown → lvlulcuma.com/en/news/incidents/cisco-asa-ftd-vpn-flaw/
title: "CVE-2026-131524: the Cisco firewall flaw attackers knew about before customers did"
dek: "Cisco revealed the 10 out of 10 flaw on 16 December 2026, a month after it learned of attacks and three months after the fix."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-16        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Organizations with Cisco Secure Firewall ASA or FTD devices that accept remote access VPN connections (SSL VPN, or IKEv2 with client services). Cisco hasn't said who was attacked. Its Firewall Management Center isn't affected."
sector: "Any organization that uses these firewalls"
entry: "CVE-2026-131524, a memory bug (heap buffer overflow) in the firewall's VPN web server. Crafted web requests from the internet, with no login, let an attacker run code as root, the account with full control."
impact: "Full control of the firewall, or a crash that cuts off the network. Cisco confirms real attacks, but gives no number of victims."
timeline:
  - date: 2026-09
    text: "Cisco releases security “hardening” updates for its firewalls. The fix for this flaw is inside, but Cisco doesn't announce the flaw."
  - date: 2026-11
    text: "Cisco's security team learns that attackers are using the flaw. It turns up during a customer's support case."
  - date: 2026-12-16
    text: "Cisco publishes the flaw with a score of 10.0 and says there's no workaround. The same day it publishes a second advisory about other SSL VPN flaws."
  - date: 2026-12-16
    text: "CISA adds the flaw to its catalog of exploited bugs and gives US federal agencies until 19 December to fix it. Canada's cyber center publishes the list of safe versions."
attack:
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Attackers send crafted web requests to the firewall's VPN page on the internet. No password is needed."
detect:
  - "Cisco hasn't published any signs of attack for this flaw. So look for strange behavior of the firewall itself."
  - "Check for crashes, restarts and switches to the backup unit since early November that nobody can explain."
  - "Look for new local accounts, access rules or VPN profiles, logging that was turned off, and gaps in the logs."
  - "Alert when the firewall itself opens connections to computers inside your network or to unknown addresses on the internet."
  - "Compare VPN sessions with sign-ins. A session without a matching sign-in needs an explanation."
check:
  - "See whether you're exposed. On ASA, look in the settings for `webvpn` with an `enable` line, or for `crypto ikev2 enable` with `client-services`. On FTD, look for a remote access VPN policy."
  - "Update ASA to at least 9.16.4.103, 9.18.4.94, 9.20.4.49, 9.22.3.26, 9.23.1.47 or 9.24.1.26, depending on your version line."
  - "Update FTD to at least 7.0.10, 7.2.12, 7.4.8, 7.6.6, 7.7.13, 10.0.2 or 10.1.0."
  - "Better still, take the newer releases from Cisco's SSL VPN advisory of the same day. They also close the other flaws. Cisco's Software Checker shows the right one for your device."
  - "If you can't update yet, consider switching off remote access VPN on internet-facing interfaces. It isn't an official workaround, and it cuts off remote staff."
  - "If you suspect a break-in, save the evidence first and open a case with Cisco. Then update, reset the device to factory settings and rebuild the configuration from a clean copy."
  - "After a break-in, change every secret the firewall knew: local passwords, VPN keys, certificates, and the accounts it uses to reach your directory."
unknown:
  - "Who is behind the attacks, and when they really began. Cisco says only when it found out."
  - "How many firewalls were taken over, and what the attackers did next."
  - "Whether Cisco knew it was fixing this flaw in September. BleepingComputer says that isn't clear."
  - "How many exposed firewalls still run old versions."
jobs: [network-security-engineer, vulnerability-analyst, security-administrator, incident-responder, soc-analyst, forensics-analyst]
topics: [edge-device-hardening, edge-device-incidents, patch-management, secure-remote-access, ngfw-operations, exploitation-trends]
sources:
  - name: "Cisco: Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability"
    url: "https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html"
  - name: "Canadian Centre for Cyber Security: Cisco security advisory (AV26-1273) – Update 1"
    url: "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273"
  - name: "CISA: Known Exploited Vulnerabilities Catalog"
    url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
  - name: "BleepingComputer: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks"
    url: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
  - name: "ThreatDefence: Cisco ASA CVE-2026-131524 VPN RCE: Patching and Hunting"
    url: "https://threatdefence.com/article/cisco-asa-ftd-cve-2026-131524-vpn-rce-patching-hunting"
  - name: "KBY Technologies: Cisco ASA FTD CVE-2026-131524: Exploited 10.0 VPN Flaw"
    url: "https://www.kbytechnologies.com/news-security/cisco-asa-ftd-cve-2026-131524-vpn-web-server-rce-exploited-cisa-19-december"
---

A firewall stands between a company's network and the internet and decides what gets through. Cisco's ASA and FTD models often do a second job: they let staff connect from home over a VPN. For that, they run a small web server that faces the internet. CVE-2026-131524 is a bug in that web server. It handles a piece of memory badly, so a specially built request can make it run the attacker's code.

The code runs as root, with full control of the device, and no password is needed. That's why the flaw gets 10 out of 10. The attacker can change the rules, read what passes through, or use the firewall as a step into the network. If the attack goes wrong, the device may crash instead, and the network goes down with it.

The order of events is unusual. The fix went out in September 2026, inside a package of general “hardening” updates. In November, while helping a customer, Cisco found that attackers were already using the flaw. It told everyone on 16 December. Whoever installed the September updates was protected without knowing it. Whoever put them off had no idea how much was at stake.

There's one more catch. The September versions fix this flaw, but not the other VPN flaws Cisco published the same day. So Cisco recommends going straight to the newest releases. Nobody has said who the attackers are, and there's no list of signs to search for. That makes the firewall's own oddities, such as a restart nobody can explain, the best clue you have.
