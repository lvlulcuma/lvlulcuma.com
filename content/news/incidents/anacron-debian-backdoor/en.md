---
# An incident breakdown → lvlulcuma.com/en/news/incidents/anacron-debian-backdoor/
title: "The anacron backdoor: a year in Debian's code, stopped before the stable release"
dek: "On 24 December 2026 Google revealed a backdoor that sat in Debian's anacron package for a year and could run one file as root."
type: supply-chain
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-24        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Computers with anacron 2.3-46 to 2.3-53: Debian testing and unstable, Kali Linux, Ubuntu 26.10 and some systems built on them. Debian 12 and 13 and Ubuntu's LTS releases never got it."
sector: "Anyone using these Linux versions: developers, testers, security teams and desktop users"
entry: "A change to Debian's anacron package in December 2025. A contributor asked for a hash-checking feature, then wrote it with a backdoor inside. To use the backdoor, an attacker must already be able to put a file in /tmp."
impact: "Whoever can drop the one matching 4 KB file into /tmp gets it run as root, with full control. No attacks have been reported. The payload that fits is unknown."
timeline:
  - date: 2025-11
    text: "A contributor files a Debian bug report asking for anacron to check the hashes of its jobs."
  - date: 2025-12-18
    text: "Version 2.3-46 adds the feature, with the backdoor hidden inside. It goes into Debian unstable, testing and experimental."
  - date: 2026-10-15
    text: "Ubuntu 26.10 comes out with anacron 2.3-50ubuntu1, which carries the backdoor. Desktop installs get it by default."
  - date: 2026-12-23
    text: "During an audit of Debian packages, Google's security team finds the backdoor and reports it privately to Debian."
  - date: 2026-12-24
    text: "Debian's security team removes the code in version 2.3-53.1. Google publishes the details on the oss-security mailing list, and the flaw gets the number CVE-2026-159651."
  - date: 2026-12-25
    text: "Ubuntu releases the fixed 2.3-50ubuntu1.1. Kali takes Debian's fixed 2.3-53.1."
attack:
  - tactic: "Initial access"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Put the backdoor into the anacron package itself, dressed up as a feature, so Linux distributions shipped it to users."
  - tactic: "Stealth"
    id: T1027
    name: "Obfuscated Files or Information"
    text: "Hid the secret hash, encoded in Base64, inside an error message in the source code."
detect:
  - "Run `apt-cache policy anacron` and read the Installed line. Versions 2.3-46 to 2.3-53 carry the backdoor, and “(none)” means anacron isn't installed."
  - "Mind the Ubuntu trap: 2.3-50ubuntu1 is affected, but 2.3-50ubuntu1.1 is fixed. They differ only by “.1”."
  - "Look in /tmp for files named `anacron-` plus seven characters that are exactly 4,096 bytes. Google's post gives the payload's SHA-256 hash to compare."
  - "Finding nothing proves little. The file can be deleted after use, and Tenable makes the same point about other traces."
check:
  - "Update to the fixed package: 2.3-53.1 on Debian testing, unstable and Kali, or 2.3-50ubuntu1.1 on Ubuntu 26.10. Then check the version again."
  - "Updating removes the backdoor, but it doesn't show whether it was used. If other people or untrusted software could write files on the machine, review it for signs of a break-in."
  - "Check systems built on Debian testing too. Tenable lists Raspbian testing, SparkyLinux Rolling and Vanilla OS among those with an affected version."
  - "Keep servers on stable or LTS releases. New code reaches testing versions first, and none of the stable releases got this one."
unknown:
  - "Who is behind the contributor's account, and why it was done."
  - "Whether anyone used the backdoor. No attacks have been reported, but Tenable notes that “does not mean it was never used”."
  - "What the payload is. Google guesses a small first program that downloads more code."
  - "How many machines ran an affected version."
jobs: [security-administrator, incident-responder, devsecops-engineer, threat-hunter, malware-analyst, secure-developer]
topics: [software-supply-chain, supply-chain-attacks, linux-hardening, linux-administration, patch-management, secure-code-review]
sources:
  - name: "oss-security: backdoor in upstream anacron since Dec 2025"
    url: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
  - name: "Tenable: CVE-2026-159651: Frequently asked questions about the anacron supply chain backdoor"
    url: "https://www.tenable.com/blog/cve-2026-159651-frequently-asked-questions-about-the-anacron-supply-chain-backdoor"
  - name: "BleepingComputer: Google finds year-old Anacron backdoor affecting Debian, Ubuntu, Kali Linux"
    url: "https://www.bleepingcomputer.com/news/security/google-finds-year-old-anacron-backdoor-affecting-debian-ubuntu-kali-linux/"
  - name: "Security Affairs: CVE-2026-159651: Google Uncovers Hidden Root Backdoor in Linux Anacron"
    url: "https://securityaffairs.com/206448/security/cve-2026-159651-google-uncovers-hidden-root-backdoor-in-linux-anacron.html"
---

Anacron is an old helper for Linux. Cron runs jobs at fixed times, but only if the computer is on. Anacron catches up on daily, weekly and monthly jobs when a computer that was off starts again. Its original project is no longer maintained, so Debian looks after its own copy.

In November 2025 a contributor asked for a new feature: check each job's hash before running it. It sounds like a security improvement. The same contributor then wrote the code. It went into version 2.3-46 on 18 December 2025, and it had a second, hidden purpose.

The hidden part looks for a file in /tmp named `anacron-` plus seven characters taken from the clock. If the file is exactly 4,096 bytes and its hash matches one hidden in an error message, anacron runs its contents as root. Only one file fits, and what it contains is unknown. Another small change keeps all this out of anacron's log output.

Google's security team found it during an audit of Debian packages and told Debian on 23 December. Debian removed the code the next day. Like the xz backdoor of 2024, it never reached a stable release. But testing versions, Kali and Ubuntu 26.10 carried it for up to a year. And /tmp is a folder that ordinary users and programs can usually write to.
