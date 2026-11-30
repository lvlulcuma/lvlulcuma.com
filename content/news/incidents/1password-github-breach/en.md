---
# An incident breakdown → lvlulcuma.com/en/news/incidents/1password-github-breach/
title: "1Password's GitHub breach: copied code and customer records, but no vaults"
dek: "On 25 November 2026, 1Password said an attacker had used an employee's corporate GitHub account to copy source code, push malicious code to backend services and copy account records of a subset of customers, while vault contents were never reachable."
type: accounts
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-25        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "1Password, the password manager, and a subset of its customers. 1Password hasn't said how many, or whether individual, family or business accounts were affected."
sector: "Software and security (password management)"
entry: "An employee's corporate GitHub account. 1Password says it revoked a stolen token, but hasn't said how the attacker got access."
impact: "Source code from private repositories copied; malicious code pushed to backend services; account records of some customers copied (names, sign-in email addresses, account and user IDs, creation and last sign-in times, public keys, SRP parameters, some invitation and recovery tokens); access to the CI/CD system. No vault contents, account passwords or Secret Keys."
timeline:
  - date: 2026-11-19
    text: "1Password begins investigating signs that an attacker has gained access to an employee's corporate GitHub account."
  - date: 2026-11-25
    text: "1Password publishes what happened: source code copied, malicious code pushed to backend services, account records of a subset of customers copied, and vault contents never reachable."
  - date: 2026-11-25
    text: "1Password says it has disabled the GitHub account, revoked the stolen token, removed the access the attacker created, rotated or revoked internal credentials that may have been exposed and restored clean versions of the affected service. A root cause analysis is promised in the coming weeks."
  - date: 2026-11-26
    text: "SecurityWeek, Help Net Security and The Hacker News report the breach. 1Password still hasn't said how many customers were affected."
attack:
  - tactic: "Initial access"
    id: T1078
    name: "Valid Accounts"
    text: "Got into an employee's corporate GitHub account."
  - tactic: "Lateral movement"
    id: T1550.001
    name: "Use Alternate Authentication Material: Application Access Token"
    text: "Used a stolen token, which 1Password revoked while shutting the attacker out."
  - tactic: "Collection"
    id: T1213.003
    name: "Data from Information Repositories: Code Repositories"
    text: "Copied source code from 1Password's private repositories."
detect:
  - "In your code platform's audit log, watch for an employee account that suddenly clones many private repositories, creates tokens, keys or apps, or signs in from somewhere new."
  - "Alert on code that reaches production branches or deploy pipelines outside the normal review, especially from accounts that don't usually deploy."
  - "1Password users: expect phishing that mentions invitations, account recovery or this incident. 1Password says it will never ask for your account password or Secret Key, and that you should enter them only in its app or on its website."
check:
  - "Treat CI/CD as one of your most sensitive systems: limit who can change pipelines, keep its secrets short-lived, and rotate them after any suspected access, as 1Password did."
  - "Review which tokens can read your private repositories. Prefer short-lived tokens limited to what each job needs."
  - "Make one-time codes that protect invitations and account recovery hard to guess: 1Password lengthened its codes from six digits to ten letters and digits."
  - "If your team uses 1Password, nothing needs updating, but warn staff about the phishing risk and tell them to report suspicious messages to support@1password.com."
unknown:
  - "How the attacker got into the employee's GitHub account, and how the token was stolen."
  - "How many customers' records were copied, and which kinds of accounts they belong to."
  - "When the intrusion began and when the attacker was shut out. 1Password's post gives only the day its investigation started."
  - "Who was behind it. No group has claimed it."
  - "What exactly the malicious code pushed to backend services did. 1Password's root cause analysis is due in the coming weeks."
jobs: [incident-responder, devsecops-engineer, appsec-engineer, threat-hunter, iam-engineer]
topics: [ci-cd-security, token-security, secrets-management, software-supply-chain, phishing-analysis]
sources:
  - name: "1Password: Update on a security incident involving 1Password's backend systems"
    url: "https://1password.com/blog/update-on-nov-2026-security-incident"
  - name: "SecurityWeek: 1Password Breach Exposes Customer Data, Internal Source Code"
    url: "https://www.securityweek.com/1password-breach-exposes-customer-data-internal-source-code/"
  - name: "Help Net Security: 1Password breached through hijacked employee GitHub account, customer names and emails stolen"
    url: "https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/"
  - name: "The Hacker News: 1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach"
    url: "https://thehackernews.com/2026/11/1password-hacked-customer-data-and.html"
---

1Password is a password manager: it keeps people's passwords and other secrets in encrypted vaults. On 25 November 2026, the company said that on 19 November it had begun investigating signs that an attacker had gained access to an employee's corporate account on GitHub, where it keeps its code.

According to 1Password, the attacker used the account to reach source code and push malicious code to backend services. That code downloaded administrative data about customers. The attacker copied account records of a subset of customers: names and the email addresses they sign in with, account and user identifiers, when each account was created and last used, public keys, parameters of the SRP sign-in protocol, and some non-secret metadata. For a small number of users who were being invited, set up or recovering an account, the records also held tokens from those emails. A token works only together with an SSO sign-in or a six-digit code, and 1Password notified those users. The attacker also copied source code from private repositories and reached the CI/CD system that builds and ships 1Password's software.

1Password says vault contents, the keys that protect vaults and account recovery keys were never accessed or available to the attacker, and that its apps and browser extensions weren't affected. It doesn't store users' account passwords or Secret Keys, and says the SRP parameters can't be used to get into an account, so users don't need to change anything. It disabled the GitHub account, revoked the stolen token, rotated internal credentials, restored clean versions of the affected service, added detections and lengthened invitation and recovery codes from six digits to ten letters and digits. Independent experts are checking the clean-up.

What 1Password hasn't said yet is how the GitHub account was taken over, how many customers were affected and who did it. The main risk for users now is phishing: the attacker knows who uses 1Password and with which email address.
