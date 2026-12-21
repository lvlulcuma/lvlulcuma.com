---
# An incident breakdown → lvlulcuma.com/en/news/incidents/akira-ransomware-takedown/
title: "Operation Dystopia: police take down the servers behind Akira ransomware"
dek: "On 9 December 2026 police in 12 countries took more than 300 of Akira's servers and domains; one person was arrested, but no known leader."
type: takedown
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "The Akira ransomware group and the person suspected of hosting its servers. Akira's own victims number more than 12,000 worldwide. At least 1,830 of the attacks were in the US, and more than 200 victims are Swiss companies."
sector: "Cybercrime; the victims come from every sector, including schools, hospitals and factories"
entry: "How Akira got into its victims: stolen or guessed VPN logins without multi-factor authentication, and known flaws in Cisco, Fortinet, SonicWall, Veeam and VMware products."
impact: "More than 300 servers and domains seized or disrupted, more than 750 servers copied as evidence, and over €3 million seized. One suspect was arrested in Romania. The FBI's warnings helped dozens of organizations avoid having their files encrypted."
timeline:
  - date: 2023-04
    text: "Akira appears around this time, the US Justice Department says. Court documents link it to the people behind Conti, an older ransomware gang."
  - date: 2024-04
    text: "Swiss federal prosecutors open a case after Akira attacks on companies in Switzerland."
  - date: 2025-11
    text: "Investigators start warning organizations that Akira is already targeting them, before their files are encrypted."
  - date: 2026-10
    text: "Swiss investigators identify a person suspected of supplying and running Akira's servers, and extend their case to him."
  - date: 2026-12-09
    text: "Action day. Police in 12 countries seize or disrupt the servers and domains. The suspect is arrested during a search in Romania."
  - date: 2026-12-10
    text: "A court in Bucharest orders that the suspect be held for now."
  - date: 2026-12-14
    text: "Europol, the US Justice Department and the Swiss police announce the operation. The FBI calls it Operation Dystopia."
attack:
  - tactic: "Initial access"
    id: T1078
    name: "Valid Accounts"
    text: "Logged in to VPNs with stolen passwords, often where there was no multi-factor authentication."
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Used known flaws in firewalls, VPNs and backup servers that hadn't been updated."
  - tactic: "Credential access"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Tried a few common passwords on many accounts."
  - tactic: "Command and control"
    id: T1219
    name: "Remote Access Tools"
    text: "Kept access with ordinary remote support programs such as AnyDesk."
  - tactic: "Command and control"
    id: T1572
    name: "Protocol Tunneling"
    text: "Hid connections inside tunnels made with Ngrok and Cloudflare Tunnel."
  - tactic: "Exfiltration"
    id: T1048
    name: "Exfiltration Over Alternative Protocol"
    text: "Copied files out with RClone and WinSCP, tools that administrators use too."
  - tactic: "Impact"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "Encrypted Windows computers and the servers that run virtual machines (VMware ESXi, and Nutanix in 2025)."
  - tactic: "Impact"
    id: T1657
    name: "Financial Theft"
    text: "Demanded cryptocurrency for unlocking the systems and for not publishing the stolen files."
detect:
  - "Look for RClone, WinSCP, AnyDesk, Ngrok and Cloudflare Tunnel on computers where nobody should use them."
  - "Alert on many failed VPN logins that try the same password on different accounts."
  - "Watch logins to the systems that manage virtual machines (ESXi, Hyper-V, Nutanix). Akira sometimes encrypted a network in under an hour."
  - "Treat a large upload at night from a file server as an emergency. The theft comes before the encryption."
check:
  - "Turn on multi-factor authentication for every VPN, remote access and webmail account."
  - "Update the products Akira used: SonicWall (CVE-2024-40766), Cisco ASA and FTD (CVE-2023-20269, CVE-2020-3259) and Veeam Backup & Replication (CVE-2024-40711, CVE-2023-27532)."
  - "Keep backups where a stolen admin account can't delete them, and test restoring them."
  - "If the police or a national cyber center warns you, act the same day. More than 1,650 victims were notified in this operation."
  - "If you were hit, report it and keep the encrypted files. No free decryption tool has been announced, so don't trust “Akira decryptors” from unknown websites."
unknown:
  - "Whether Akira will come back. Ransomware groups often return under a new name."
  - "Who the leaders are. None is reported in custody, and Swiss police say the attackers themselves haven't been identified yet."
  - "How much the group earned. The FBI speaks of about $400 million from US victims alone. Eurojust puts worldwide losses at more than €355 million."
  - "Whether the seized servers hold keys that could unlock victims' files. Nobody has said."
jobs: [cybercrime-investigator, incident-responder, threat-intelligence-analyst, soc-analyst, threat-hunter, incident-response-manager]
topics: [cybercrime-disruption, ransomware-response, ransomware-analysis, mfa-conditional-access, backup-resilience, data-exfiltration]
sources:
  - name: "US Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks"
    url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
  - name: "Eurojust (via EuropaWire): Eurojust and Europol coordinate 12-country crackdown on Akira ransomware network"
    url: "https://news.europawire.eu/eurojust-and-europol-coordinate-12-country-crackdown-on-akira-ransomware-network/2026/12/16/00/23/05/194939/"
  - name: "fedpol: Cybercrime: international operation against the 'AKIRA' group, with Switzerland playing a key role"
    url: "https://www.fedpol.admin.ch/en/newnsb/vnIhx6VzSTtZ"
  - name: "The Hacker News: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown"
    url: "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html"
  - name: "Cybersecurity Dive: Akira ransomware group disrupted in sweeping global crackdown"
    url: "https://www.cybersecuritydive.com/news/akira-ransomware-disruption/877323/"
  - name: "SOCRadar: Operation Dystopia: Akira Takedown Hits 300+ Servers and Domains"
    url: "https://socradar.io/blog/operation-dystopia-akira-ransomware-takedown/"
---

Akira is one of the most active ransomware groups in the world. It breaks into a company, copies its files, encrypts its systems and asks for cryptocurrency. If the victim doesn't pay, it threatens to publish what it stole. Investigators count more than 12,000 victims since 2023, from school districts to hospitals and factories.

On 9 December 2026 police in 12 countries moved at the same time. Europol calls it the first broadly coordinated action against Akira. They seized or disrupted more than 300 servers and domains and copied more than 750 servers. They also took over €3 million. In Romania they arrested a 25-year-old Ukrainian citizen. He's suspected of “bulletproof” hosting: renting out servers and ignoring complaints about what they're used for. He hasn't been convicted of anything. Poland took part too, through its cybercrime bureau and prosecutors in Zielona Góra.

The case files show how such a group works. Eurojust says it looked like a business, with checks on new members, fixed roles and salaries. US court documents describe a russia-based group led by former leaders of Conti. They also allege that the bosses paid bribes to keep members out of the army.

The quiet part of the operation may matter most. Since November 2025, investigators had been warning companies that Akira was about to strike. The FBI alone reached more than 1,000, and dozens avoided having their files encrypted. The servers can be replaced in time. Until then, the best defense hasn't changed: a second sign-in step on the VPN, updated firewalls and backups nobody can delete.
