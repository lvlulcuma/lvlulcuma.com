---
# An incident breakdown → lvlulcuma.com/en/news/incidents/deutz-serdia-update-hijack/
title: "DEUTZ SerDia: a trusted update tool delivers password stealers to workshops"
dek: "In December 2026 attackers hijacked the update service of engine diagnostics software and reached more than 1,000 computers in hundreds of organizations."
type: supply-chain
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Users of SerDia, the program that finds faults in DEUTZ engines: engine distributors, dealers, repair workshops, equipment makers and machine operators."
sector: "Industrial machinery: construction, farming, transport and power equipment"
entry: "Attackers broke into the hosting service behind SerDia's update channel, which an outside provider runs for DEUTZ. The update tool then put their files on users' computers. Microsoft found no sign that DEUTZ's own website was affected."
impact: "More than 1,000 computers in hundreds of organizations got the files. The scripts look for saved passwords, browser cookies, VPN settings, SSH keys and cloud keys. Microsoft couldn't confirm that any data was sent out."
timeline:
  - date: 2026-12-02
    text: "At about 19:00 UTC, SerDia's update tool starts writing the attackers' first scripts to users' computers."
  - date: 2026-12-03
    text: "From about 01:00 UTC the files spread widely. Between 01:34 and 03:17 UTC the attackers release seven versions of their collection script."
  - date: 2026-12-03
    text: "The security firms Field Effect and Blackpoint find the malware at their customers. DEUTZ has its source switched off, and SerDia keeps working without updates."
  - date: 2026-12-07
    text: "Blackpoint publishes an analysis and names the malware ZZStealer. DEUTZ confirms that the incident happened at one of its service providers and shares signs to look for."
  - date: 2026-12-14
    text: "Microsoft publishes its report: more than 1,000 devices in hundreds of organizations, and signs that an AI hacking framework was used."
attack:
  - tactic: "Initial access"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Took over the service behind SerDia's updates, so the real update tool delivered their files."
  - tactic: "Execution"
    id: T1059.005
    name: "Command and Scripting Interpreter: Visual Basic"
    text: "Ran VBScript files that collected data from the computer."
  - tactic: "Execution"
    id: T1059.001
    name: "Command and Scripting Interpreter: PowerShell"
    text: "Started a hidden PowerShell script with the safety check on scripts switched off."
  - tactic: "Persistence"
    id: T1547.001
    name: "Boot or Logon Autostart Execution: Registry Run Keys / Startup Folder"
    text: "Put the files in the Startup folder for all users, so Windows opened them at the next sign-in."
  - tactic: "Stealth"
    id: T1218.011
    name: "System Binary Proxy Execution: Rundll32"
    text: "Ran a malicious DLL through rundll32.exe, a normal part of Windows."
  - tactic: "Credential access"
    id: T1555.003
    name: "Credentials from Password Stores: Credentials from Web Browsers"
    text: "Went after passwords and cookies saved in browsers, and the keys that decrypt them."
  - tactic: "Credential access"
    id: T1552.001
    name: "Unsecured Credentials: Credentials In Files"
    text: "Searched for AWS, Git, Kubernetes and npm settings, SSH keys, and saved VPN and remote access connections."
  - tactic: "Collection"
    id: T1074.001
    name: "Data Staged: Local Data Staging"
    text: "Gathered everything in one folder, C:\\ProgramData\\zz9911probe, ready to be sent."
detect:
  - "Search for the folder `C:\\ProgramData\\zz9911probe` and for any file with `zz9911` in its name."
  - "Check two places Windows starts files from: the Startup folder for all users, and the Group Policy startup folder, `GroupPolicy\\Machine\\Scripts\\Startup` inside `C:\\Windows\\SysWOW64`."
  - "In web proxy logs, look for POST requests to `deutz-diagnose[.]de/zz9911b/c.php`. They're a sign that the computer tried to send data."
  - "Alert when a program's update tool writes scripts to a Startup folder or launches `wscript.exe` or PowerShell."
check:
  - "Block SerDia's update tool, also on file shares you install from, until DEUTZ publishes a checked version."
  - "Check every computer that got the files, even if nothing seems to have run. The scripts wait for the next sign-in."
  - "Rebuild infected computers. Updating or reinstalling SerDia doesn't remove the malware."
  - "From a clean computer, change every password and key that was on the infected one, and end all open sessions. Start with admin, VPN and cloud accounts."
  - "Review sign-ins to your cloud, code and remote access systems since 2 December."
  - "For the future: list the update tools on your specialist computers. Limit scripts there with AppLocker or App Control, and don't save passwords in the browser."
unknown:
  - "Who did it. No group has been named."
  - "Whether stolen data reached the attackers. Microsoft saw the upload code but couldn't confirm an upload."
  - "How much of the work an AI did. Microsoft suspects a framework based on ARTEX, but says the clues don't prove it."
  - "Which organizations and countries were hit."
  - "Exactly which part of the update service was changed, and whether the update tool checks signatures."
jobs: [malware-analyst, detection-engineer, incident-responder, threat-hunter, endpoint-security-engineer, third-party-risk-analyst]
topics: [supply-chain-attacks, software-supply-chain, script-malware, credential-exposure, application-control, ai-enabled-threats]
sources:
  - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
    url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
  - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
  - name: "HOL: DEUTZ SerDia update channel breached, over 1,000 devices infected"
    url: "https://hol.org/blog/deutz-serdia-updater-supply-chain"
  - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
    url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
---

DEUTZ engines drive diggers, tractors, forklifts and generators. When one breaks down, a mechanic plugs in a laptop with SerDia, DEUTZ's diagnostics program. Like most programs, SerDia has an update tool that fetches new files by itself. On 2 December 2026 it began to fetch something else.

Attackers had broken into the hosting service behind the updates, which an outside provider runs. The real update tool then copied their scripts to more than 1,000 computers in hundreds of organizations. The files waited in the Startup folder. At the next sign-in they went through the computer: passwords and cookies in browsers, VPN settings, SSH keys, cloud keys, email data. Microsoft stresses that this is a list of what the scripts could take, not proof of what they took.

What stands out is the speed. On the night of 3 December the attackers released seven versions of the same script in 1 hour and 43 minutes. Microsoft says that pace fits an AI hacking framework that writes, tests and rewrites code by itself. There was another clue. The number 9911 marked the folder, the scripts and the server address, just as ARTEX numbers its tasks. Microsoft suspects a relative of ARTEX but isn't sure, and says such patterns alone prove nothing.

The two security firms that found it did so on the first day, and DEUTZ had the source switched off the same day. The lesson reaches beyond engines. An update tool runs with trust that nobody checks any more, and here it belonged to a supplier's supplier. Ask your software makers who runs their updates, and whether each file is signed.
