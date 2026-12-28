---
# A weekly digest → lvlulcuma.com/en/news/2026-w52/ (the folder name is the year and ISO week number)
title: "A backdoor hidden for a year, and hackers who worked through Christmas"
dek: "Attackers took the keys customers had stored in Ivanti's cloud help desk and used them to read email. Google found a backdoor that sat in a Linux tool for a year. Blackboard took its learning platform offline worldwide after a break-in. Plus a Christmas Day theft at Coinbase, AI-built attacks on PaperCut print servers, and a cyberattack on Kraków's city hall."
date: 2026-12-28   # when this digest was published
action: "If you used Ivanti's cloud help desk (ITSM), treat every password and key you stored in it as stolen. Replace them, email and identity first."
stories:
  - title: "Attackers take the keys stored in Ivanti's cloud help desk, then read customers' email"
    type: accounts
    text:
      - "Ivanti makes software for IT teams. Its ITSM cloud service runs company help desks: tickets, requests and lists of devices. To do that, customers connect it to their other systems and store the passwords and keys it needs. On 17 December Ivanti saw suspicious activity. It found that someone had reached the database where those credentials are kept. By 21 December it had switched off its whole ITSM cloud, with no date for its return."
      - "On 22 December Microsoft described what came next. It calls the attackers Storm-3429. From 18 December they signed in to customers' Microsoft cloud accounts with the stolen app keys. They listed users, groups and admin roles, and added their own keys to other apps to keep a way back in. Then they searched mailboxes for passwords. Microsoft thinks an AI hacking framework did the work. Ivanti says hundreds of customers have reported attempts."
    notes:
      - label: "The search words"
        text: "Microsoft published the attackers' mailbox search: “password”, “secret”, “vpn”, “sql”, “connection string”, “api key” and “passwd”."
      - label: "Client secret"
        text: "A password for an app instead of a person. Apps use it to sign in by themselves, so nobody sees a prompt or types a second-step code."
    why: "A help desk is connected to almost everything, so it ends up holding keys to almost everything. And app keys skip the second sign-in step that protects people's accounts."
    do: "Ivanti customers: replace every credential you stored in its cloud, starting with email and identity systems. Ivanti can't do it for you. Then check the sign-in logs of those apps since 17 December, and look for app keys nobody on your team added."
    incident: ivanti-itsm-cloud-breach
    sources:
      - name: "Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access"
        url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
      - name: "CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools"
        url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
      - name: "CSO Online: Ivanti takes ITSM cloud service offline, urges customers to rotate credentials"
        url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customers-to-rotate-credentials.html"
  - title: "A backdoor sat in a Linux tool for a year before Google found it"
    type: supply-chain
    text:
      - "Anacron is a small Linux tool that runs regular jobs, such as daily cleanups, even on computers that aren't always on. On 24 December Google's security team revealed a backdoor in Debian's version of it. The code arrived in December 2025, dressed up as a new feature that checks jobs before they run. A contributor asked for that feature in a bug report, then wrote the code for it."
      - "The backdoor runs one particular file as root, the account with full control. The file must be exactly 4 KB, sit in the /tmp folder under a name based on the clock, and match a hidden fingerprint. So an attacker would first need a way to put a file on the machine. The code reached Debian's testing and unstable versions, Kali Linux and Ubuntu 26.10. Debian removed it on 24 December. Nobody has said who is behind it, and no attacks have been reported."
    notes:
      - label: "The hiding place"
        text: "The secret fingerprint wasn't written out in the code. It sat inside an error message, scrambled with Base64, a common way to turn data into letters."
      - label: "Backdoor"
        text: "A hidden way into a system that skips the normal checks. Whoever knows the secret can use it, and everyone else doesn't even see it."
    why: "Like the xz backdoor in 2024, it was caught before it reached the stable releases most servers run. But it sat in public code that anyone could read for a whole year."
    do: "On Debian testing, Kali or Ubuntu 26.10, run `apt-cache policy anacron`. Versions 2.3-46 to 2.3-53 carry the backdoor. Update to 2.3-53.1, or to 2.3-50ubuntu1.1 on Ubuntu 26.10. The flaw is CVE-2026-159651."
    incident: anacron-debian-backdoor
    sources:
      - name: "oss-security: backdoor in upstream anacron since Dec 2025"
        url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
      - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
        url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
      - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
        url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - title: "Blackboard takes its learning platform offline worldwide after a break-in"
    type: breach
    text:
      - "Blackboard runs online classrooms for schools and universities: course pages, homework and tests. At 04:47 Eastern Time on 26 December it said it was investigating a security incident. As a precaution, it took the platform offline in every region. Universities from the US to Belgium and Hong Kong lost access."
      - "On 27 December Blackboard spoke of “unauthorized access” for the first time. It says only an isolated group of customers was hit directly. It hasn't said how the attacker got in, or whether any data was taken. Restoration began that evening, and Blackboard expected it to take 24 to 36 hours. Some schools must change their settings before they get access back."
    notes:
      - label: "Bad timing"
        text: "Exams at the University of Antwerp start on 4 January. KU Leuven put course materials and lecture recordings in a temporary archive."
      - label: "Single sign-on (SAML)"
        text: "One school login for many services. The school's login system vouches for you with a signed message. Blackboard's fix brings forward an update on those signatures."
    why: "One platform holds coursework for hundreds of universities, so one break-in stopped them all right before exams. And students are an easy target for fake “Blackboard is back” messages."
    do: "Students and staff: don't log in or reset a password through a link in a message about the outage. KU Leuven says neither it nor Blackboard will ask for that. IT teams: read Blackboard's notes on the SAML change before you switch back on."
    incident: blackboard-lms-shutdown
    sources:
      - name: "Blackboard: Blackboard LMS Service Interruption - Global"
        url: "https://status.blackboard.com/incidents/c35ypdd8l8zq"
      - name: "CASRAI: Blackboard confirms unauthorised access, plans to restore most universities over 24 to 36 hours"
        url: "https://casrai.org/news/blackboard-unauthorised-access-restoration-24-36-hours-2026"
      - name: "Escudo Digital: Students worldwide lose access to course materials and exams following Blackboard cyberattack"
        url: "https://www.escudodigital.com/en/cybersecurity/students-worldwide-lose-access-to-course-materials-and-exams-following-blackboard-cyberattack.html"
  - title: "Coinbase says a bug let thieves take some of its own money on Christmas Day"
    type: breach
    text:
      - "Coinbase is one of the biggest crypto exchanges in the US. On 25 December its chief security officer, Jeff Lunglhofer, wrote that a “deposit processing bug” had been exploited. The thieves took “a small amount of our corporate cash”, he said. Coinbase says customer funds weren't touched and the bug is patched. It says it's pursuing the people responsible."
      - "Blockchain trackers tell a bigger story. Lookonchain linked 40 wallets to withdrawals worth about $85.6 million. The money was swapped into 42,454 ether and 18.68 million DAI. Coinbase hasn't confirmed that figure, or that those withdrawals came from the bug. It hasn't said how the bug worked either."
    notes:
      - label: "In numbers"
        text: "If the trackers are right, the loss is bigger than Coinbase's operating profit for the third quarter: $61.7 million."
      - label: "Stablecoin"
        text: "A cryptocurrency meant to stay worth one US dollar, such as USDC or DAI. One tracker says most of the money moved through USDC."
    why: "An exchange is built to move money fast. So a mistake in how it counts deposits turns into real losses within hours."
    do: "Coinbase customers: ignore messages about the theft that ask you to move your crypto or confirm your account. Scammers like to use news like this."
    sources:
      - name: "Fox Business: Hackers exploit Coinbase platform bug to steal 'small amount' of corporate cash, exchange says"
        url: "https://www.foxbusiness.com/technology/hackers-exploit-coinbase-platform-bug-steal-small-amount-corporate-cash-exchange-says"
      - name: "Yahoo Finance (BeInCrypto): Coinbase Hacked on Christmas Day, Loss Could Exceed Q3 Profit"
        url: "https://finance.yahoo.com/markets/crypto/articles/coinbase-hacked-christmas-day-loss-160237940.html"
      - name: "Benzinga: Coinbase Calls Christmas Day Hack 'Small' as Blockchain Trackers Flag More Than $86 Million in Withdrawals"
        url: "https://benzinga.com/crypto/cryptocurrency/26/12/64442211/coinbase-calls-christmas-day-hack-small-as-blockchain-trackers-flag-more-than-86-million-in-withdrawals"
  - title: "PaperCut warns of AI-built attacks on its print servers, timed for the holidays"
    type: vulnerability
    text:
      - "PaperCut makes software that controls printing in schools and offices. Its NG and MF servers track who prints what. On 24 December it warned that attackers are breaking into PaperCut servers that can be reached from the internet. It calls the attacks “complex AI generated multi-step attacks”, which chain several flaws together. PaperCut says Anthropic's security researchers spotted the activity. With help from Claude, Anthropic's AI model, they found the likely exploits and reproduced them."
      - "The fix is due at 23:00 UTC on 28 December, as versions 26.0.8 and 25.0.15. Every customer gets it at the same time. Version 24 and older won't be fixed, so they need an upgrade to version 26. PaperCut hasn't named the flaws or said how many servers were hit. Until the fix, it tells customers to block all traffic from the internet to the server."
    notes:
      - label: "The timing"
        text: "PaperCut thinks the attack is “deliberately timed at this time of year to take advantage of low staffing”."
      - label: "Exploit chain"
        text: "Several flaws used one after another. Each one alone may do little, but together they can hand over a whole server."
    why: "Print servers are easy to forget, yet they sit inside the network and often connect to the staff directory. PaperCut also warns that bots turn a published fix into a working attack within 24 to 48 hours."
    do: "If you run PaperCut NG or MF, block inbound internet traffic to the server now, or put it behind a VPN. Install 26.0.8 or 25.0.15 as soon as it's out. Look for admin accounts nobody recognizes."
    incident: papercut-ai-built-attacks
    sources:
      - name: "PaperCut: Advance notice: PaperCut NG/MF security update scheduled for Tuesday, 29 December 2026"
        url: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
      - name: "Cloud Security Alliance: PaperCut Again: AI Exploit Chains and the Offline-Until-Patched Decision"
        url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-papercut-second-ai-exploit-wave-20261226-c/"
  - title: "A cyberattack takes most of Kraków's city services offline over Christmas"
    type: breach
    text:
      - "Kraków is Poland's second-largest city. On 23 and 24 December attackers got into the city hall's IT systems. The city cut its network off from the internet, in agreement with CSIRT NASK, one of Poland's national cyber response teams. Most online services for residents stopped. The office couldn't issue documents, take payments at its cash desks, or answer email and phone calls. In the mKraków app, people couldn't pay for parking or buy season tickets."
      - "So far, the city says, it has found no encrypted or mass-destroyed data. Most systems still work, but stay switched off as a precaution. The city works with the police, including its cybercrime bureau, CBZC. A crisis team has been set up. The city is still checking whether personal data leaked. On 27 December it couldn't say when everything would be back."
    notes:
      - label: "The workaround"
        text: "Season tickets bought in the app stay valid. From 28 December, a proof of purchase is enough at a ticket check."
      - label: "CSIRT"
        text: "A computer security incident response team. Poland has three national ones; CSIRT NASK works with local governments, among others."
    why: "City halls hold residents' most personal records, and people can't take their business elsewhere. Switching everything off limits the damage, but it also stops daily life, from parking to paperwork."
    do: "Kraków residents: visit the office only for urgent matters, as the city asks. Be wary of calls, texts and emails that mention the attack and ask for data or money."
    incident: krakow-city-hall-cyberattack
    sources:
      - name: "Kraków.pl: Cyberatak na Urząd Miasta Krakowa"
        url: "https://krakow.pl/aktualnosci/351190,29,komunikat,cyberatak_na_urzad_miasta_krakowa___informacje_o_funkcjonowaniu_urzedu_od_28_grudnia_i_dostepnosci_uslug_miejskich.html"
      - name: "RMF24: Cyberatak w Krakowie. Urząd miasta został odłączony od internetu, usługi nie działają"
        url: "https://www.rmf24.pl/regiony/krakow/news-cyberatak-w-krakowie-urzad-miasta-zostal-odlaczony-od-intern,nIdn,1031854"
      - name: "Gazeta Krakowska: Cyberatak w Krakowie. Część usług aplikacji mKraków wciąż jest niedostępna. Urzędnicy zwrócili się z apelem do mieszkańców"
        url: "https://gazetakrakowska.pl/cyberatak-na-urzad-miasta-krakowa-trzy-dni-po-incydencie-czesc-uslug-aplikacji-mkrakow-wciaz-jest-niedostepna/ar/c1p2-29639863"
      - name: "Onet: Cyberatak na Urząd Miasta Krakowa. Mieszkańcy bez dostępu do usług online"
        url: "https://wiadomosci.onet.pl/kraj/cyberatak-na-urzad-miasta-krakowa-mieszkancy-bez-dostepu-do-uslug-online/tw0f8fx"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "One word on a domain made every picture on X disappear"
  text:
    - "On 22 December, pictures and videos stopped loading on X. Posts were still there, but the images were blank."
    - "The likely cause was one status on twimg.com, the domain that serves X's images and videos. From 18:07 to 19:08 UTC, domain records showed it as “clientHold”. A domain on hold drops out of the internet's address book."
    - "Statuses that start with “client” are set through the domain's registrar, here CSC. Neither X nor CSC has said why it happened. One word in one record, and one of the world's biggest sites lost its pictures."
  sources:
    - name: "The Cyber Sec Guru"
      url: "https://thecybersecguru.com/analysis/x-images-not-loading-twimg-clienthold/"
    - name: "Pasquale Pillitteri"
      url: "https://pasqualepillitteri.it/en/news/45430/x-down-twimg-registrar-block"
    - name: "Tom's Guide"
      url: "https://www.tomsguide.com/news/live/x-outage-december-22-2026"
---

This week's attacks went through things people trust and rarely look at: a help desk's stored keys, a small Linux tool, a print server. Several came during the holidays, when fewer people were watching. So know what your tools store, what can be reached from the internet, and who would answer an alarm on 25 December.
