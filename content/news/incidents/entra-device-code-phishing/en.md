---
# An incident breakdown → lvlulcuma.com/en/news/incidents/entra-device-code-phishing/
title: "Device code phishing plants 468 rogue devices in 305 Microsoft 365 organizations"
dek: "On 3 December 2026, Huntress said attackers had used device code phishing throughout November to register 468 rogue Windows devices to 326 accounts in 305 organizations' Microsoft Entra ID, giving them access that survives a password reset."
type: phishing
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-03        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "326 user accounts in 305 organizations that use Microsoft 365 and Microsoft Entra ID, as counted by the security firm Huntress. The organizations and their sectors haven't been named."
sector: "Many sectors (organizations using Microsoft 365)"
entry: "Device code phishing: a lure posing as a non-disclosure agreement protected by Adobe got victims to type an attacker's code on Microsoft's real sign-in page, which handed the attacker tokens for their account."
impact: "468 rogue Windows devices registered to 326 accounts. Each device got a Primary Refresh Token that keeps working after a password reset, and the attackers signed in to Entra ID, Microsoft Office, OneDrive, SharePoint and Exchange."
timeline:
  - date: 2026-11
    text: "Throughout November, mostly on weekdays, attackers phish Microsoft 365 users with device codes and register rogue Windows devices to their accounts."
  - date: 2026-11
    text: "In the working days of the first two weeks of November alone, 276 rogue devices are registered at 168 organizations, according to Huntress's figures."
  - date: 2026-11
    text: "One device name, MH-51FB898341CEA47A, appears in 24 organizations over 10 days."
  - date: 2026-12-03
    text: "Huntress publishes its report with 468 devices, 326 accounts and 305 organizations, and lists the attackers' IP addresses, the most recent of which is still active."
attack:
  - tactic: "Initial access"
    id: T1566.002
    name: "Phishing: Spearphishing Link"
    text: "Lured victims, with a fake Adobe-protected non-disclosure agreement, into typing an attacker's device code on Microsoft's real sign-in page."
  - tactic: "Credential access"
    id: T1528
    name: "Steal Application Access Token"
    text: "Received access and refresh tokens for the Microsoft Authentication Broker app once the victim finished signing in."
  - tactic: "Persistence"
    id: T1098.005
    name: "Account Manipulation: Device Registration"
    text: "Registered rogue Windows devices to the victims' accounts, often named “MH-” plus 16 characters, to get Primary Refresh Tokens that survive password resets."
  - tactic: "Lateral movement"
    id: T1550.001
    name: "Use Alternate Authentication Material: Application Access Token"
    text: "Redeemed the stolen tokens with a Python script from other IP addresses and used them to reach OneDrive, SharePoint and Exchange."
detect:
  - "In Entra sign-in logs, both interactive and non-interactive, look for device code sign-ins, especially ones followed by a switch to a programmatic user agent such as `python-requests` or `node`. Follow the session ID from there."
  - "In Entra audit logs, look for device registrations named `MH-` plus 16 hexadecimal characters, or reporting Windows build `10.0.19041.928`, `10.0.19045.2006`, `10.0.19045.0` or `10.0.26100` with no hardware identifiers."
  - "In Microsoft Defender XDR, act on “User session compromised by device code phishing” and “Suspicious Entra device join or registration” alerts."
  - "Search sign-in logs for the IP addresses Huntress published: `181.214.147.42`, `92.62.251.249`, `37.252.11.196`, `146.103.38.149` and `193.109.193.166`. Huntress says the attackers rotate them."
check:
  - "If you find a rogue device, delete it in Entra ID first, then revoke the user's sessions, then reset the password. A password reset on its own doesn't end the access."
  - "With Entra ID P1 or higher, block device code sign-ins with Conditional Access wherever nobody needs them."
  - "Limit who can register or join devices, cap how many each user can add, and require MFA to register one."
  - "For each affected account, review registered devices, MFA methods and inbox rules, and remove anything you don't recognize."
  - "Tell users to enter a device code only when they started the sign-in themselves or know that a trusted colleague did."
unknown:
  - "Who is behind it. Huntress hasn't tied it to a named group. Microsoft described a similar chain from device code phishing to a Primary Refresh Token, by a group it calls Storm-2372, in February 2025, but Huntress says the overlap isn't enough to link them."
  - "Which organizations and sectors were hit, and what the attackers took from OneDrive, SharePoint and Exchange."
  - "How the lures were delivered and how far the campaign reaches beyond what Huntress could see."
jobs: [soc-analyst, iam-engineer, incident-responder, detection-engineer, threat-hunter]
topics: [phishing-analysis, identity-attacks, mfa-conditional-access, m365-security, token-security, device-identity]
sources:
  - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
    url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
  - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
    url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
  - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
    url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
  - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
    url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
---

Device code sign-in is a Microsoft feature for devices that can't easily show a password prompt, such as smart TVs and printers: the device shows a short code, and you type it on Microsoft's website on your phone or computer. In device code phishing, the attacker starts that sign-in and gets the victim to type the code. The victim sees Microsoft's real page and approves the MFA prompt themselves, so there's no fake site to spot.

On 3 December 2026, the security firm Huntress described a campaign that used this trick throughout November, with a lure posing as a non-disclosure agreement protected by Adobe. Once a victim signed in, the attacker received tokens for the Microsoft Authentication Broker app, redeemed them with a Python script from another IP address and registered a new Windows device to the account. Huntress counted 468 such devices tied to 326 accounts in 305 organizations. Many were named “MH-” plus 16 characters and reported the same Windows 10 build, the default of the public tool ROADtools. The sign-ins came through residential proxies, and no IP address served more than two victims.

A registered device gets a Primary Refresh Token, a long-lived key for signing in. Microsoft cancels it on a password change only when it was obtained with the password, so a token from a phished session keeps working after a reset. It can even satisfy Conditional Access rules that require a registered device. With it, the attackers reached OneDrive, SharePoint and Exchange.

Microsoft Defender flagged the attack on 25 of the 47 victims in organizations where Huntress could see Defender data, and automatically contained those accounts. Huntress hasn't tied the campaign to a known group. Its advice is to delete the rogue device before resetting anything, and to block device code sign-ins wherever they aren't needed.
