---
# An incident breakdown → lvlulcuma.com/en/news/incidents/artex-ai-agent-attacks/
title: "ARTEX in the wild: Switzerland's first AI-agent break-ins and the state hackers using the tool"
dek: "On 24 November 2026, Switzerland's Federal Office for Cybersecurity confirmed the country's first successful attacks carried out with AI agents, and on 25 November Microsoft said six groups, including China's Salt Typhoon and North Korea's Onyx Sleet, use ARTEX, an open-source AI framework that runs ordinary hacking tools at machine speed."
type: espionage
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-24        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Companies and critical infrastructure operators in Switzerland from at least two sectors, which BACS hasn't named, and the targets of six groups Microsoft tracks"
sector: "Several, including critical infrastructure. The FBI has described ARTEX attacks on government, defense, healthcare, financial and technology targets."
entry: "Default or easy-to-guess passwords and known flaws in internet-facing systems, BACS says. Microsoft describes password spraying, web application exploits and secrets found in public code."
impact: "In every Swiss case known to BACS, the attackers got into the victims' IT systems. Microsoft recorded one ARTEX campaign making more than 151,000 failed sign-ins, up to 2,900 a minute."
timeline:
  - date: 2026-07
    text: "Context: a GitHub user called Autumn-27 publishes ARTEX as open source, with a Chinese-language interface, Microsoft says."
  - date: 2026-10
    text: "The original developer removes ARTEX's source code, but copies stay in circulation."
  - date: 2026-11
    text: "The Chinese company ThreatBook claims ownership of ARTEX and starts selling access to “ARTEX Pro”, according to Microsoft."
  - date: 2026-11-13
    text: "Context: the FBI warns that several groups have used ARTEX since at least August, some reaching privileged access in under three hours."
  - date: 2026-11-24
    text: "BACS publishes the first confirmed cases of attacks with AI agents in Switzerland and six recommendations, including installing critical updates on internet-facing systems within 24 hours."
  - date: 2026-11-25
    text: "Microsoft names six groups that use ARTEX, Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon, and publishes how to detect it."
  - date: 2026-11-26
    text: "BACS director Florian Schütz tells the Swiss broadcaster SRF of five confirmed cases, three of them at critical infrastructure operators, with attackers getting in four times, The Next Web reports."
attack:
  - tactic: "Reconnaissance"
    id: T1595
    name: "Active Scanning"
    text: "Scans ports and services and enumerates DNS names and web paths, with hundreds of requests at a time."
  - tactic: "Reconnaissance"
    id: T1593.003
    name: "Search Open Websites/Domains: Code Repositories"
    text: "Searches public code repositories for leaked secrets."
  - tactic: "Credential access"
    id: T1110.003
    name: "Brute Force: Password Spraying"
    text: "Tries weak passwords across many accounts. In one Storm-0940 campaign, Microsoft recorded more than 151,000 failed sign-ins."
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Exploits known CVEs and web flaws such as SQL injection, authentication bypasses and file uploads."
  - tactic: "Persistence"
    id: T1505.003
    name: "Server Software Component: Web Shell"
    text: "Uploads web shells, often short-lived ones with incrementing names."
  - tactic: "Persistence"
    id: T1098.001
    name: "Account Manipulation: Additional Cloud Credentials"
    text: "Adds credentials to cloud applications to keep access."
  - tactic: "Privilege escalation"
    id: T1098.003
    name: "Account Manipulation: Additional Cloud Roles"
    text: "Assigns privileged roles to accounts or applications it controls."
  - tactic: "Credential access"
    id: T1555.006
    name: "Credentials from Password Stores: Cloud Secrets Management Stores"
    text: "Reads keys from cloud secret stores."
detect:
  - "Bursts of machine-speed activity and unusually large volumes of traffic from one source: Microsoft calls behavior “the most reliable and durable signal of ARTEX activity”."
  - "The default user agents `artex-enrich/*` (a quick request to each new web page that reads only its title) and `norma/*` (the agents' web-fetch tool). Microsoft says they change often."
  - "Web server processes such as `w3wp.exe`, `php-fpm`, `httpd`, `apache2` or Java servers starting `sh`, `bash`, `cmd.exe` or PowerShell; new script files in web or upload folders; short-lived web shells with incrementing names."
  - "Rapid reads of `/etc/shadow`, `.env` and key files, and outbound requests to webhook or file-sharing services."
check:
  - "Install critical updates on systems reachable from the internet as soon as possible, and within 24 hours at the latest, as BACS asks."
  - "Protect webmail, VPN and every other internal service reachable from the internet with MFA or passkeys. Block legacy authentication and use account lockout against password spraying."
  - "Expose as little as possible: take systems off the internet when they don't need to be there, or allow only known countries or addresses."
  - "Put a web application firewall in prevention mode with rate limits in front of web apps, and turn on secret scanning and push protection for your code."
  - "Give users and apps only the rights they need, watch for changes in behavior and data volume, test yourself with regular penetration tests, and plant decoys and honeytokens."
unknown:
  - "Which Swiss companies were hit, in which sectors, and with which tools. BACS named ARTEX and CyberStrikeAI only as examples of attack agents reachable online."
  - "How many Swiss attacks succeeded. BACS said every case it knew of did; its director later spoke of four successes in five cases."
  - "Who was behind the Swiss attacks."
  - "Whether ARTEX was used against the CIA, ODNI and NGA, as The New York Times reported. No agency has confirmed it."
jobs: [soc-analyst, detection-engineer, threat-intelligence-analyst, threat-hunter, security-administrator]
topics: [ai-enabled-threats, attack-surface-management, patch-management, mfa-conditional-access, behavioral-detections]
sources:
  - name: "BACS: Cyberangriffe mit KI-Agenten: Erste bestätigte Fälle in der Schweiz"
    url: "https://www.bacs.admin.ch/de/26-ki-agenten-1-de"
  - name: "Microsoft Security Blog: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse"
    url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
  - name: "The Record: Microsoft: China's Salt Typhoon hackers are using Artex"
    url: "https://therecord.media/microsoft-china-salt-typhoon-using-artex-ai-tool"
  - name: "The Next Web: Switzerland confirms first AI agent cyberattacks on critical infrastructure"
    url: "https://thenextweb.com/news/switzerland-ai-agent-cyberattacks-critical-infrastructure"
  - name: "The Next Web: Microsoft says China's Salt Typhoon and North Korean hackers now use ARTEX"
    url: "https://thenextweb.com/news/microsoft-artex-salt-typhoon-north-korea-state-hackers"
  - name: "IT Magazine: BACS bestätigt erfolgreiche Hackerangriffe von KI-Agenten"
    url: "https://www.itmagazine.ch/artikel/88560/BACS_bestaetigt_erfolgreiche_Hackerangriffe_von_KI-Agenten.html"
  - name: "BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach"
    url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
---

An AI agent is an AI model connected to real tools, such as a command line or a web browser, that works toward a goal step by step without a person approving each move. ARTEX is one built for attacking: Microsoft describes it as an AI-driven penetration testing platform, where a “planner” agent breaks a target into tasks, “worker” agents with a real shell run scans, exploits and password attacks with ordinary tools such as nmap, sqlmap, hydra and Metasploit, and a “reporter” agent writes up each finding. It can run on almost any large language model, including ones with their safety training stripped out. A GitHub user published it as open source in July 2026, and copies have spread since.

On 24 November 2026, Switzerland's Federal Office for Cybersecurity (BACS) said it had received the country's first reports of attacks carried out with AI agents. Companies and critical infrastructure operators from at least two sectors were hit, and in every case BACS knew of, the agents got into the victims' systems. BACS says such agents exploit default or easy-to-guess passwords and known flaws in internet-facing systems, need only a fraction of the time a person would to find them, and that the number of attack agents reachable online, such as ARTEX and CyberStrikeAI, has nearly doubled since October. Two days later its director told the broadcaster SRF there were five confirmed cases, three at critical infrastructure operators.

On 25 November, Microsoft named six groups it has seen using ARTEX, some state-sponsored and some after money: Storm-0940, Storm-3358, North Korea's Onyx Sleet and Pearl Sleet, and China's Crystal Typhoon and Salt Typhoon. In one Storm-0940 campaign it recorded more than 151,000 failed sign-ins, peaking at 2,900 a minute. “ARTEX does not introduce new attack techniques; it uses common, pre-existing penetration testing tools and techniques,” Microsoft writes. What it adds is speed and stamina, which is why both BACS and Microsoft put the basics first: fast patching, MFA, less exposure, and watching for behavior that no person could produce.
