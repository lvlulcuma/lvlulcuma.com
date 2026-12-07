---
# An incident breakdown → lvlulcuma.com/en/news/incidents/teamcity-agent-auth-bypass/
title: "A TeamCity flaw lets anyone pose as a build agent, and attackers tried it a day later"
dek: "On 2 December 2026, JetBrains fixed CVE-2026-136858, a critical flaw that lets an attacker who isn't logged in impersonate a trusted build agent in TeamCity On-Premises. On 3 December, watchTowr saw the first attempts to exploit it in its honeypots."
type: vulnerability
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-02        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Organizations running TeamCity On-Premises, JetBrains' self-hosted CI/CD server, that haven't updated yet, above all those whose servers are reachable from the internet. TeamCity Cloud was already fixed by JetBrains."
sector: "Software development (CI/CD)"
entry: "CVE-2026-136858, an authentication bypass in how TeamCity registers build agents. Anyone who can reach the server over HTTP or HTTPS and guess a valid agent ID, which usually starts at 1, can pose as that agent."
impact: "No confirmed break-in yet. An attacker who succeeds could receive builds meant for a trusted agent and read the secrets sent with them, fake build results, or publish tampered files that other builds and customers then use."
timeline:
  - date: 2026-11-24
    text: "The researcher Jiawei Guo privately reports the flaw to JetBrains."
  - date: 2026-12-02
    text: "JetBrains fixes it in TeamCity On-Premises 2026.1.7, 2026.2.3 and 2026.3, releases a security patch plugin for older versions and publishes CVE-2026-136858, rated 9.1 out of 10. It says it isn't aware of any exploitation and shares indicators to look for."
  - date: 2026-12-03
    text: "watchTowr's honeypots record the first attempts to exploit the flaw, with attackers guessing build agent IDs."
  - date: 2026-12-04
    text: "watchTowr publishes its analysis, and SecurityWeek and BleepingComputer report exploitation attempts a day after disclosure."
attack:
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Tried CVE-2026-136858 against internet-facing TeamCity servers in watchTowr's honeypots, guessing build agent IDs to take an agent's place."
detect:
  - "Search `teamcity-server.log` for messages about an existing agent with a different authorization token. An empty token is expected; a non-empty one may be a takeover attempt."
  - "For each hit, review that agent's connection history, source IP and hostname, and the builds it ran around that time, to see whether the attempt worked."
  - "Save the server logs and build results before you change anything, so the evidence is still there to investigate."
check:
  - "Update TeamCity On-Premises to 2026.1.7, 2026.2.3 or 2026.3. If you can't yet, install JetBrains' security patch plugin: it works on TeamCity 2021.2 and later and needs no restart."
  - "Until you patch, let `/app/agents` and the paths under it through your reverse proxy only from your real build agents' IP addresses, including cloud agents and NAT addresses."
  - "If an agent may have been taken over, rotate every credential passed to its builds and treat their artifacts as untrusted until they're checked."
  - "Keep TeamCity off the open internet: allow it only from trusted networks or through a VPN, and run the server and agents on separate machines."
  - "Patch internet-reachable servers first, then those whose builds handle credentials or publish artifacts."
unknown:
  - "Whether any real TeamCity server has been taken over. watchTowr saw attempts in its honeypots; no successful break-in has been reported."
  - "Who is behind the attempts. watchTowr says the same attacker earlier used PHP2Shell, a flaw in Palo Alto Networks firewalls, against its honeypots, but hasn't named it."
  - "How many TeamCity servers are reachable online and still unpatched."
  - "The root cause. JetBrains hasn't published the technical details."
jobs: [devsecops-engineer, vulnerability-analyst, soc-analyst, incident-responder, appsec-engineer]
topics: [ci-cd-security, software-supply-chain, patch-management, secrets-management, vulnerability-prioritization]
sources:
  - name: "watchTowr: CVE-2026-136858: Exploited Auth Bypass in JetBrains TeamCity"
    url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/"
  - name: "Help Net Security: Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)"
    url: "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/"
  - name: "SecurityWeek: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure"
    url: "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
  - name: "BleepingComputer: Critical JetBrains TeamCity flaw exploited to hijack build agents"
    url: "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/"
---

TeamCity is JetBrains' CI/CD server: it builds, tests and ships software. The server hands each job to a build agent, a machine that fetches the code, compiles it, runs the tests and publishes the result, and it sends along whatever the job needs: deployment keys, cloud tokens, registry passwords. Companies can use JetBrains' hosted TeamCity Cloud or run TeamCity On-Premises themselves.

On 2 December 2026, JetBrains fixed CVE-2026-136858, a flaw in how TeamCity On-Premises registers build agents. Someone who can reach the server, without any account, can pose as one of its existing, trusted agents. All they need is a valid agent ID, and these usually start at 1. The researcher Jiawei Guo had reported it privately on 24 November. The flaw is rated 9.1 out of 10, and JetBrains hasn't published its root cause.

A fake agent gets the builds meant for the real one. That means it can read the secrets passed with them, report false build results, or publish tampered files. If other builds or customers use those files, the attack becomes a supply chain attack.

One day after the fix, on 3 December, watchTowr's honeypots recorded the first attempts to exploit the flaw, with attackers guessing agent IDs. watchTowr says the same attacker had earlier used PHP2Shell, a Palo Alto Networks firewall flaw, against its honeypots. No successful break-in has been reported. Criminal and state-backed groups have gone after TeamCity servers before through older flaws, CVE-2023-42793 and CVE-2024-27198, and this is the second critical TeamCity flaw that needs no login fixed in just over four months.
