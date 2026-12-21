---
# An incident breakdown → lvlulcuma.com/en/news/incidents/fsb-centre-16-energy-attacks/
title: "FSB Centre 16: one russian spy unit, two attacks on Europe's energy"
dek: "On 14 December 2026 the UK and Poland blamed the same FSB unit for attacks on their energy sectors, and the UK sanctioned it."
type: espionage
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "In Britain, one target in the energy sector, which the government hasn't named. In Poland, at least 30 wind and solar farms and a large power and heating plant, on 29 December 2025."
sector: "Energy"
entry: "In Poland: Fortinet firewalls open to the internet, with default passwords and no multi-factor authentication, according to CERT Polska's report. In Britain: not made public."
impact: "Poland: some control devices were damaged for good, but nobody lost power. The UK says that if the attack had worked, 500,000 people could have been left without electricity in winter. Britain: the impact was limited, and the energy supply was never at risk."
timeline:
  - date: 2025-03
    text: "The attackers are already inside some Polish energy sites, CERT Polska finds later. Until July they look around, copy data and collect passwords."
  - date: 2025-12-29
    text: "They strike about 30 Polish energy sites at once. They wipe computers, load bad firmware onto controllers and lock out the staff. The lights stay on."
  - date: 2026-01
    text: "CERT Polska publishes its report on the attack. Security firms disagree about the group behind it."
  - date: 2026-06
    text: "A target in Britain's energy sector is attacked. The government briefs the heads of energy companies on how to protect their systems."
  - date: 2026-07
    text: "The UK and the EU formally blame Centre 16 for the attack on Poland. The UK's cyber agency NCSC, with 18 agencies from 12 countries, describes how the unit breaks into routers."
  - date: 2026-12-14
    text: "The UK says Centre 16 “almost certainly” carried out the June attack and puts it on the sanctions list: its assets are frozen."
  - date: 2026-12-14
    text: "Poland's Foreign Ministry says the unit very probably organized and carried out the December 2025 attacks. The Kremlin's spokesman calls the accusations “absolutely groundless”."
attack:
  - tactic: "Initial access"
    id: T1133
    name: "External Remote Services"
    text: "Got in through Fortinet FortiGate devices that worked as firewall and VPN and were open to the internet."
  - tactic: "Initial access"
    id: T1078.001
    name: "Valid Accounts: Default Accounts"
    text: "Logged in with factory passwords, on the firewalls and then on controllers, relays and other industrial devices."
  - tactic: "Impact"
    id: T1495
    name: "Firmware Corruption"
    text: "Loaded malicious firmware onto Hitachi Energy control units, which damaged them."
  - tactic: "Impact"
    id: T1485
    name: "Data Destruction"
    text: "Ran wipers, programs that erase data, on Windows computers used to watch and control the sites."
  - tactic: "Impact"
    id: T1531
    name: "Account Access Removal"
    text: "Reset Moxa devices, then changed their passwords and network addresses so the staff couldn't reach them."
detect:
  - "Alert on every login with a factory account, on firewalls and on industrial devices. After setup, nobody should use one."
  - "Watch for firmware uploads, factory resets and changed passwords outside planned maintenance."
  - "Look for VPN logins at odd hours or from new addresses. In Poland, the attackers were around for months before they struck."
  - "Treat several sites losing contact at the same moment as an attack until you know better."
check:
  - "Find every device with a factory password: firewalls, controllers, relays, serial converters, built-in FTP accounts. Change them all."
  - "Turn on multi-factor authentication for every VPN, and take management pages off the internet."
  - "Update the firmware of controllers and switch on the setting that blocks unsigned firmware. Hitachi Energy says this protection was off at the attacked sites."
  - "On routers, use SNMP version 3 only, set strong unique passwords and limit who can reach management services. Switch off Cisco Smart Install, which the unit has abused before."
  - "Keep offline copies of device settings, and practice running the site by hand."
unknown:
  - "Which British organization was attacked, how the attackers got in and how long they stayed."
  - "Whether the June attack used the same tricks as the one in Poland. The UK hasn't published technical signs."
  - "Why earlier findings differ. ESET tied the Polish attack to another russian group, Sandworm, and Dragos to a group close to it. CERT Polska's evidence pointed to the unit now named."
  - "Whether the EU will also put Centre 16 on its sanctions list."
jobs: [ot-security-engineer, ot-security-analyst, network-security-engineer, threat-intelligence-analyst, security-administrator, incident-responder]
topics: [ot-threats, ics-hardening, ot-remote-access, edge-device-hardening, password-policies, actor-attribution]
sources:
  - name: "GOV.UK: UK sanctions russian spies behind cyber-attack on Britain"
    url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
  - name: "Ministerstwo Spraw Zagranicznych: Oświadczenie MSZ ws. wrogich działań rosji w cyberprzestrzeni"
    url: "https://www.gov.pl/web/dyplomacja/oswiadczenie-msz-ws-wrogich-dzialan-rosji-w-cyberprzestrzeni"
  - name: "Government of Norway: Statement on the UK's attribution of russian cyber operations"
    url: "https://www.regjeringen.no/en/whats-new/statement-on-the-uks-attribution-of-russian-cyber-operations/id3197517/"
  - name: "SecurityWeek: Default ICS Credentials Exploited in Destructive Attack on Polish Energy Facilities"
    url: "https://www.securityweek.com/default-ics-credentials-exploited-in-destructive-attack-on-polish-energy-facilities/"
  - name: "ComplexDiscovery: UK names FSB Centre 16 in June energy-sector cyberattack and sanctions the unit"
    url: "https://complexdiscovery.com/uk-names-fsb-centre-16-in-june-energy-sector-cyberattack-and-sanctions-the-unit/"
  - name: "CyberDefence24: Polska i Wielka Brytania przypisały ataki FSB. Sojusznicy wyrażają solidarność"
    url: "https://cyberdefence24.pl/polityka-i-prawo/polska-i-wielka-brytania-przypisaly-ataki-fsb-sojusznicy-wyrazaja-solidarnosc"
---

On 14 December 2026 two governments blamed the same office of a foreign spy agency. The UK said Centre 16, a unit of russia's security service, the FSB, “almost certainly” attacked a target in Britain's energy sector in June. It called this the first known offensive cyberattack on Britain by russia. The target has no public name. Security Minister Dan Jarvis reportedly described it as small.

Poland spoke about an older attack. On 29 December 2025, attackers hit at least 30 wind and solar farms and a large power and heating plant. Poland says Centre 16 very probably organized and carried it out. The UK and the EU had already said so in July. Polish findings helped the British identify who was behind the June attack.

The Polish case shows how simple the way in can be. Each site had a Fortinet firewall open to the internet, with a default password and no second sign-in step. Behind it were more devices with factory passwords. The attackers wiped computers, broke controllers with bad firmware and locked the staff out. They went after the systems that monitor the grid, not the turbines themselves. CERT Polska says that even losing all 30 sites wouldn't have shaken the Polish grid at that moment.

What changes now? Sanctions freeze any assets the unit has in Britain, which won't stop it from hacking. The bigger effect is the public warning. Norway, Germany, the Netherlands and others backed the UK and Poland. And energy companies across Europe got a clear message: this unit looks for passwords nobody changed.
