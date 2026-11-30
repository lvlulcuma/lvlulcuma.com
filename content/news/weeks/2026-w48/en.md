---
# A weekly digest → lvlulcuma.com/en/news/2026-w48/ (the folder name is the year and ISO week number)
title: "When the guards get hacked: a password manager, spy agencies and firewall consoles"
dek: "1Password says a hacker got in through an employee's GitHub account, US spy agencies, the Treasury's financial crimes bureau and the Air Force's cloud were all reported hacked, and a suspected AI-assisted group broke into the firewall consoles of 22 organizations. Plus an attack that took UK benefits websites offline, a 13-minute break-in at the Elixir package registry and Switzerland's first confirmed AI-agent attacks."
date: 2026-11-30   # when this digest was published
action: "Install critical updates on everything reachable from the internet within 24 hours, and protect webmail, VPN and admin logins with MFA or passkeys: AI agents now find default passwords and old bugs in hours."
stories:
  - title: "1Password says a hacker got in through an employee's GitHub account"
    type: accounts
    text:
      - "1Password is a password manager: an app that keeps people's passwords in an encrypted vault. On Wednesday, 25 November, the company said an attacker had got into an employee's work account on GitHub, the service where 1Password keeps its code. It began investigating on 19 November. The attacker copied source code, pushed malicious code to backend services and used it to copy the account details of some customers: names, sign-in email addresses, account IDs and when each account was created and last used."
      - "1Password says vault contents were never reachable and that it doesn't store users' account passwords or Secret Keys, so nobody needs to change anything. It hasn't said how many customers were affected or how the GitHub account was taken over. It revoked the stolen token, replaced internal credentials that may have been exposed and warns everyone to expect phishing emails, texts and calls that mention 1Password."
    notes:
      - label: "The precaution"
        text: "The copied records included tokens from some invitation and account-recovery emails. A token works only together with an SSO sign-in or a six-digit code, so 1Password made those codes ten letters and digits long and told the few users concerned."
      - label: "CI/CD"
        text: "Continuous integration and delivery: the automated system that builds, tests and ships a company's software. The attacker reached 1Password's too. It holds powerful secrets, because whoever controls it can change what the servers run."
    why: "A password manager guards the keys to everything else. Even when vaults stay safe, a list of people who use one gives scammers a target and a believable reason to write to them."
    do: "1Password users don't need to change anything, but treat unexpected messages about invitations, account recovery or a “security incident” with suspicion. Type your password and Secret Key only into the 1Password app or on 1Password's own website."
    incident: 1password-github-breach
    sources:
      - name: "1Password: Update on a security incident involving 1Password's backend systems"
        url: "https://1password.com/blog/update-on-nov-2026-security-incident"
      - name: "SecurityWeek: 1Password Breach Exposes Customer Data, Internal Source Code"
        url: "https://www.securityweek.com/1password-breach-exposes-customer-data-internal-source-code/"
      - name: "Help Net Security: 1Password breached through hijacked employee GitHub account, customer names and emails stolen"
        url: "https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/"
      - name: "The Hacker News: 1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach"
        url: "https://thehackernews.com/2026/11/1password-hacked-customer-data-and.html"
  - title: "A run of hacks hits US spy agencies, the Treasury's financial crimes bureau and the Air Force"
    type: breach
    text:
      - "On Tuesday, 24 November, The New York Times reported that hackers had broken into an unclassified system the CIA and the Office of the Director of National Intelligence (ODNI) use to analyze public information. The National Geospatial-Intelligence Agency was reportedly affected too. Hours later, FinCEN, the Treasury bureau that collects banks' reports of suspicious financial activity, said someone had gained unauthorized access to a limited part of its systems, and took some systems offline."
      - "On Friday, 27 November, Reuters reported, citing people familiar with the matter, that hackers had also breached Cloud One, the Air Force's main cloud platform. It runs apps for personnel data, pay and logistics, and one that collects air defense radar feeds from across North America. The intrusion was found within the past month during an upgrade. No agency has said who was behind any of these attacks or what was taken, and nobody knows whether they're connected."
    notes:
      - label: "The AI question"
        text: "The New York Times reported that the intruders in the spy agencies' system may have used ARTEX, an AI hacking tool the FBI warned about on 13 November. No agency has confirmed it."
      - label: "Open-source intelligence (OSINT)"
        text: "Intelligence built from information anyone can get, such as news, social media and commercial satellite pictures. The data isn't secret, but what analysts search for can show what a spy agency is watching."
    why: "Reuters counts at least six other recent incidents across the US government besides the Air Force one, two of them at the FBI. ODNI says no critical capabilities or classified systems were disrupted, but even unclassified systems show what agencies are interested in."
    do: "Most people have nothing to do. Firms that file reports with FinCEN should read its order FIN-2026-R002, which gives some filers until 30 December for reports due from 18 November."
    sources:
      - name: "Reuters (via The Spokesman-Review): Hackers breach U.S. Air Force flagship Cloud One computing platform"
        url: "https://www.spokesman.com/stories/2026/nov/27/hackers-breach-us-air-force-flagship-cloud-one-com/"
      - name: "BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach"
        url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
      - name: "ABC News: Treasury's FinCEN says 'cybersecurity incident' includes 'unauthorized access' of some systems"
        url: "https://abcnews.com/US/treasurys-fincen-cybersecurity-incident-includes-unauthorized-access-systems/story?id=138432822"
      - name: "eSecurity Planet: CIA and ODNI Hit by Unclassified Intelligence System Breach"
        url: "https://www.esecurityplanet.com/threats/news-cia-odni-unclassified-intelligence-system-breach/"
      - name: "Investing.com (via Yahoo News): Hackers breach unclassified CIA and ODNI intelligence system, reports say"
        url: "https://www.yahoo.com/news/us/articles/hackers-breach-unclassified-cia-odni-232208321.html"
  - title: "Hackers break into the firewall consoles of 22 organizations through a bug fixed in July"
    type: vulnerability
    text:
      - "Check Point makes firewalls, and companies manage them from a Check Point Security Management Server. On Monday, 23 November, the threat intelligence firm GreyNoise said a group it calls GT13 had broken into 24 of these servers at 22 organizations in 17 countries, from the UK and Poland to South Korea and the US, between October and early November. The victims include banks, energy firms, government bodies and transport companies."
      - "The attackers used a flaw Check Point had fixed in July to get administrator access. They copied firewall databases and the internal certificate authority, made themselves a certificate and unloaded security policies, which switches off a firewall's protection. GreyNoise watched much of it through its network of sensors and suspects the group does much of its work with AI agents. It hasn't said who is behind it."
    notes:
      - label: "The clever part"
        text: "GreyNoise didn't wait for the victims to investigate. Its sensors captured the attackers' tools, more than 30 Python scripts, and files listing the victims' addresses, so it could warn them directly or through governments."
      - label: "Security Management Server"
        text: "The central console that holds every firewall's rules and sends them out. Whoever controls it can see how a network is protected, or quietly change the rules."
    why: "The console that runs the firewalls is one of the most powerful machines in a network, and this bug had a fix for months. Check Point says it isn't a new flaw and asks customers to apply the updates."
    do: "Check Point customers: install the fix for CVE-2026-16232 (sk185169) if you haven't, allow the management server only from trusted networks, and look for certificates, admins and policy changes nobody made."
    incident: check-point-gt13-campaign
    sources:
      - name: "GreyNoise: An Active Intrusion Campaign Against Check Point Security Management Servers"
        url: "https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign"
      - name: "The Hacker News: Hackers Compromise 24 Check Point Management Servers in Suspected AI-Driven Attack Campaign"
        url: "https://thehackernews.com/2026/11/hackers-compromise-24-check-point.html"
      - name: "Security Affairs: GT13: AI-Assisted Hackers Target 22 Organizations Through Check Point Servers"
        url: "https://securityaffairs.com/203946/hacking/gt13-ai-assisted-hackers-target-22-organizations-through-check-point-servers.html"
      - name: "Cybersecurity Dive: AI-enabled campaign targets Check Point Security Management servers"
        url: "https://www.cybersecuritydive.com/news/ai-enabled-campaign-targets-check-point-security-management-servers/875622/"
  - title: "A cyberattack takes UK benefits and pension websites offline"
    type: breach
    text:
      - "The Department for Work and Pensions (DWP) runs the UK's benefits and state pensions. On Thursday night, 26 November, it detected what it later called “an attempt to gain unauthorised access to our systems” and took nearly all its online services offline, including the Universal Credit, PIP (a disability benefit) and State Pension portals. Work and Pensions Secretary Pat McFadden called it a “serious cyber incident” on Friday, and on Saturday the department confirmed it was a deliberate attack."
      - "Payments carry on as normal, the DWP says: they're cleared several days in advance, and the system pays out about 2.5 million payments every day. Officials say there's no evidence that personal details were taken. The DWP is working with the National Cyber Security Centre, and Downing Street said there was no evidence that other departments were targeted. Nobody has said who was behind it or how they got in, and the services were still down over the weekend."
    notes:
      - label: "Watch out for"
        text: "The DWP says it will never ask for personal or financial details by text message or email, or ask people to click on links. The consumer group Which? advises ending any unexpected call and contacting the organization directly."
      - label: "National Cyber Security Centre (NCSC)"
        text: "The UK's national cyber security agency, part of the intelligence agency GCHQ. It helps government departments and companies respond to serious attacks."
    why: "These portals are how people apply for benefits and manage their claims. An attack on a welfare department also hands scammers a ready-made story."
    do: "If you use DWP services, don't answer messages that ask for bank details or contain links. If a payment is missing, contact the department as normal during working hours."
    incident: dwp-cyberattack
    sources:
      - name: "ITV News: DWP confirms it was targeted by cyber attack"
        url: "https://www.itv.com/news/2026-11-28/dwp-confirms-it-was-targeted-by-cyber-attack"
      - name: "BBC News (via Yahoo News): DWP confirms cyber attack forced it to take pension and benefits systems offline"
        url: "https://www.yahoo.com/news/world/articles/dwp-confirms-cyber-attack-pensions-162549293.html"
      - name: "BBC News (via Yahoo News): What we know about Department for Work and Pensions 'cyber incident'"
        url: "https://www.yahoo.com/news/world/articles/know-department-pensions-cyber-incident-101312762.html"
  - title: "Hackers break into the Elixir package registry in 13 minutes"
    type: supply-chain
    text:
      - "Hex is the package registry for the Elixir and Erlang programming languages: the place developers download ready-made code libraries from. On Monday, 23 November, between 18:16 and 18:29 UTC, an attacker sent 69 crafted requests that let them run commands on six of hex.pm's web servers, without logging in. Hex's team blocked the attacker and replaced every server with a fixed version about 15 minutes after the first request."
      - "Hex checked the packages and registry files written that evening against its records and found nothing changed. But database reads aren't logged, so the attacker may have seen email addresses, password hashes, API key hashes and 2FA secrets. Everyone was logged out. Hex says the hole dates from 2016, and that the attacker seems to have built a copy of hex.pm to practice on first."
    notes:
      - label: "In numbers"
        text: "Hex compared 23 new releases, 62 package files and 186 registry files with its logs and checksums, and compared its whole database, row by row, with a copy from two minutes before the attack. Every difference was explained."
      - label: "Package registry"
        text: "The online library developers download ready-made code from. Tools fetch packages from it automatically, so a registry that hands out tampered code can spread malware to thousands of projects at once."
    why: "Thousands of projects trust the registry automatically. This time no package was changed, but the attacker may have read the data needed to go after maintainers' accounts."
    do: "If you have a hex.pm account, change your password and set up 2FA again to get a new secret and new recovery codes. Fetch packages only from repo.hex.pm until the new Hex clients ship, then run mix local.hex --force. The bug is CVE-2026-129514."
    incident: hex-pm-registry-hack
    sources:
      - name: "Hex: Security incident on hex.pm"
        url: "https://hex.pm/blog/security-incident-on-hexpm"
      - name: "Cloud Security Alliance: Hex.pm Registry Server Compromise: When the Registry Is the Target"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hexpm-registry-server-compromise-20261125/"
      - name: "SOCRadar: Hex.pm RCE (CVE-2026-129514) Exploited in Server Attack"
        url: "https://socradar.io/blog/hex-pm-rce-cve-2026-129514-exploited/"
      - name: "Ostorlab: Hex.pm Registry RCE, Exploited in the Wild (CVE-2026-129514)"
        url: "https://blog.ostorlab.co/hexpm-registry-rce-exploited-cve-2026-129514.html"
  - title: "Switzerland confirms its first AI-agent break-ins, and Microsoft names six groups using ARTEX"
    type: espionage
    text:
      - "On Tuesday, 24 November, Switzerland's Federal Office for Cybersecurity (BACS) said it had, for the first time, received reports of attacks carried out with AI agents: programs that look for weak spots, pick tools and plan their next step by themselves. Companies and critical infrastructure operators from at least two sectors were hit, and in every case BACS knows of, the agents got in. BACS says such agents exploit default or easy-to-guess passwords and known flaws in systems reachable from the internet."
      - "The next day, Microsoft said six groups use ARTEX, an AI hacking tool released as open source in July. They include China's Salt Typhoon and Crystal Typhoon and North Korea's Onyx Sleet and Pearl Sleet. Microsoft says ARTEX adds no new tricks: it runs ordinary hacking tools at machine speed. In one campaign Microsoft recorded more than 151,000 failed sign-ins, up to 2,900 a minute."
    notes:
      - label: "The wild part"
        text: "BACS says the number of AI attack agents reachable online, such as ARTEX and CyberStrikeAI, has nearly doubled since October. ARTEX's author took the code down in October, but copies live on, and the Chinese company ThreatBook now claims it and sells an “ARTEX Pro”."
      - label: "AI agent"
        text: "An AI model connected to real tools, such as a command line or a web browser, that works toward a goal step by step without a person approving each move. In ARTEX, a “planner” agent hands tasks to “worker” agents that run the scans and attacks."
    why: "AI agents don't need clever new bugs: they find forgotten default passwords and old flaws faster than many teams patch them. Switzerland now asks for critical updates within 24 hours."
    do: "Install critical updates on internet-facing systems within 24 hours, put MFA or passkeys on webmail, VPN and other remote logins, and take systems off the internet when they don't need to be there. Watch for bursts of machine-speed requests from one source."
    incident: artex-ai-agent-attacks
    sources:
      - name: "BACS: Cyberangriffe mit KI-Agenten: Erste bestätigte Fälle in der Schweiz"
        url: "https://www.bacs.admin.ch/de/26-ki-agenten-1-de"
      - name: "Microsoft Security Blog: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse"
        url: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/"
      - name: "The Record: Microsoft: China's Salt Typhoon hackers are using Artex"
        url: "https://therecord.media/microsoft-china-salt-typhoon-using-artex-ai-tool"
      - name: "The Next Web: Switzerland confirms first AI agent cyberattacks on critical infrastructure"
        url: "https://thenextweb.com/news/switzerland-ai-agent-cyberattacks-critical-infrastructure"
      - name: "IT Magazine: BACS bestätigt erfolgreiche Hackerangriffe von KI-Agenten"
        url: "https://www.itmagazine.ch/artikel/88560/BACS_bestaetigt_erfolgreiche_Hackerangriffe_von_KI-Agenten.html"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "A news editor who had never hunted for bugs finds one with AI"
  text:
    - "Greg Otto, editor-in-chief of the news site CyberScoop, had never looked for a software vulnerability. On 23 November he described trying it with two free AI chatbots, partly while a football game was on."
    - "His target was WPIDE, a file manager and code editor plugin on more than 40,000 WordPress sites. One chatbot stopped helping; the other studied the plugin's earlier fix and found a way around it. “The bug was real. No AI slop,” he wrote."
    - "He reported it through the security firm Patchstack, the developer released a fix, and the bug now has its own number: CVE-2026-124251."
  sources:
    - name: "CyberScoop"
      url: "https://cyberscoop.com/finding-software-vulnerability-with-ai-wordpress-patchstack/"
    - name: "this week in security"
      url: "https://this.weekinsecurity.com/this-week-in-security-november-29-2026-edition/"
---

This week the targets were the guards: a password manager, the consoles that run firewalls, a registry that developers trust without looking, and systems used by spy agencies and a financial crimes watchdog. And attackers are getting faster: AI agents now find default passwords and old bugs in hours, so a fix that sits uninstalled for months, like Check Point's from July, leaves the door open.
