---
# An incident breakdown → lvlulcuma.com/en/news/incidents/nemesiis-iis-flaw/
title: "NemesIIS: one web request takes over IIS servers, and thousands are hit within days"
dek: "Microsoft fixed the flaw (CVE-2026-142748) on 8 December 2026; by 12 December, Huntress had seen at least 3,395 servers hit at about 3,066 organizations."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-08        # when it became public
published: 2026-12-14   # when this breakdown was published
revisions:
  - date: 2026-12-19
    note: "Shorter sentences, easier to read. No facts changed."
who: "Organizations running websites and apps on Microsoft IIS with classic ASP.NET on .NET Framework 3.5 and 4.6.2 to 4.8.1, on Windows 10, Windows 11 and Windows Server 2016 to 2025. Products built on it, such as Exchange, SharePoint and WSUS, can be exposed on affected setups. Windows Server 2012 and 2012 R2 are open to it too but get no fix. .NET Core and .NET 5 and later aren't affected."
sector: "Any organization with Windows web servers"
entry: "CVE-2026-142748, a code injection flaw in how ASP.NET compiles pages on the fly. One crafted request path, with no login and no uploaded file, makes the server run the attacker's code. It runs with the permissions of the website's application pool."
impact: "By 12 December Huntress had seen attackers hit at least 3,395 servers at about 3,066 organizations. On nearly a third of them, the attackers went further: cryptominers, web shells, hidden admin accounts, remote access, stolen credentials and ASP.NET machine keys. On 12 December, a few servers, mostly running Windows Server 2012 R2, got ransomware."
timeline:
  - date: 2026-12-02
    text: "Adam Kues of Searchlight Cyber, who found the flaw with the help of OpenAI's models, reports it to Microsoft together with OpenAI."
  - date: 2026-12-08
    text: "On Patch Tuesday, Microsoft fixes CVE-2026-142748 in .NET Framework updates that need a server restart. It rates the flaw 9.8 out of 10 and says exploitation is “more likely”, with no attacks seen yet."
  - date: 2026-12-08
    text: "VulnCheck publishes proof-of-concept code. Late that day, GreyNoise and Huntress record the first exploitation attempts."
  - date: 2026-12-09
    text: "Exploitation becomes widespread, Cisco Talos says. Searchlight publishes its full write-up. CISA adds the flaw to its Known Exploited Vulnerabilities catalog and gives US federal agencies until 12 December to fix it."
  - date: 2026-12-09
    text: "In the evening (UTC), Huntress sees about 145 newly hit servers an hour, the peak of the wave. Microsoft later updates its advisory to say it had evidence of attacks from 9 December."
  - date: 2026-12-10
    text: "Microsoft releases an emergency fix for a second exploited IIS flaw, CVE-2026-105519, and CISA adds it to the catalog the same day."
  - date: 2026-12-11
    text: "Microsoft publishes temporary protections for servers that can't be updated yet. By the afternoon, Huntress sees about 3 newly hit servers an hour, about 98% fewer than at the peak."
  - date: 2026-12-12
    text: "Huntress counts at least 3,395 hit servers at about 3,066 organizations. It also reports a few ransomware attacks, mostly on Windows Server 2012 R2, that added a “.sorry” extension to files."
attack:
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Sent one crafted request to internet-facing IIS servers running ASP.NET to run code without logging in."
  - tactic: "Persistence"
    id: T1505.003
    name: "Server Software Component: Web Shell"
    text: "Wrote .aspx web shells into the website's folders, in one case written with certutil, to run commands later."
  - tactic: "Persistence"
    id: T1136.001
    name: "Create Account: Local Account"
    text: "Added a hidden local administrator account and switched on WinRM and Remote Desktop."
  - tactic: "Persistence"
    id: T1053.005
    name: "Scheduled Task/Job: Scheduled Task"
    text: "Created scheduled tasks disguised as Microsoft Edge updates to keep cryptominers running."
  - tactic: "Credential access"
    id: T1552.001
    name: "Unsecured Credentials: Credentials In Files"
    text: "Read IIS and deployment configuration files that can hold passwords, and copied the ASP.NET machine keys from the site's configuration."
  - tactic: "Defense impairment"
    id: T1685
    name: "Disable or Modify Tools"
    text: "Some attackers ran tools that kill antivirus and EDR before doing anything else."
  - tactic: "Impact"
    id: T1496.001
    name: "Resource Hijacking: Compute Hijacking"
    text: "Installed competing cryptominers, including XMRig, that kill each other's processes."
  - tactic: "Impact"
    id: T1486
    name: "Data Encrypted for Impact"
    text: "On 12 December, encrypted files on a few servers, mostly Windows Server 2012 R2, after stopping their database services."
detect:
  - "In IIS logs, look for unusually long request paths, encoded curly quotes and Unicode line separators (`%E2%80%9C`, `%E2%80%9D`, `%E2%80%A8`, `%E2%80%A9`), and many dot segments. Paths that lead to `WinSxS` or the `aspnet_webadmin` `default.aspx` file are a sign too."
  - "Alert when the IIS worker process `w3wp.exe` starts `vbc.exe`, `cmd.exe`, `whoami.exe` or `hostname.exe` outside a normal deployment. Some attacks run only in memory inside `w3wp.exe`, so also look for new `.aspx` files in web folders and in Temporary ASP.NET Files."
  - "Don't trust response codes: a 200 can come back without any code running, and a 500 can follow a successful attack."
  - "Look for new local admin accounts, WinRM or Remote Desktop switched on, and unknown scheduled tasks, some named like Microsoft Edge updates. Unsigned programs posing as Windows services that open Cloudflare tunnels are another sign."
  - "Compare your logs with the indicators Cisco Talos and Huntress published: IP addresses, file hashes and download addresses."
check:
  - "Install the 8 December .NET Framework update for your Windows and .NET version, then restart the whole server. Restarting IIS or recycling application pools isn't enough. On most versions it installs separately from the Windows cumulative update, so check that both are in."
  - "Also install the 10 December out-of-band IIS update (CVE-2026-105519). And install the December Windows update that fixes IIS2Bleed (CVE-2026-145705), a separate HTTP.sys flaw that can leak machine keys. The .NET update doesn't cover either."
  - "If you can't update at once, limit who can reach the affected sites. Microsoft's temporary settings, such as turning off legacy path handling in ASP.NET 4.x apps, may not stop every variant and don't replace the update."
  - "Windows Server 2012 and 2012 R2 get no fix. Take them off the internet or put them behind a VPN, and move the sites to a supported system."
  - "If a server was reachable and unpatched, treat it as compromised. Save the logs first, then rebuild or clean it. Replace its ASP.NET machine keys and every password in its configuration files, on restored backups too: a restore brings back the old keys. The update doesn't remove an attacker who is already in."
  - "Don't reconnect an isolated server before it's patched: Huntress saw some hit again within 5 to 15 minutes."
unknown:
  - "Who is behind most of the attacks. Researchers see many separate groups and toolsets, from cryptominer crews to access brokers, and none has been tied to a named actor."
  - "How many servers were hit worldwide. Huntress counts only what it sees among its own customers."
  - "Whether stolen machine keys will be used to get back into servers after they're patched."
  - "How widely ransomware gangs will use the flaw. CISA marks it as known to be used in ransomware campaigns, but encryption has been reported on only a few servers so far."
  - "Whether AI attack tools were used. Dark Reading reports that Sophos confirmed the ARTEX framework in some attacks. Field Effect and Acronis say a marker with its name isn't proof on its own."
jobs: [vulnerability-analyst, soc-analyst, incident-responder, threat-hunter, detection-engineer, security-administrator]
topics: [patch-management, vulnerability-prioritization, persistence-hunting, secrets-management, windows-event-logs, ai-vulnerability-discovery]
sources:
  - name: "CISA: Known Exploited Vulnerabilities Catalog"
    url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
  - name: "Huntress: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET"
    url: "https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet"
  - name: "Cisco Talos: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)"
    url: "https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/"
  - name: "Tenable: CVE-2026-142748 (NemesIIS): Frequently Asked Questions About Remote Code Execution in Microsoft IIS and ASP.NET Framework"
    url: "https://www.tenable.com/blog/cve-2026-142748-nemesiis-faq-remote-code-execution-in-microsoft-iis-asp-net-framework"
  - name: "TrustedSec: NemesIIS: CVE-2026-142748, Detection, and Response"
    url: "https://trustedsec.com/blog/nemesiis-detection-and-response"
  - name: "Acronis TRU: NemesIIS, 48 hours in: Who is exploiting CVE-2026-142748 and what do they want?"
    url: "https://www.acronis.com/en/tru/posts/nemesiis-48-hours-in-who-is-exploiting-cve-2026-142748-and-what-they-want/"
  - name: "Field Effect: NemesIIS: How the campaign evolved"
    url: "https://fieldeffect.com/blog/nemesiis-how-the-campaign-evolved"
  - name: "BleepingComputer: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks"
    url: "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks"
  - name: "Dark Reading: NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys"
    url: "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys"
---

IIS is Microsoft's web server, built into Windows, and ASP.NET is the framework many Windows websites and business apps are written in. Classic ASP.NET, which runs on the older .NET Framework, compiles pages on the fly the first time someone asks for them. NemesIIS, CVE-2026-142748, is a flaw in that step. A crafted request path slips the attacker's own code into what gets compiled, and the server runs it. No login, no uploaded file, one request. Microsoft rates it 9.8 out of 10.

Adam Kues of Searchlight Cyber found it with the help of OpenAI's models and reported it on 2 December 2026. Searchlight says even a fresh IIS install with ASP.NET and the default site can be attacked. Products built on the platform can be exposed too: in OpenAI's own tests, the flaw ran code on Exchange without a login. Microsoft fixed it on 8 December, Patch Tuesday, for Windows 10, Windows 11 and Windows Server 2016 to 2025. Windows Server 2012 and 2012 R2 are vulnerable too but get no fix. A Shodan search by the researcher Kevin Beaumont found more than 3.5 million IIS servers on the internet. Not all of them run the affected ASP.NET.

Proof-of-concept code appeared the same day, and the first attacks came late on 8 December. By 9 December exploitation was widespread and CISA had added the flaw to its catalog of exploited bugs. Huntress, which watches its customers' servers, saw the wave peak on the evening of 9 December, at about 145 newly hit servers an hour. By 12 December it had counted at least 3,395 servers at about 3,066 organizations. Many attackers only ran commands like `whoami` to check, but on nearly a third of the servers they went further. Researchers describe a crowd rather than one campaign. They saw cryptominer crews fighting over the same machines, tools that switch off antivirus, Cobalt Strike, hidden admin accounts, web shells and credential theft.

Many went straight for the server's ASP.NET machine keys, the secrets a site uses to sign and encrypt data it gives to browsers. With a stolen key, an attacker can forge data the server trusts and run code again, even after the update. So patching alone isn't enough: a server that was exposed needs new keys and new passwords. On 12 December Huntress saw ransomware on a few servers, mostly old Windows Server 2012 R2. Microsoft also shipped an emergency fix on 10 December for a second exploited IIS flaw, CVE-2026-105519. The same Patch Tuesday fixed IIS2Bleed, CVE-2026-145705, an HTTP.sys bug that can leak machine keys.
