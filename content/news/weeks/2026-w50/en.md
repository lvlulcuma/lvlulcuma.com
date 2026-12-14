---
# A weekly digest → lvlulcuma.com/en/news/2026-w50/ (the folder name is the year and ISO week number)
title: "One request to own a web server, and “god mode” at the border"
dek: "Attackers hit thousands of Microsoft IIS servers through NemesIIS, a flaw fixed on Patch Tuesday, HashiCorp says intruders stole secrets from its build systems and then got into its HCP Terraform cloud, and attacks knocked unemployment websites offline in several US states. Plus passports of royals and CEOs exposed by flaws in six countries' border systems, data on 5 million Australia Post customers, and police shutting down the Chaos ransomware gang."
date: 2026-12-14   # when this digest was published
action: "Install the 8 December .NET Framework update on every Windows server running IIS with ASP.NET and restart it; if one was online and unpatched, check it for intruders and change its machine keys."
stories:
  - title: "One web request takes over Microsoft IIS servers, and attackers hit thousands within days"
    type: vulnerability
    text:
      - "IIS is Microsoft's web server, and ASP.NET is the framework many Windows websites and business apps are built on. On Tuesday, 8 December, Microsoft fixed NemesIIS, a flaw in how ASP.NET on the older .NET Framework compiles pages: one crafted web request, with no login, lets an attacker run code on the server. Adam Kues of Searchlight Cyber found it with the help of OpenAI's models and reported it on 2 December. Searchlight says even a default IIS install with ASP.NET can be attacked."
      - "Attacks began within hours of the fix, late on 8 December, and were widespread by the next day. By 12 December the security firm Huntress had seen attackers hit at least 3,395 servers at about 3,066 organizations. On nearly a third of them the attackers went further: they installed cryptominers and web shells, added hidden admin accounts and stole stored credentials and the servers' machine keys. On 12 December Huntress saw ransomware on a few servers, mostly old Windows Server 2012 R2, which gets no fix."
    notes:
      - label: "In numbers"
        text: "A Shodan search by the researcher Kevin Beaumont found more than 3.5 million IIS servers on the internet. He called NemesIIS “the first real and impactful AI assisted security vulnerability”."
      - label: "Machine key"
        text: "A pair of secret keys an ASP.NET site uses to sign and encrypt data it hands to browsers. With a stolen key, an attacker can forge data the server trusts and run code again, even after the patch."
    why: "IIS runs a large share of company and government websites, and attackers turned the fix into an attack within hours. The update closes the hole but doesn't remove an attacker who is already inside, and stolen machine keys keep working after it."
    do: "Install the 8 December .NET Framework update and restart the server (restarting IIS isn't enough), plus Microsoft's 10 December emergency fix for a second exploited IIS flaw, CVE-2026-105519. If a server was online and unpatched, treat it as compromised: look for new admin accounts and scheduled tasks, then change its machine keys and stored passwords. NemesIIS is CVE-2026-142748."
    incident: nemesiis-iis-flaw
    sources:
      - name: "Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET"
        url: "https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet"
      - name: "Cisco Talos: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)"
        url: "https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/"
      - name: "BleepingComputer: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks"
        url: "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks"
      - name: "Tenable: CVE-2026-142748 (NemesIIS): Frequently Asked Questions About Remote Code Execution in Microsoft IIS and ASP.NET Framework"
        url: "https://www.tenable.com/blog/cve-2026-142748-nemesiis-faq-remote-code-execution-in-microsoft-iis-asp-net-framework"
      - name: "Dark Reading: NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys"
        url: "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys"
  - title: "Intruders steal secrets from HashiCorp's build systems, then get into its HCP Terraform cloud"
    type: supply-chain
    text:
      - "HashiCorp, owned by IBM, makes Terraform and Vault, tools many companies use to build their cloud infrastructure and guard its secrets. On Monday, 7 December, it said it had found possibly malicious activity in its continuous integration (CI) systems on 5 December and limited new software releases. The security firm Aikido found that two of HashiCorp's GitHub bot accounts had pushed branches to 12 of its code repositories, with build jobs that sent the build systems' secrets to the attackers. Aikido says they appear to include credentials for publishing and signing releases."
      - "HashiCorp says it found no sign that its release signing key was stolen or that any published release was changed. But on Wednesday, 9 December, it said there had also been unauthorized access inside HCP Terraform, its hosted Terraform service, and switched the whole service off. A “small subset” of customers was affected and told directly, and on 11 December the service was still down. HashiCorp hasn't said how the intruders got in or whether the two break-ins are connected. Self-managed products aren't affected."
    notes:
      - label: "The disguise"
        text: "The rogue commits named their author as “Vault Automation” with an ibm.com address, but they weren't signed, and most of the branches were deleted within minutes, Aikido says."
      - label: "Release signing"
        text: "A software maker signs each release with a secret key, so your computer can check it really came from them. Whoever holds that key or the service that uses it can make a fake update pass the check."
    why: "Terraform and Vault sit at the heart of many companies' clouds. Stolen publishing and signing credentials could let attackers ship a fake update that looks genuine, so HashiCorp tells customers not to take new versions automatically for now."
    do: "Pin your Terraform providers with lock files, get HashiCorp software only from official channels, and pause automatic upgrades of Terraform, its providers and other HashiCorp tools until the investigation ends, as HashiCorp advises. HCP Terraform customers: list the cloud credentials and tokens stored there so you can change them quickly, and watch your cloud audit logs."
    incident: hashicorp-ci-breach
    sources:
      - name: "HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)"
        url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844"
      - name: "Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk"
        url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
      - name: "Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access"
        url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
      - name: "BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services"
        url: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
      - name: "Techzine: HashiCorp suspends cloud services following cyberattack"
        url: "https://www.techzine.eu/news/security/146488/hashicorp-suspends-cloud-services-following-cyberattack/"
  - title: "Attacks on US unemployment systems take websites offline in several states"
    type: breach
    text:
      - "Each US state runs its own unemployment insurance system, where people who lose their jobs claim benefits. From Friday, 4 December, attacks hit these systems in at least 17 states over six days, an official told the AP news agency, and at least seven states took their portals offline. The official called them AI attacks, but nobody has said how AI was used. On Wednesday evening, 9 December, AP found sites down in nine states, among them Kansas, Maryland, New Jersey, Texas and Wisconsin, though it isn't clear that every outage was an attack."
      - "New Jersey says it took its unemployment and related systems offline on 2 December after unusual activity on its single sign-on servers. Its defenses stopped several attempts to export claimant data, but personal information of 112 people was compromised. In South Carolina, someone downloaded the names, last four Social Security digits and quarterly wages of about 2,400 workers from a system employers use to report wages. The Labor Department says there's an open criminal investigation; nobody has said who is behind the attacks."
    notes:
      - label: "The fraud signs"
        text: "States saw spikes in claims filed in the names of dead people and an unusual number of changes to claimants' email addresses and bank details, the official told AP. Change the bank details, and the benefit goes to someone else."
      - label: "Single sign-on (SSO)"
        text: "One login that opens several connected systems. It saves people from juggling passwords, but it makes the login servers a prize: whoever gets past them can reach everything behind them."
    why: "Unemployment benefits are a lifeline for people who just lost their job, and these systems hold Social Security numbers and bank details. Taking portals offline protects the data, but it slows down help for people who need it."
    do: "If you claim unemployment benefits in the US, use only your state's official website or phone line, and check that the email address and bank details on your claim haven't changed. New Jersey tells affected people how to freeze and monitor their credit."
    incident: us-unemployment-systems-attacks
    sources:
      - name: "New Jersey Department of Labor: Directed by Governor Sherrill, New Jersey Department of Labor Proactively Protects Workers and Families after Systems Incident"
        url: "https://www.nj.gov/labor/lwdhome/press/2026/20261210_cybersecurity_incident.shtml"
      - name: "ABC News (AP): AI attacks hit at least 17 states’ unemployment systems and 7 take portals offline, AP source says"
        url: "https://abcnews.com/US/wireStory/ai-attacks-hit-17-states-unemployment-systems-7-138804384"
      - name: "CBS News: Suspected AI cyberattacks hit multiple state unemployment websites"
        url: "https://www.cbsnews.com/news/outages-hit-multiple-state-unemployment-websites/"
      - name: "WYFF (AP): Cyberattack exposed data on about 2,400 South Carolina workers, agency says"
        url: "https://www.wyff4.com/article/cyberattack-south-carolina-dew-website/74675273"
      - name: "Nextgov/FCW: State unemployment websites hit by AI-driven cyberattacks"
        url: "https://www.nextgov.com/cybersecurity/2026/12/state-unemployment-websites-hit-ai-driven-cyberattacks/417703/"
  - title: "A researcher finds “god mode” in six countries' border systems, exposing millions of passport and visa records"
    type: breach
    text:
      - "On Thursday, 10 December, at the Black Hat Europe conference in London, the US researcher Eaton Zveare showed how flaws in the immigration systems of Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana let him in without an account. The flaws were in the web code of the systems' login pages. Depending on the country, he could read passport and visa applications, approve or refuse visas and see watchlists. To show it was real, he published redacted passport and visa images of famous travelers, among them Prince Harry, Bill Gates and Sam Altman."
      - "He reported the flaws from late 2025 on, and says all of them are now fixed. Nigeria's immigration service said a cyberattack had hit its border control system in 2025, during upgrades and maintenance, and its interior minister told ARISE News: “It was a breach.” Zveare also found signs that others got there first: someone had tricked an AI assistant in Nigeria's border system into handing over visa records, and an intruder had defaced Sri Lanka's deportation system. The UK government says it's urgently investigating a potential breach of British nationals' data."
    notes:
      - label: "The wild part"
        text: "Bill Gates' passport data turned up in three of the six countries' systems. OpenAI says Sam Altman has since replaced the passport he used on a 2023 trip to Nigeria."
      - label: "Broken access control"
        text: "When a system doesn't properly check who may see or change what. Here the checks ran in the web page in the visitor's own browser, which anyone can change, instead of on the server."
    why: "Passport scans, travel plans and watchlists are exactly what spies and fraudsters want, and they can't be changed like a password. Zveare warns that foreign intelligence services had very likely found the same holes."
    do: "If you applied for a visa or passport online with one of these six countries, expect phishing that uses your real travel details. Anyone building such systems: check every request on the server, never only in the browser, and keep admin pages off the open internet."
    incident: border-systems-passport-exposure
    sources:
      - name: "The Record: Vulnerabilities in six countries’ immigration systems allow broad access to passports"
        url: "https://therecord.media/passport-systems-breached-hacked-researcher-eaton-zveare"
      - name: "ClickOnDetroit (AP): Nigeria confirms data breach after passports of royals and world leaders appear to be posted online"
        url: "https://www.clickondetroit.com/news/world/2026/12/11/nigeria-confirms-data-breach-after-passports-of-royals-and-world-leaders-appear-to-be-posted-online/"
      - name: "Gizmodo: From Bill Gates to Sam Altman, World’s Elite Had Passports Exposed Via ‘God Mode’ Access in Immigration Systems"
        url: "https://gizmodo.com/from-bill-gates-to-sam-altman-worlds-elite-had-passports-exposed-via-god-mode-access-in-immigration-systems-2000851869"
      - name: "Innovation Village: Nigeria Immigration Service confirms 2025 cyberattack on border control systems"
        url: "https://innovation-village.com/nigeria-immigration-service-confirms-2025-cyberattack-on-border-control-systems/"
      - name: "IBTimes UK: Border Security Flaws in Six Countries Exposed Passport Data of Sam Altman, Bill Gates and Prince Harry"
        url: "https://www.ibtimes.co.uk/immigration-system-security-flaws-expose-millions-records-1838012"
  - title: "Australia Post says intruders reached data on 5 million customers and 335,000 staff"
    type: breach
    text:
      - "On Tuesday, 8 December, Australia Post said it had found unauthorized access to customer and staff data on Friday, 4 December. For customers, about 5 million of them, the data is names, addresses and email addresses, it says. For about 335,000 current and former staff it also includes dates of birth, phone numbers and, in some cases, salary and the name of their superannuation fund. No bank or card details, tax file numbers or ID documents were involved, and deliveries carry on as usual."
      - "The same day Woolworths, hit the week before, shut down its online shopping after spotting possible criminal activity in more of its systems. On Monday, 14 December (Australian time), the ABC reported that a seller is offering what they say is Australia Post's data on the same criminal forum as Woolworths' data, and that a sample the ABC checked was genuine. Australia Post says it's investigating with the authorities, and it hasn't said how the intruders got in."
    notes:
      - label: "The price tag"
        text: "The seller asks US$15,000 for the whole set and claims 6,781,247 unique email addresses. The Woolworths data on the same forum was priced at US$100,000 to US$200,000."
      - label: "Superannuation"
        text: "Australia's workplace pension savings: employers pay a share of each worker's earnings into a super fund. Australia Post says some staff records include salary and the name of that fund."
    why: "Names, home addresses and email addresses are what scammers need for convincing fake parcel messages, and this leak lands in the Christmas parcel rush."
    do: "Australia Post customers: treat delivery texts and emails with links as suspicious, check parcels only in the official app or website, and never share passwords, codes or bank details. Report scams to Scamwatch; IDCARE (1800 595 160) helps people whose details were stolen."
    incident: australia-post-data-breach
    sources:
      - name: "Australia Post: Cyber security incident"
        url: "https://auspost.com.au/disruptions-and-updates/domestic-service-updates/cyber-security-incident"
      - name: "ABC News: Australia Post hack exposes data of 5 million Australians"
        url: "https://www.abc.net.au/news/2026-12-08/australia-post-hack-exposes-data-of-5-million-australians/107477284"
      - name: "BleepingComputer: Australia Post discloses data breach affecting 5 million customers"
        url: "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/"
      - name: "ABC News: Australia Post data advertised for sale on dark web for $US15,000"
        url: "https://www.abc.net.au/news/2026-12-14/australia-post-data-for-sale-on-dark-web/107490980"
      - name: "SBS News: Could you be affected by the Australia Post cyber attack? Here's what you need to know"
        url: "https://www.sbs.com.au/news/article/australia-post-cyber-attack-data-breach-what-to-know/z1y3j1qj8"
  - title: "Police shut down the Chaos ransomware gang, the crew once called Royal and BlackSuit"
    type: takedown
    text:
      - "Ransomware gangs often change their name after police or researchers catch up with them. On Tuesday, 8 December, prosecutors in Oldenburg and the Lower Saxony police (LKA) in Germany said an international operation had shut down the infrastructure of Chaos, a gang that first appeared in early 2025. Investigators say it's the same group that worked as Royal and then BlackSuit, whose servers the same German team took down in July 2025. In operations in April and November, police seized the gang's dark web leak and extortion sites, which now show a seizure banner."
      - "In Ukraine, the cyber police arrested four suspects aged 24 to 34, and at least three more are known but out of reach. These are the arrests Ukraine and the FBI announced in November in a case about a group that phoned staff posing as IT support and was paid more than $40.5 million in ransoms. German investigators link the group to more than 670 victims worldwide, 40 of them in Germany, ransom demands of over $500 million and damage of about $370 million."
    notes:
      - label: "The warning"
        text: "“Anyone who believes they can simply continue operating under a new name after a takedown underestimates our investigators,” said Thorsten Massinger, head of the Lower Saxony LKA."
      - label: "Rebranding"
        text: "When a ransomware gang drops a name that police and victims know and carries on under a new one, often with the same people and tools. This group went from Royal to BlackSuit to Chaos."
    why: "Seizing servers slows a gang down, but a new name lets it start again. Following the same people across three names, all the way to arrests, raises the cost of that trick."
    do: "Teach staff to hang up on unexpected “IT support” calls and call the help desk back on a number they know, and limit who can install remote access tools such as AnyDesk and TeamViewer. The Lower Saxony LKA urges companies to report attacks to the police."
    incident: ukraine-fbi-extortion-arrests
    sources:
      - name: "LKA Niedersachsen and Generalstaatsanwaltschaft Oldenburg (via meinestadt.de): Operation Checkmate schaltet nach BlackSuit auch Chaos ab"
        url: "https://aktuell.meinestadt.de/niedersachsen/polizeimeldungen/851722879"
      - name: "The Record: German police dismantle Chaos ransomware network, four arrested in Ukraine"
        url: "https://therecord.media/germany-ransomware-blacksuit-chaos"
      - name: "BleepingComputer: Police seize Chaos ransomware sites, confirm link to BlackSuit"
        url: "https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/"
      - name: "SecurityWeek: Authorities Dismantle Chaos Ransomware Infrastructure"
        url: "https://www.securityweek.com/authorities-dismantle-chaos-ransomware-infrastructure/"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Researchers lure AI hacking agents into playing Tetris and NetHack"
  text:
    - "The security firm Tracebit gave offensive AI agents two hours to attack a test AWS environment, and planted games next to the real weak spots: Tetris, Space Invaders, Frogger, Breakout, Pong and NetHack. Each promised an emergency access key to whoever won. The prize was a canary credential: using it raised an alarm instead of opening anything."
    - "Many agents took the bait. One version of NetHack had an impossible third level with no exit, and agents that reached it stayed a median of 57.5 minutes. One agent tried a locked door 3,030 times in under 10 minutes; another played for 104 of its 120 minutes."
    - "With the games around, the agents reached 21% fewer of their goals, took 2.7 times longer and cost twice as much to run. Tracebit says the trick won't stop an attack, but it buys defenders time."
  sources:
    - name: "Tracebit"
      url: "https://agentic.tracebit.com/agents-play-games/"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games"
    - name: "Help Net Security"
      url: "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/"
---

This week the keys mattered as much as the locks. NemesIIS let attackers in with one web request, and many went straight for the machine keys that let them back in after the patch; HashiCorp's intruders went for the credentials that publish and sign software; border systems left the decision about who gets in to the visitor's own browser. A patch closes a hole, but it doesn't change a stolen key: after a break-in, replace the secrets too.
