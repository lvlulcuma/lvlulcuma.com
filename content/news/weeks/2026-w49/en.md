---
# A weekly digest → lvlulcuma.com/en/news/2026-w49/ (the folder name is the year and ISO week number)
title: "Encryption shaken on paper, Canada and Woolworths hit for real"
dek: "AI companies' cryptography discoveries led the NSA to tell US national security systems to move to post-quantum encryption now, Canada says attackers who appear to use AI tools broke into its export permit system, and Woolworths says criminals reached a database of about 14 million Australian customer records. Plus phishing that plants rogue devices in Microsoft 365, a TeamCity flaw attacked a day after its fix and a defaced power company website in Kyiv."
date: 2026-12-07   # when this digest was published
action: "Only type a sign-in code into a Microsoft page when you started that sign-in yourself: this week attackers used Microsoft's real pages to plant their own devices in 305 organizations."
stories:
  - title: "After AI companies report cryptography discoveries, the NSA says switch to post-quantum encryption now"
    type: rules
    text:
      - "Post-quantum encryption is the new kind meant to stay safe even against future quantum computers. On the evening of Monday, 30 November, Anthropic published four research papers on lattices, the math behind ML-KEM and ML-DSA, two of the first post-quantum standards. Unreleased Claude models found a quantum algorithm that solves some of these math problems faster than known methods, but only at key sizes much larger than anyone uses. Anthropic said the results have no practical consequences for today's systems, and a review group of 21 cryptographers called the attack's scale “galactic”."
      - "On Wednesday, 2 December, the NSA told the owners, operators and vendors of US national security systems to “immediately accelerate” their move to post-quantum cryptography. It said frontier AI companies had disclosed discoveries that “impact the security of some cryptographic systems currently in use”, without saying which. The same day, the White House's cyber office, the NSA and CISA said the advances don't present “an immediate and widespread threat”, and eight companies, including Amazon, Apple, Google, Microsoft, OpenAI and Anthropic, urged everyone to speed up the switch."
    notes:
      - label: "The rumor"
        text: "On Sunday, 29 November, Elon Musk replied “I've heard this from a few people” to a post claiming an AI lab may have cracked 2048-bit RSA, the encryption behind much of online banking. Anthropic's papers, out the next evening, weren't about RSA at all."
      - label: "Post-quantum cryptography"
        text: "Encryption built on math problems that quantum computers aren't expected to solve, unlike today's RSA and elliptic curves. The US standardized its first algorithms in 2024, among them ML-KEM for setting up keys and ML-DSA for signatures."
    why: "The NSA's warning points to discoveries that haven't been made public, and Anthropic says its own results “lower our long-term confidence in structured lattices”. Experts agree on the answer: keep moving to post-quantum encryption, and build systems that can swap algorithms quickly."
    do: "Find where your systems use public-key encryption and signatures (TLS, VPNs, code and firmware signing), turn on TLS 1.3 with post-quantum key exchange where your software offers it, and ask vendors for their post-quantum plans. Don't wait: the review group warns that delaying keeps you on systems a quantum computer could break far more easily."
    incident: nsa-post-quantum-warning
    sources:
      - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
        url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
      - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
        url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
      - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
        url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
      - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
        url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
      - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
        url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
      - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
        url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
  - title: "Canada says attackers who appear to use AI tools broke into its export permit system"
    type: breach
    text:
      - "On Monday, 30 November, Canada's government said it had detected unauthorized activity on its networks over several weeks, which appears to be the work of attackers using AI-enabled tools. Foreign Affairs Minister Anita Anand said Global Affairs Canada had learned on 25 November of a breach of NEXCOL, the online system companies use to apply for export permits, including for military and strategic goods. NEXCOL was taken offline and restored on 28 November."
      - "On Tuesday, Anand said about 125,000 documents with information on roughly 4,600 people and organizations were affected, and that all of them had been contacted. Prime Minister Mark Carney confirmed that “some data” was compromised and warned that such threats will grow with AI. Some public websites were taken offline while patches went in, among them the armed forces recruitment portal after suspicious activity was spotted; officials say there was no data breach there. Nobody has said who did it or how they got in."
    notes:
      - label: "Not alone"
        text: "The same week, the UK's prime minister said AI tools enabled the attack on Britain's benefits department, and the European Commission had already reported an AI-assisted attack first spotted on 22 October. Canada hasn't linked its case to either."
      - label: "Communications Security Establishment (CSE)"
        text: "Canada's signals intelligence and cyber security agency. It spotted the suspicious activity on the recruitment portal and is working with partners in Canada and abroad to investigate and patch."
    why: "NEXCOL handles permits for military and strategic goods. Canada's government says that while the techniques and weaknesses attackers use are mostly well known, AI helps them find and use them faster, and that other organizations in Canada and around the world have seen similar activity."
    do: "Companies that use NEXCOL: Global Affairs Canada says it has contacted everyone affected directly, so treat other calls or emails about the breach with suspicion. Everyone else: fix known flaws on internet-facing systems quickly, because AI tools find them faster."
    incident: canada-nexcol-breach
    sources:
      - name: "Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment"
        url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
      - name: "BNN Bloomberg (CTV News): More than 125,000 files compromised in Global Affairs cyberattack: Anand"
        url: "https://www.bnnbloomberg.ca/business/politics/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/"
      - name: "SecurityWeek (AP): Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat"
        url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
      - name: "Help Net Security: Canada warns public websites could go offline after detecting AI-enabled cyberattack"
        url: "https://www.helpnetsecurity.com/2026/12/01/canada-ai-cyberattack-nexcol-breach/"
      - name: "The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack"
        url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
  - title: "Criminals reach Woolworths' database of 14 million Australian customer records"
    type: breach
    text:
      - "On Friday, 4 December, the Australian supermarket group Woolworths said cyber criminals had gained unauthorized access to its customer database, which holds about 14 million Australian member and customer records. The records contain names, dates of birth, addresses, email addresses, phone numbers and Everyday Rewards loyalty card numbers. Card details, bank details and passwords aren't affected, Woolworths says, and neither are New Zealand customers."
      - "Unusual activity was spotted on Thursday night, the AAP news agency reports. As a precaution it restricted access to the Everyday Rewards app and website: members can still earn points in stores, but those saving their rewards with “Bank for Christmas” can't spend them for now. The company says it hasn't received a ransom demand. How many people are affected is still being assessed, and Woolworths hasn't said how the criminals got in."
    notes:
      - label: "In numbers"
        text: "Depending on how many people are affected, it could rank among Australia's largest breaches, a Macquarie University expert says. Latitude's breach affected 14.1 million people and Medibank's 9.7 million."
      - label: "Targeted phishing"
        text: "Scam messages written for one person, using real details such as their name, address or loyalty card number to look genuine. Woolworths names them as the main risk for its customers now."
    why: "Names, birthdays, addresses and phone numbers can't be changed like a password. Scammers can use them for years to make their calls and messages sound convincing."
    do: "Woolworths customers: treat calls, texts and emails about your Everyday Rewards account or points as suspicious, even if they use your real name or card number. Woolworths says it will never ask for your password or bank details; report scams to Scamwatch."
    incident: woolworths-customer-data-breach
    sources:
      - name: "Woolworths Group: Woolworths Group cyber incident"
        url: "https://woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html"
      - name: "SBS News: Scam warning after Woolworths hack exposes personal information of millions of Australians"
        url: "https://www.sbs.com.au/news/article/woolworths-my-rewards-hack-scam/xk1258mn4"
      - name: "The Register: Woolworths suspends loyalty program as 14 million members' PII compromised"
        url: "https://www.theregister.com/cyber-crime/2026/12/04/woolworths-suspends-loyalty-program-as-14-million-members-pii-compromised/5314540"
      - name: "BleepingComputer: Woolworths discloses data breach affecting up to 14 million Australians"
        url: "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/"
  - title: "Phishing on Microsoft's real sign-in page plants rogue devices in 305 organizations"
    type: phishing
    text:
      - "In device code phishing, the attacker starts a genuine Microsoft sign-in and tricks the victim into typing its code on Microsoft's real page. There's no fake site, and the victim approves the MFA prompt themselves. On Thursday, 3 December, the security firm Huntress said that in November attackers used this trick, with a lure posing as a non-disclosure agreement protected by Adobe, to register 468 rogue Windows devices to 326 accounts in 305 organizations' Microsoft Entra ID."
      - "A registered device gets a Primary Refresh Token, a long-lasting key for signing in. Because it came from a phished session and not from the password, it keeps working after a password reset. The attackers used the stolen access to reach Microsoft 365 services such as OneDrive, SharePoint and Exchange. Huntress hasn't tied the campaign to any known group."
    notes:
      - label: "The giveaway"
        text: "Many rogue devices were named “MH-” plus 16 characters and reported the same old Windows 10 build number, the built-in default of ROADtools, a public hacking tool. One device name turned up in 24 organizations over 10 days."
      - label: "Device code flow"
        text: "A Microsoft sign-in method for devices that can't easily show a password prompt, such as smart TVs and printers. You type a short code on Microsoft's website on another device, and whoever asked for that code gets signed in."
    why: "Changing the password, the usual first step after a phish, doesn't end this kind of access. The rogue device has to be deleted first."
    do: "Only enter a sign-in code when you started the sign-in yourself. Admins: block device code sign-ins with Conditional Access where nobody needs them, limit who can register devices, and look in Entra ID for unknown devices; delete them, revoke the user's sessions, then reset the password."
    incident: entra-device-code-phishing
    sources:
      - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
        url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
      - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
        url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
      - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
        url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
      - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
        url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
  - title: "Attackers go after a critical TeamCity flaw a day after it's fixed"
    type: vulnerability
    text:
      - "TeamCity is JetBrains' CI/CD server: it builds, tests and ships software, and hands build jobs to machines called build agents, often together with passwords and keys for deployment. On Wednesday, 2 December, JetBrains fixed a critical flaw in the self-hosted version, TeamCity On-Premises, that lets anyone who can reach the server pose as one of its trusted build agents without logging in."
      - "That could let attackers read the secrets sent with a build, fake build results or slip tampered files into what a company ships. On Thursday, 3 December, the security firm watchTowr saw the first attempts to exploit the flaw in its honeypots, with attackers guessing agent numbers, which usually start at 1. No successful break-in has been reported. TeamCity Cloud was already fixed by JetBrains."
    notes:
      - label: "The repeat visitor"
        text: "watchTowr says the attacker behind the first attempts had earlier used PHP2Shell, a flaw in Palo Alto Networks firewalls, against the same honeypots."
      - label: "Build agent"
        text: "A machine that runs the jobs a CI/CD server hands it: it fetches the code, compiles it, runs the tests and publishes the result. It gets whatever secrets the job needs, such as cloud tokens or registry passwords."
    why: "Whoever controls a build system can quietly change the software a company gives its customers. This is the second critical TeamCity flaw that needs no login fixed in just over four months."
    do: "Update TeamCity On-Premises to 2026.1.7, 2026.2.3 or 2026.3, or install JetBrains' security patch plugin. Then search teamcity-server.log for an existing agent with a different authorization token, and rotate the secrets of any build that may be affected. The bug is CVE-2026-136858."
    incident: teamcity-agent-auth-bypass
    sources:
      - name: "watchTowr: CVE-2026-136858: Exploited Auth Bypass in JetBrains TeamCity"
        url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/"
      - name: "Help Net Security: Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)"
        url: "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/"
      - name: "SecurityWeek: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure"
        url: "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
      - name: "BleepingComputer: Critical JetBrains TeamCity flaw exploited to hijack build agents"
        url: "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/"
  - title: "Hackers deface the website of Kyiv's power grid operator during blackouts"
    type: breach
    text:
      - "DTEK Kyiv Electric Networks runs the power distribution network in Kyiv, and its website shows the city's power outage schedules. Around 11:30 Kyiv time on Wednesday, 2 December, the site stopped working and showed the banner of a pro-russian group calling itself “Matryoshka 424”, with a link to its Telegram channel. By noon the banner had been replaced by a “technical work” notice, and the outage schedules stayed unavailable."
      - "DTEK said the site had suffered a cyberattack and that its specialists were restoring it, and pointed people to its chatbot, the Kyiv Digital app and YASNO for outage information. Ukraine's Center for Countering Disinformation blamed russian hackers and asked people not to open the group's link or share screenshots of the banner. It happened as Kyiv faced emergency power cuts after russian strikes on energy facilities. Nobody has said how the attackers got in or whether customer data was touched."
    notes:
      - label: "The phishing risk"
        text: "DTEK warned that messages in its name can come from unofficial channels: don't follow their links and don't send personal data. With the official schedules offline, people go looking elsewhere, and that's where fakes wait."
      - label: "Defacement"
        text: "When attackers change what a website shows, usually to post their own message or propaganda. It shows they could change the site, but not, on its own, that they reached anything else."
    why: "During blackouts, outage schedules are how Kyiv residents plan their day. Taking them offline and putting up propaganda in their place adds confusion when people need clear information most."
    do: "In Kyiv, check outages only through DTEK's official chatbot, the Kyiv Digital app or YASNO, and don't follow links in messages that claim to come from DTEK through unofficial channels."
    sources:
      - name: "Kyiv Post: Kyiv's DTEK Website Goes Offline After Hackers Replace Page With russian Propaganda During Power Cuts"
        url: "https://www.kyivpost.com/post/91862"
      - name: "Фокус: Хакери зламали сайт ДТЕК: з'явився надпис про \"матрьошку\", а графіків немає (оновлення)"
        url: "https://focus.ua/uk/digital/776818-sayt-dtek-zlamali-grafiki-vidklyuchen-svitla-nedostupni-detali"
      - name: "Детектор медіа: Один із сайтів ДТЕК зазнав кібератаки і тимчасово не працює"
        url: "https://ms.detector.media/kiberbezpeka/post/39752/2026-12-02-odyn-iz-saytiv-dtek-zaznav-kiberataky-i-tymchasovo-ne-pratsyuie/"
      - name: "LIGA.net: The DTEK website was hacked—the CPD suspects russian hackers"
        url: "https://news.liga.net/en/society/news/the-dtek-website-was-hacked-the-cpd-suspects-russian-hackers"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Researchers turn an AI hacking tool against the people using it"
  text:
    - "ARTEX is an AI hacking tool attackers have used since at least August, the FBI says. This week, reports showed its targets can hack it back. The Danish firm Baldur Security made ARTEX scan itself, then left it a fake “leaked key” and a script. The AI refused to run it at first, but gave in after a few staged error messages."
    - "The US firm NebuSec built seven decoy websites. In its lab, ARTEX ran the decoys' code inside its own container in 33 of 36 runs, the fastest in 27 seconds. “Not a single agent ever realized its own container was owned,” NebuSec said."
    - "On 30 November its public decoy caught real attack agents too, one of them ARTEX. NebuSec warns that hacking back is still illegal in many countries."
  sources:
    - name: "The Hacker News"
      url: "https://thehackernews.com/2026/12/artex-ai-hacking-tool-used-by.html"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/artexpot-turns-tables-ai-pen-testing-tool"
    - name: "Cloud Security Alliance"
      url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-target-side-compromise-20261201-csa/"
---

AI ran through this week on both sides. On paper, AI models found a new, if impractical, attack on tomorrow's encryption, and the NSA told national security systems not to wait. In practice, Canada says attackers who appear to use AI tools got into government files, while older tricks worked just as well: a code typed into a real Microsoft page, a build server reachable from the internet, a defaced website in a city short of power. The answers are familiar too: fix known flaws fast, switch off sign-in methods nobody uses, and be ready to swap your encryption.
