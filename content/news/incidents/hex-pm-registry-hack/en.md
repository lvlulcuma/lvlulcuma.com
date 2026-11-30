---
# An incident breakdown → lvlulcuma.com/en/news/incidents/hex-pm-registry-hack/
title: "Hex.pm hacked: 69 requests and 13 minutes inside Elixir's package registry"
dek: "On 24 November 2026, the Hex team said an attacker had used a hole dating from 2016 to run commands on six hex.pm web servers for 13 minutes the evening before; Hex found no tampered packages but can't rule out that email addresses, password hashes and 2FA secrets were read."
type: supply-chain
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-24        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "Hex (hex.pm), the package registry for Elixir, Erlang and Gleam, and its users: anyone with a hex.pm account and every project that downloads packages from it"
sector: "Open-source software (package registry)"
entry: "CVE-2026-129514 in the hexpm web app: a parser decoded request bodies in Erlang's term format before routing and login checks, so crafted values sent without logging in reached code that ran operating system commands"
impact: "Commands run on six production web servers for 13 minutes. Hex found no changed packages, registry files or database rows, but the attacker may have read email addresses, password hashes, API key hashes, 2FA secrets, sessions and audit logs. Every user was logged out, and credentials were rotated except the registry signing key."
timeline:
  - date: 2016-02-23
    text: "Context: a safety check is removed from hex.pm's request handling, opening the hole, according to the project's history."
  - date: 2026-11-19
    text: "From this day, the attacker's addresses repeatedly download the libraries hex.pm is built from. Hex reads it as the attacker building a local copy to test against."
  - date: 2026-11-23
    text: "Between 18:16 and 18:29 UTC, 69 malicious requests reach hex.pm and six web servers run the attacker's commands. Hex's error tracker logs the first at 18:16:00."
  - date: 2026-11-23
    text: "At 18:27 UTC a firewall rule goes in against the attacker's traffic, in full effect by 18:33. Between 18:30 and 18:31 every server is replaced with a patched build."
  - date: 2026-11-23
    text: "At 18:49 UTC the AWS access key the servers used is switched off. By 20:21, most infrastructure credentials have been rotated."
  - date: 2026-11-23
    text: "At 19:07 UTC an email arrives reporting the same vulnerability, after the fix is already live."
  - date: 2026-11-23
    text: "Between 22:58 and 23:26 UTC, Hex reports a personal data breach to IMY, Sweden's data protection authority, and notifies CISA and ENISA."
  - date: 2026-11-24
    text: "By 10:42 UTC every credential the attacker could have read has been rotated, including the database password, except the registry signing key and a few low-impact secrets."
  - date: 2026-11-24
    text: "Hex publishes the incident, and CVE-2026-129514 is published at 13:48 UTC. The same day the Ash framework fixes the same kind of bug (CVE-2026-124283, in ash 3.38.0)."
attack:
  - tactic: "Initial access"
    id: T1190
    name: "Exploit Public-Facing Application"
    text: "Sent crafted Erlang-term request bodies to hex.pm without logging in (CVE-2026-129514)."
  - tactic: "Execution"
    id: T1059
    name: "Command and Scripting Interpreter"
    text: "Ran operating system commands on six web servers as the user the Erlang virtual machine runs as."
detect:
  - "If you run your own hexpm, look for unauthenticated POST requests with the content type `application/vnd.hex+erlang` that ended in HTTP 500: the exploit requests did, according to the Cloud Security Alliance and Cyber Kendra."
  - "In Elixir code, look for untrusted input decoded with `binary_to_term`, even in its “safe” mode: Hex says the safe decoder still lets struct values through."
  - "Hex's error tracker recorded every exploit request. Make sure crashes in request parsing reach someone who reads them."
  - "hex.pm users: be wary of emails about this incident. Hex asks you to check that links lead to `hex.pm` and to forward suspicious ones to security@hex.pm."
check:
  - "Change your hex.pm password and reset 2FA at hex.pm/dashboard/security (Setup New App, under Authenticator App), then store the new recovery codes."
  - "Fetch packages only from repo.hex.pm, not third-party mirrors, until the new Hex clients ship. Then run `mix local.hex --force` and update rebar3 or Gleam if you use them."
  - "Running your own hexpm? Deploy the fix (commit 379b0a2). Apps that use Ash should update to ash 3.38.0 or later."
  - "API keys don't need rotating, Hex says: they're random 128-bit values stored only as HMAC-SHA256 hashes."
unknown:
  - "Whether the attacker read the database. Database reads, environment variable reads and shell commands weren't logged."
  - "Whether private packages or private documentation were read from storage."
  - "Whether the registry signing key was taken. It hasn't been rotated, because Hex's current system can't rotate it; a new signing system is being built."
  - "Why one worker server sent data at 0.47 MB/s, against a usual maximum of 0.29 MB/s."
  - "Who the attacker was, and whether the 19:07 email came from them."
jobs: [appsec-engineer, devsecops-engineer, incident-responder, secure-developer]
topics: [software-supply-chain, supply-chain-attacks, secure-code-review, secrets-management, data-breach-response]
sources:
  - name: "Hex: Security incident on hex.pm"
    url: "https://hex.pm/blog/security-incident-on-hexpm"
  - name: "Cloud Security Alliance: Hex.pm Registry Server Compromise: When the Registry Is the Target"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hexpm-registry-server-compromise-20261125/"
  - name: "SOCRadar: Hex.pm RCE (CVE-2026-129514) Exploited in Server Attack"
    url: "https://socradar.io/blog/hex-pm-rce-cve-2026-129514-exploited/"
  - name: "Ostorlab: Hex.pm Registry RCE, Exploited in the Wild (CVE-2026-129514)"
    url: "https://blog.ostorlab.co/hexpm-registry-rce-exploited-cve-2026-129514.html"
  - name: "Cyber Kendra: Hex.pm Breach: CVE-2026-129514 Exploited, Reset Your 2FA"
    url: "https://www.cyberkendra.com/2026/11/hex-pm-breach-cve-2026-129514.html"
---

Hex is the package registry for the Elixir and Erlang programming languages and for Gleam. Developers' tools download ready-made libraries from it automatically, so whoever could change what hex.pm serves could reach a great many projects at once.

On the evening of 23 November 2026, between 18:16 and 18:29 UTC, an attacker sent 69 crafted requests to hex.pm. The site's web app decoded request bodies in Erlang's own data format before it checked who was asking, using a “safe” decoder that still let a certain kind of value through. Passed along through code that prints values and talks to the database, those values ended in operating system commands on six web servers. Hex says a safety check that would have stopped this was removed in 2016, and that downloads since 19 November suggest the attacker built a copy of hex.pm to practice on.

The team blocked the attacker's traffic and replaced every server with a patched build within about 15 minutes of the first request, then rotated credentials through the night and reported the breach to Sweden's data protection authority, CISA and ENISA. Hex then checked what the attacker could have changed: 23 new releases matched the audit log, 62 package files and 186 registry files matched their checksums and database records, and a database copy from just before the attack, compared row by row, explained every difference. It found no shells and no sign the attacker kept access.

What Hex can't rule out is that data was read, because database reads aren't logged: email addresses, password hashes, API key hashes, 2FA secrets, sessions and audit logs. So everyone was logged out and asked to change their password and set up 2FA again. The registry signing key couldn't be rotated, so Hex is building a new signing system and asks users to fetch packages only from repo.hex.pm until new clients ship.
