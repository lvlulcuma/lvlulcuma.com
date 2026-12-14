---
# An incident breakdown → lvlulcuma.com/en/news/incidents/hashicorp-ci-breach/
title: "HashiCorp: hijacked bot accounts steal build secrets, then HCP Terraform goes dark"
dek: "On 7 December 2026, HashiCorp disclosed malicious activity in its continuous integration systems, where two GitHub bot accounts had run build jobs that sent secrets to attackers. On 9 December it found unauthorized access in HCP Terraform, its hosted Terraform service, and suspended it."
type: supply-chain
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-07        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "HashiCorp, an IBM company, and its customers: organizations using HCP Terraform, and anyone who installs Terraform, Vault, Packer, Consul or other HashiCorp software and HashiCorp's own Terraform providers. HashiCorp says self-managed products aren't affected by the HCP Terraform break-in."
sector: "Software (cloud infrastructure and secrets management tools)"
entry: "In the build systems: two of HashiCorp's GitHub bot accounts pushed branches with secret-stealing build jobs, Aikido found. How the accounts were taken over isn't known. In HCP Terraform: not known yet."
impact: "Secrets from the build systems reached the attackers. Aikido says they appear to include credentials for publishing and signing releases, plus tokens for Artifactory, the Terraform Registry, GitHub and the developer website, and cloud keys. HashiCorp found no stolen signing key and no tampered release. HCP Terraform has been offline since 9 December, and a small subset of customers was affected."
timeline:
  - date: 2026-12-05
    text: "Aikido: at 13:59 UTC the bot account hc-github-team-secure-vault-core pushes a branch to the Vault repository with a build job that posts eight secrets to an outside tunnel. More branches follow that day, from it and from a second bot account, hashibot-web."
  - date: 2026-12-05
    text: "HashiCorp identifies potentially malicious activity in its continuous integration (CI) systems."
  - date: 2026-12-07
    text: "Aikido publishes its analysis. HashiCorp publishes security bulletin HCSEC-2026-64, restricts new software releases, begins rotating the affected credentials and shares indicators of compromise."
  - date: 2026-12-08
    text: "HashiCorp says it found no evidence that published releases were compromised or that its Signore1 signing key was stolen, and no unauthorized release signing between 4 and 8 December. It tells customers to pin Terraform dependencies and pause automatic upgrades."
  - date: 2026-12-09
    text: "HashiCorp reports unauthorized access inside HCP Terraform and suspends the service. It says its releases on releases.hashicorp.com and IBM Passport Advantage are verified as authentic."
  - date: 2026-12-11
    text: "HashiCorp says HCP Terraform stays suspended for security hardening before it's restored, and that a small subset of customers was affected and has been notified directly."
attack:
  - tactic: "Initial access"
    id: T1078
    name: "Valid Accounts"
    text: "Used two of HashiCorp's own GitHub bot accounts to push code to its repositories. How the accounts were obtained isn't known."
  - tactic: "Execution"
    id: T1677
    name: "Poisoned Pipeline Execution"
    text: "Pushed branches to 12 repositories with GitHub Actions workflows and Go test files that ran on push or through pull requests and read the secrets the build could reach."
  - tactic: "Exfiltration"
    id: T1567.004
    name: "Exfiltration Over Web Service: Exfiltration Over Webhook"
    text: "Posted the stolen secrets to webhook.site addresses and lhr.life tunnels."
detect:
  - "Check your logs and network traffic against HashiCorp's indicators: `154.192.25[.]245`, `32.197.127[.]15`, `84.75.40[.]249`, `euploading[.]com` and `app.lhr[.]life`."
  - "In your own GitHub organization, look in the audit log for bot or automation accounts pushing branches, opening pull requests or starting workflows outside their usual pattern, especially branches that appear and disappear within minutes."
  - "Alert when build runners send data to webhook.site or to tunnel services such as lhr.life; normal builds rarely need them."
  - "HCP Terraform customers: review AWS CloudTrail, Azure Activity Log and Google Cloud Audit Logs for actions made with Terraform's credentials that don't match your own runs."
check:
  - "Pin Terraform providers with a committed `.terraform.lock.hcl` file, and get HashiCorp software and providers only from official channels such as the Terraform Registry."
  - "Pause automatic upgrades of Terraform, its providers and other HashiCorp software (Dependabot, Renovate, `terraform init -upgrade`, `latest` tags) until HashiCorp ends its investigation."
  - "Before you adopt a new HashiCorp release, check that it has a matching tag, changelog and announcement. With signing credentials exposed, a valid signature alone isn't enough, Aikido says."
  - "HCP Terraform customers: list the credentials kept there (workspace variables, variable sets, state, user, team and agent tokens, connected repositories) and how fast you can change each one. If HashiCorp confirms your secrets were taken, rotate cloud credentials first."
  - "Limit where your build secrets can be used from. HashiCorp's own Vault refused logins from GitHub-hosted runners, which blocked part of this attack, Aikido says."
unknown:
  - "How the attackers took over the two bot accounts."
  - "How they got into HCP Terraform, and whether that's connected to the CI break-in. HashiCorp hasn't said."
  - "Which customers' secrets or Terraform state were reached in HCP Terraform, beyond the “small subset” told directly."
  - "Which of the stolen credentials were used, and whether all of them have been replaced. HashiCorp says it's rotating them."
  - "When HCP Terraform will be back."
  - "Who is behind it. Nobody has named a group."
jobs: [devsecops-engineer, cloud-security-engineer, incident-responder, appsec-engineer, threat-intelligence-analyst]
topics: [ci-cd-security, software-supply-chain, secrets-management, supply-chain-attacks, cloud-incident-response, third-party-incidents]
sources:
  - name: "HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)"
    url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844"
  - name: "Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk"
    url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
  - name: "Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access"
    url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
  - name: "BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services"
    url: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
  - name: "Cloud Security Alliance: Exposed Release Credentials: HashiCorp CI Bot Compromise and Signature Trust"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hashicorp-ci-bot-signing-key-theft-2026121/"
  - name: "Techzine: HashiCorp suspends cloud services following cyberattack"
    url: "https://www.techzine.eu/news/security/146488/hashicorp-suspends-cloud-services-following-cyberattack/"
---

HashiCorp, owned by IBM, makes some of the most widely used tools for running cloud infrastructure. Terraform describes a company's servers, networks and accounts as code and builds them; Vault stores and hands out secrets such as passwords and keys. HashiCorp's continuous integration (CI) systems build, test and publish this software, so they hold the credentials that publish and sign its releases.

On 5 December 2026, two of HashiCorp's GitHub bot accounts started pushing branches to 12 of its repositories, the security firm Aikido found. The branches carried build jobs that ran automatically and sent the secrets they could reach to webhook.site addresses and lhr.life tunnels. The commits named “Vault Automation” with an ibm.com address as their author but weren't signed, and most branches were deleted within minutes. According to Aikido, the secrets that left include credentials for publishing and signing releases, tokens for Artifactory, the Terraform Registry, GitHub and the developer website, and cloud keys. Some attempts failed: HashiCorp's own Vault refused logins from GitHub-hosted runners, and GitHub held back some suspicious runs.

HashiCorp disclosed the incident on 7 December and restricted new releases. A day later it said it had found no evidence that published releases were compromised or that its Signore1 signing key was stolen, and no unauthorized release signing between 4 and 8 December. It has since verified its official releases and its own Terraform providers and Vault plugins. Until the investigation ends, it asks customers to pin their Terraform dependencies, use official channels and avoid automatic upgrades, because stolen publishing credentials could be used to push a fake update.

On 9 December HashiCorp said it had found unauthorized access inside HCP Terraform, its hosted Terraform service, and switched it off. Companies keep cloud credentials, variables and Terraform state there, so that service is a valuable target. HashiCorp hasn't said how the attackers got in or whether it's linked to the CI break-in. On 11 December the service was still suspended, and HashiCorp said a small subset of customers was affected and had been told directly. Self-managed Vault, Terraform and other HashiCorp products aren't affected by the HCP Terraform break-in, it says.
