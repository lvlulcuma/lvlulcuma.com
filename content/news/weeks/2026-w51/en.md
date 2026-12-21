---
# A weekly digest → lvlulcuma.com/en/news/2026-w51/ (the folder name is the year and ISO week number)
title: "Cash only at the pump, and hackers reading the fix-it list"
dek: "Cyberattacks hit Poland's fuel giant Orlen and the power company Tauron on the same day. The US Justice Department confirmed that one of its systems was hacked. Britain and Poland blamed one russian spy unit for attacks on their energy sectors. Plus a perfect-10 Cisco firewall flaw, a police operation against the Akira ransomware group, and hijacked updates for engine software."
date: 2026-12-21   # when this digest was published
action: "If your Cisco ASA or FTD firewall offers remote access VPN, update it now: attackers use the flaw, and there's no workaround."
stories:
  - title: "Cyberattacks hit Poland's Orlen and Tauron on the same day, and cards stop working at some gas stations"
    type: ransomware
    text:
      - "Orlen is Poland's biggest fuel company, with refineries and gas stations in several countries. On 17 December it reported a serious cyberattack. Card payments failed at some stations, and its fuel depots stopped handing out fuel. Some stations in Lithuania and Slovakia closed for a while. Planes at Warsaw's Chopin Airport waited longer to refuel. The refineries kept working. By the evening of 18 December, Orlen said all its depots were running and stations took cards again."
      - "Hours after Orlen, the power company Tauron said someone may have reached the personal data of many of its customers. Poland's digital minister, Krzysztof Gawkowski, confirmed ransomware at Orlen. His deputy, Dariusz Standerski, said Tauron's data was encrypted and the attackers demanded a ransom. Tauron hasn't commented on that. Standerski said the two attacks aren't linked. He said Orlen's was built to do damage and may point to russian services, but nobody has been formally blamed."
    notes:
      - label: "In numbers"
        text: "At one point, only 7 of Orlen's 30 gas stations in Lithuania were working. By early afternoon it was 25."
      - label: "PESEL number"
        text: "Poland's national ID number. People can lock it for free in the mObywatel app, so a bank shouldn't give anyone a loan in their name. Tauron told its customers to do this."
    why: "One attack on office and payment systems was felt at pumps in several countries within hours, even though the refineries never stopped. And Tauron sells power to about 6 million customers, so a leak there could feed scams for months."
    do: "Tauron customers: lock your PESEL number. Don't trust calls, texts or emails about the attack that ask for codes, passwords or payments. Companies: test how you'd sell and deliver with your IT switched off."
    incident: orlen-tauron-cyberattacks
    sources:
      - name: "Notes from Poland: Polish state energy firms Orlen and Tauron hit by cyberattacks"
        url: "https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/"
      - name: "Energetyka24: Atak na Orlen miał zniszczyć, w Tauronie chodziło o okup. Wiceminister wskazuje na rosję"
        url: "https://energetyka24.com/gospodarka/spolki/atak-na-orlen-mial-zniszczyc-w-tauronie-chodzilo-o-okup-wiceminister-wskazuje-na-rosje"
      - name: "Rzeczpospolita: Orlen wraca do normalnej pracy po cyberataku. Wszystkie bazy paliwowe działają"
        url: "https://energia.rp.pl/paliwa/art45660161-orlen-wraca-do-normalnej-pracy-po-cyberataku-wszystkie-bazy-paliwowe-dzialaja"
      - name: "Money.pl: Nie tylko Orlen. Tauron potwierdza cyberatak. Mówi, co powinni zrobić klienci"
        url: "https://www.money.pl/biznes/nie-tylko-orlen-tauron-potwierdza-cyberatak-jest-zalecenie-dla-klientow-7362654271232224a.html"
      - name: "Dark Reading: Hackers Hit 2 Polish Energy Companies, Cause Disruption"
        url: "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption"
  - title: "The US Justice Department confirms a hack, days after the NemesIIS flaw was fixed"
    type: breach
    text:
      - "On 16 December the US Justice Department confirmed that a cyberattack hit an old system it was about to retire, and took it offline. Forbes reported that the system sends emergency alerts to staff. The security firm Gambit found the break-in because the attackers left their own logs open on the internet. Gambit says they got in on 10 December through NemesIIS, the Microsoft web server flaw fixed two days earlier. It says they copied databases that probably hold phone numbers and text messages. The department hasn't confirmed any theft."
      - "It isn't alone. On 14 December Reuters reported that scores of federal, state and local agencies had been hacked, among them NASA and the Energy Department. On 17 December it reported that the State Department had switched off some systems after a “potential security incident”. The cause isn't known, and the department says fast patching protected its information. In many of the NemesIIS attacks, researchers see signs of ARTEX, a tool that lets AI agents do the hacking."
    notes:
      - label: "The wild part"
        text: "Once inside, the attackers read the department's own weekly vulnerability reports, Gambit says. That gave them “a ranked list of the next servers to attack”."
      - label: "ARTEX"
        text: "A free hacking framework that gives tasks to AI agents: find a target, write the attack, try again. It was removed from GitHub in October, but copies are still going around."
    why: "The attackers needed two days from the fix to the break-in. With AI tools doing the legwork, a patch that waits for next week's maintenance window can already be too late."
    do: "If you run IIS with ASP.NET, install Microsoft's December updates, restart the server and change its machine keys. Then look for signs of a break-in since 8 December. Keep vulnerability reports as secret as passwords."
    incident: us-justice-department-alert-hack
    sources:
      - name: "Cybersecurity Dive: Hackers breach DOJ emergency alert system with NemesIIS exploit"
        url: "https://www.cybersecuritydive.com/news/justice-department-cyberattack-emergency-alert-system-nemesiis/886163/"
      - name: "BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave"
        url: "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/"
      - name: "The Star (Reuters): US State Department takes some systems offline following 'potential security incident,' internal memo shows"
        url: "https://www.thestar.com.my/tech/tech-news/2026/12/18/exclusive-us-state-department-takes-some-systems-offline-following-039potential-security-incident039-internal-memo-shows"
      - name: "SecurityWeek: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks"
        url: "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/"
  - title: "Britain and Poland blame the same russian spy unit for attacks on their energy sectors"
    type: espionage
    text:
      - "On 14 December the UK said a unit of russia's security service, the FSB, “almost certainly” attacked a target in Britain's energy sector in June. The unit is called Centre 16. London calls it the first known russian offensive cyberattack on Britain. The impact was limited, and the power supply was never at risk. The UK put the unit on its sanctions list the same day. It didn't name the target."
      - "Poland's Foreign Ministry spoke out the same day. It said Centre 16 very probably organized and carried out the attacks of 29 December 2025 on Poland's energy sector. Those hit at least 30 wind and solar farms and a large power and heating plant. No one lost power. The UK says a successful attack could have left 500,000 people in Poland without electricity in the middle of winter. Moscow called the accusations groundless."
    notes:
      - label: "The many names"
        text: "Security firms have tracked Centre 16 for years without agreeing on a name. Energetic Bear, Berserk Bear, Dragonfly, Static Tundra and Ghost Blizzard are all on the UK's list of its aliases."
      - label: "Attribution"
        text: "Saying in public who is behind an attack. Governments grade how sure they are: “almost certainly” is the UK's highest step, about 95% or higher."
    why: "Both attacks aimed to break things, not to steal secrets. In Poland, the way in was simple: firewalls on the internet with default passwords and no second sign-in step."
    do: "Change every default password on firewalls, routers and industrial devices. Turn on multi-factor authentication for remote access. The UK tells energy companies to strengthen their security now."
    incident: fsb-centre-16-energy-attacks
    sources:
      - name: "GOV.UK: UK sanctions russian spies behind cyber-attack on Britain"
        url: "https://www.gov.uk/government/news/uk-sanctions-russian-spies-behind-cyber-attack-on-britain"
      - name: "Ministerstwo Spraw Zagranicznych: Oświadczenie MSZ ws. wrogich działań rosji w cyberprzestrzeni"
        url: "https://www.gov.pl/web/dyplomacja/oswiadczenie-msz-ws-wrogich-dzialan-rosji-w-cyberprzestrzeni"
      - name: "ComplexDiscovery: UK names FSB Centre 16 in June energy-sector cyberattack and sanctions the unit"
        url: "https://complexdiscovery.com/uk-names-fsb-centre-16-in-june-energy-sector-cyberattack-and-sanctions-the-unit/"
      - name: "SecurityWeek: Default ICS Credentials Exploited in Destructive Attack on Polish Energy Facilities"
        url: "https://www.securityweek.com/default-ics-credentials-exploited-in-destructive-attack-on-polish-energy-facilities/"
  - title: "A 10 out of 10 flaw in Cisco firewalls lets attackers take over the device that guards the network"
    type: vulnerability
    text:
      - "Many companies put a Cisco firewall between their network and the internet, and staff connect through it from home. On 16 December Cisco warned of a flaw in the part that handles those connections. Anyone on the internet can send it crafted web requests, with no login, and run commands with full control of the firewall. Cisco gives it the highest possible score, 10 out of 10."
      - "Attackers knew first. Cisco says it learned in November that the flaw was being used in attacks, while helping a customer with a support case. It hasn't said who is behind them or how many were hit. The odd part is that the fix was already inside updates Cisco released in September. The US cybersecurity agency CISA gave federal agencies three days to patch."
    notes:
      - label: "The head start"
        text: "Companies that installed Cisco's September updates were already protected, months before anyone told them about this flaw."
      - label: "SSL VPN"
        text: "A way to reach the office network from anywhere, through an encrypted connection to a web page on the firewall. That page has to face the internet, so attackers can reach it too."
    why: "A firewall sees all the traffic and often holds VPN passwords and keys. Whoever controls it is inside the network without touching a single computer."
    do: "Update ASA and FTD software to a fixed release. Cisco recommends the newer releases from its separate SSL VPN advisory, because they close more holes. Then check for unexplained crashes and restarts since November. The flaw is CVE-2026-131524."
    incident: cisco-asa-ftd-vpn-flaw
    sources:
      - name: "Cisco: Secure Firewall ASA and FTD Software VPN Web Server Remote Code Execution Vulnerability"
        url: "https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-asaftd-vpn-rce-r4rHZ4QV.html"
      - name: "BleepingComputer: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks"
        url: "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/"
      - name: "Canadian Centre for Cyber Security: Cisco security advisory (AV26-1273) – Update 1"
        url: "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273"
  - title: "Police in 12 countries hit Akira, one of the biggest ransomware groups"
    type: takedown
    text:
      - "Akira breaks into companies, steals their files, encrypts their systems and demands money. It appeared in 2023 and has hit more than 12,000 victims worldwide, according to the EU agency Eurojust. On 14 December police announced the first big joint operation against it, called Dystopia. On 9 December they seized or disrupted more than 300 servers and domains and took more than €3 million in cryptocurrency and other money."
      - "One person was arrested in Romania, on suspicion of renting the group the servers it hides behind. None of its leaders is reported to be in custody. US court documents describe a russia-based group led by people from Conti, an older ransomware gang. Investigators also got ahead of the group. The FBI warned more than 1,000 organizations that they could be hit, and dozens avoided having their files encrypted. Poland's cybercrime bureau took part in the operation."
    notes:
      - label: "The office job"
        text: "Akira ran like a business, investigators say. New members were vetted, given a role and paid a salary, and the ransom money paid for offices."
      - label: "Double extortion"
        text: "The attackers steal your files before they encrypt them. Then they ask for money twice over: to unlock the systems, and not to publish what they took."
    why: "Without servers and money, the group has to rebuild, and that takes time. But ransomware groups often come back under a new name, and nobody has announced a free decryption tool."
    do: "Akira often got in with stolen VPN passwords or old flaws in firewalls and backup software. Patch those first, and turn on multi-factor authentication for every VPN account. If you were hit, report it: fewer than 1 in 5 victims do."
    incident: akira-ransomware-takedown
    sources:
      - name: "US Department of Justice: U.S. and Foreign Partners Disrupt One of the World's Largest Ransomware Networks"
        url: "https://www.justice.gov/opa/pr/us-and-foreign-partners-disrupt-one-worlds-largest-ransomware-networks"
      - name: "Eurojust (via EuropaWire): Eurojust and Europol coordinate 12-country crackdown on Akira ransomware network"
        url: "https://news.europawire.eu/eurojust-and-europol-coordinate-12-country-crackdown-on-akira-ransomware-network/2026/12/16/00/23/05/194939/"
      - name: "The Hacker News: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown"
        url: "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html"
      - name: "Cybersecurity Dive: Akira ransomware group disrupted in sweeping global crackdown"
        url: "https://www.cybersecuritydive.com/news/akira-ransomware-disruption/877323/"
  - title: "Hijacked updates for engine software put password stealers on more than 1,000 computers"
    type: supply-chain
    text:
      - "DEUTZ makes engines for tractors, diggers and other heavy machines. Mechanics plug in a laptop with its SerDia program to find faults. On 14 December Microsoft described how attackers turned SerDia's update tool against its users. They broke into the hosting service behind the updates. From 2 December the tool put their scripts on more than 1,000 computers in hundreds of companies."
      - "At the next sign-in, the scripts hunted for saved passwords, browser cookies, VPN settings and cloud keys. Microsoft couldn't confirm that the files were sent out. It saw something new in the pace, though: the attackers changed their script seven times in under two hours. Microsoft thinks an AI hacking framework was at work, possibly a copy of ARTEX. It says it isn't sure which one."
    notes:
      - label: "The giveaway"
        text: "The number 9911 was everywhere: in the folder, the scripts and the address they reported to. ARTEX numbers its tasks in the same way, Microsoft says."
      - label: "Supply-chain attack"
        text: "Instead of attacking each company, attackers get into something they all trust, like a program's updates. One break-in then reaches everyone who uses it."
    why: "Update tools run by themselves and are trusted by design. And a workshop laptop often holds the keys to customers' networks and machines, not only to its own."
    do: "If you use SerDia, block its update tool until DEUTZ says it's safe. Look for files with “zz9911” in the name. If you find them, rebuild the computer and change every password and key that was on it. Reinstalling SerDia doesn't help."
    incident: deutz-serdia-update-hijack
    sources:
      - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
      - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
      - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
        url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Xbox posts your trophy for you, then suspends you for it"
  text:
    - "Finish a set of main missions in Grand Theft Auto VI and you earn an achievement with a very rude name. The game's makers picked the name, not you. Xbox then shares it with your friends by itself."
    - "Some people who saw it hit the report button. Xbox's automatic moderation read the rude words and suspended the players. On Reddit, players said they were locked out for two days with no way to appeal."
    - "On 14 December Xbox admitted that some accounts were “incorrectly suspended by our systems”. It fixed the mistake and began lifting the suspensions. A handy reminder: a robot with a report button does what it's told, not what's fair."
  sources:
    - name: "Shacknews"
      url: "https://www.shacknews.com/article/151666/xbox-ai-moderation-fail-gta-6"
    - name: "TechSpot"
      url: "https://www.techspot.com/news/114951-xbox-suspended-players-unlocking-gta-vi-achievement-containing.html"
---

This week, attackers came in through things companies trust: a firewall, an update tool, a web server that got its patch too late. The attacks on energy showed the other side: when office systems stop, pumps and payments stop too. So patch what faces the internet first, and practice working without your computers. Police showed that the other side can lose its servers as well.
