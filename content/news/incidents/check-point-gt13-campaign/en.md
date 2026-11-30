---
# An incident breakdown → lvlulcuma.com/en/news/incidents/check-point-gt13-campaign/
title: "GT13 and Check Point: how a suspected AI-assisted group took over firewall consoles at 22 organizations"
dek: "On 23 November 2026, GreyNoise said an unknown group it calls GT13 had used a Check Point flaw patched in July to take over 24 Security Management Servers at 22 organizations in 17 countries, copying firewall databases and certificate authorities and unloading security policies."
type: vulnerability
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-23        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "At least 22 organizations in 17 countries: the UK, Ireland, France, the Netherlands, Greece, Germany, Austria, Bulgaria, Poland, India, Thailand, Vietnam, South Korea, Hong Kong, China, Australia and the US. GreyNoise hasn't named them."
sector: "Financial services, energy, government, transportation, mining, engineering and manufacturing"
entry: "A Rejetto HFS file server taken over through CVE-2026-61500 served as a base. On Check Point Security Management Servers, the group ran a script for CVE-2026-16232, an authentication bypass Check Point patched in July. GreyNoise couldn't tell exactly when or how the group first got into those servers."
impact: "Firewall databases and internal certificate authorities copied, an attacker-made certificate issued, and security policies unloaded, which switches off a firewall's protection. GreyNoise expects the campaign is still going."
timeline:
  - date: 2026-07
    text: "Check Point discloses and patches CVE-2026-16232 (sk185169), with a further update in September, Cybersecurity Dive reports."
  - date: 2026-10-02
    text: "The attackers forge an administrator session on a Rejetto HFS file server through CVE-2026-61500. It's the start of the activity GreyNoise traced."
  - date: 2026-10-05
    text: "They add hooks to the HFS server and their own SSH key to the root account's authorized_keys file."
  - date: 2026-10-20
    text: "They set up an upload server, install Nmap and Chisel, and open a Chisel reverse proxy into a victim's network."
  - date: 2026-10-20
    text: "From a host at that victim, a script for CVE-2026-16232 starts more than 100 tasks on several management servers until 26 October: copying the firewall database and internal certificate authority, minting a certificate called pivot.p12 and unloading security policies."
  - date: 2026-10-21
    text: "Broad port scans and exploit attempts against the first victim's other systems."
  - date: 2026-10-26
    text: "A bulk certificate task goes to 24 compromised servers at once, at the first victim and 21 other organizations. It fails on all of them."
  - date: 2026-11-02
    text: "The attackers add an nftables rule that drops IPv4 packets with IP options. It's the last activity GreyNoise saw."
  - date: 2026-11-23
    text: "GreyNoise publishes its report with indicators, after warning victims directly or through government partners and national CERTs."
  - date: 2026-11-25
    text: "Check Point tells The Hacker News the campaign “does not represent a new vulnerability or exploitation technique” and asks customers to apply the available updates."
attack:
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Took over an internet-facing Rejetto HFS server through CVE-2026-61500, and used CVE-2026-16232 on Check Point management servers. GreyNoise also lists ten other known flaws the group used or tried."
  - tactic: "Persistence"
    id: T1098.004
    name: "Account Manipulation: SSH Authorized Keys"
    text: "Added their own SSH key to the root account's `authorized_keys` on the HFS server."
  - tactic: "Command and control"
    id: T1090
    name: "Proxy"
    text: "Ran a Chisel reverse proxy to reach into a victim's network, and worked from ExpressVPN addresses and hacked Check Point devices."
  - tactic: "Discovery"
    id: T1046
    name: "Network Service Discovery"
    text: "Scanned victims' networks with Nmap."
  - tactic: "Credential access"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Python scripts tried default, weak and victim-themed passwords on login portals and SSH."
  - tactic: "Credential access"
    id: T1649
    name: "Steal or Forge Authentication Certificates"
    text: "Copied internal certificate authorities and minted a certificate named `pivot.p12`."
  - tactic: "Defense impairment"
    id: T1686
    name: "Disable or Modify System Firewall"
    text: "Used management tasks to unload security policies, which switches off a firewall's protection."
detect:
  - "On Check Point management servers, look for management tasks or scripts nobody scheduled, exports of the firewall database or internal certificate authority, new certificates such as `pivot.p12`, and policies unloaded without a planned change."
  - "Check `/root/.ssh/authorized_keys` on internet-facing Linux servers for keys nobody added, and `/etc/ld.so.preload` for an entry such as `/usr/lib/.libproc.so`, which GreyNoise saw in an error message and says may point to an implant."
  - "Look for Chisel tunnels and Nmap scans from servers that shouldn't run them, and for connections to management interfaces from ExpressVPN addresses (AS206092)."
  - "Search logs for the domain `newpayapp.com` and its subdomains and for the user agent `Mozilla/5.0 (X11; Linux x86_64) research`. GreyNoise has published the full list of IP addresses."
check:
  - "Install Check Point's fix for CVE-2026-16232 (sk185169) and follow its hardening guidance: allow the Security Management Server only from trusted networks and IP addresses."
  - "Take file-sharing tools such as Rejetto HFS off the internet, or patch them: the group's base was an HFS server hit through CVE-2026-61500."
  - "Replace default and weak passwords on VPN portals and SSH logins, since the group sprayed them."
  - "If you may be affected, treat the internal certificate authority as stolen: replace it and the certificates it issued, and check the policies installed on every gateway."
unknown:
  - "Who GT13 is. GreyNoise doesn't link it to any known group, country or motive, and says a domain registered with a Vietnamese address may be a coincidence."
  - "Exactly how and when the group first got into each victim's management server."
  - "How much AI did. GreyNoise suspects LLMs and agentic tools handled much of the scanning, exploitation and tool writing, but it also saw a person at the keyboard."
  - "Whether the campaign goes on. GreyNoise lost sight of it around 2 November and thinks it continues."
  - "What the attackers did with the copied firewall databases and certificates."
jobs: [network-security-engineer, threat-hunter, incident-responder, vulnerability-analyst, threat-intelligence-analyst]
topics: [firewall-rule-management, edge-device-incidents, patch-management, ai-enabled-threats, pki-incident-response]
sources:
  - name: "GreyNoise: An Active Intrusion Campaign Against Check Point Security Management Servers"
    url: "https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign"
  - name: "The Hacker News: Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign"
    url: "https://thehackernews.com/2026/11/hackers-compromise-24-check-point.html"
  - name: "Security Affairs: GT13: AI-Assisted Hackers Target 22 Organizations Through Check Point Servers"
    url: "https://securityaffairs.com/203946/hacking/gt13-ai-assisted-hackers-target-22-organizations-through-check-point-servers.html"
  - name: "Cybersecurity Dive: AI-enabled campaign targets Check Point Security Management servers"
    url: "https://www.cybersecuritydive.com/news/ai-enabled-campaign-targets-check-point-security-management-servers/875622/"
---

Check Point makes firewalls. Companies don't set up each firewall by hand: they manage them all from a Check Point Security Management Server, which holds the rules and certificates and sends them to the firewalls. Control of that server means control of what the firewalls let through.

On 23 November 2026, the threat intelligence firm GreyNoise said a group it calls GT13 (“GreyNoise Threat 13”) had broken into 24 of these servers, belonging to at least 22 organizations in 17 countries, in sectors from finance and energy to government and mining. GreyNoise confirmed activity from 17 October to 2 November, and its timeline starts earlier, on 2 October. Its network of sensors, which attracts scanning and attacks, captured more than 1,400 network sessions, 800 command lines and 1,200 files from the group, including more than 30 Python scripts and files that listed the victims' addresses. GreyNoise used those lists to warn the victims, directly or through governments and national CERTs.

The group first took over a Rejetto HFS file server through CVE-2026-61500 and used it as a base, adding its own SSH key and installing Nmap and the tunneling tool Chisel. From inside a victim's network, a script for CVE-2026-16232, an authentication bypass Check Point patched in July, launched more than 100 tasks on management servers. They copied firewall databases and internal certificate authorities, minted a certificate called pivot.p12 and unloaded security policies. The attackers also sprayed default and weak passwords and used or tried ten other known flaws. They worked from ExpressVPN addresses and from hacked Check Point devices.

GreyNoise suspects GT13 runs “a mature AI-enabled offensive apparatus”: it believes the group used LLMs and AI agents for scanning, exploitation and writing tools, though people were also at the keyboard. It hasn't linked GT13 to any known group or country. Check Point says this isn't a new flaw or technique and asks customers to install the available updates and restrict access to their management servers.
