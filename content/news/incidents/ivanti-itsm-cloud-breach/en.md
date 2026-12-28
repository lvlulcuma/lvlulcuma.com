---
# An incident breakdown → lvlulcuma.com/en/news/incidents/ivanti-itsm-cloud-breach/
title: "Ivanti ITSM: how keys stored in a help desk opened customers' mailboxes"
dek: "In December 2026 attackers reached the credentials kept in Ivanti's cloud help desk and used them to search customers' email for passwords."
type: accounts
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-21        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Customers of Ivanti IT Service Management (formerly Ivanti Neurons for ITSM) in Ivanti's cloud, and the Microsoft tenants they had connected to it. Ivanti hasn't said how many were affected."
sector: "Any organization that runs its IT help desk in Ivanti's cloud"
entry: "Not known yet for Ivanti itself. It hasn't said how the attackers reached the database of credentials that customers shared with ITSM, and it doesn't believe a zero-day was used. Into customers' Microsoft tenants, they signed in with the stolen app secrets, so no user and no second sign-in step were involved."
impact: "Ivanti's whole ITSM cloud has been offline since 21 December, with no date for its return. In customers' tenants the attackers read directory data, added their own keys and searched mailboxes for passwords. Ivanti says hundreds of customers reported attempts, but not how many succeeded."
timeline:
  - date: 2026-12-17
    text: "Ivanti sees the first suspicious activity. At first it is limited to its ITSM cloud in the Washington region."
  - date: 2026-12-18
    text: "At 08:13 UTC comes the earliest successful sign-in Microsoft found. The attackers use the secret of an app called “Ivanti Entra ID Connector” in a customer's tenant."
  - date: 2026-12-18
    text: "From 18 to 21 December the attackers add their own secrets and certificates to other apps in several tenants."
  - date: 2026-12-19
    text: "At 22:16 UTC a wider wave of sign-ins begins. It uses 23 addresses that all point to Hong Kong and lasts about 7.5 hours."
  - date: 2026-12-20
    text: "Ivanti sees the activity in more of its environments and decides to suspend the whole service."
  - date: 2026-12-21
    text: "At 03:20 UTC Ivanti's advisory says every ITSM cloud environment is suspended. Customers should treat the credentials they shared as compromised. Moving them to the backup site isn't possible, Ivanti says."
  - date: 2026-12-21
    text: "Microsoft Threat Intelligence says it tracks the campaign as Storm-3429."
  - date: 2026-12-22
    text: "Microsoft publishes a full report with hunting queries and the attackers' IP addresses."
  - date: 2026-12-23
    text: "The security firms Expel and Nomios share what they saw at customers. In one case, Expel counted 11 mailbox searches and 53 messages read."
attack:
  - tactic: "Resource development"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "Microsoft assesses that an agentic offensive framework, an AI tool that runs the attack steps, automated the campaign."
  - tactic: "Initial access"
    id: T1199
    name: "Trusted Relationship"
    text: "Came in through the connections customers had set up between Ivanti's help desk and their Microsoft tenants."
  - tactic: "Initial access"
    id: T1078.004
    name: "Valid Accounts: Cloud Accounts"
    text: "Signed in as the integration apps with stolen client secrets, from cloud servers whose addresses kept changing."
  - tactic: "Discovery"
    id: T1087.004
    name: "Account Discovery: Cloud Account"
    text: "Listed users, groups, admin roles, apps and, where allowed, managed devices through Microsoft Graph."
  - tactic: "Persistence"
    id: T1098.001
    name: "Account Manipulation: Additional Cloud Credentials"
    text: "Added their own secrets and certificates to other apps. Some of the new secrets were valid until December 2028."
  - tactic: "Collection"
    id: T1114.002
    name: "Email Collection: Remote Email Collection"
    text: "Searched mailboxes for words like “password”, “vpn” and “api key”, then downloaded the full messages."
detect:
  - "In Entra ID, review sign-ins by apps (service principals) since 17 December. Look at successful and failed ones apart, with their addresses."
  - "Sign-ins from outside Azure and your own networks need an explanation. Microsoft calls them “a reason to investigate, not proof of compromise”."
  - "A failed sign-in with error AADSTS7000215 (invalid client secret) can mean someone tried a secret you had already replaced, Ivanti says."
  - "In the Entra audit logs, look for new secrets or certificates on apps (“Add service principal credentials”) that nobody on your team added."
  - "In the Microsoft Graph activity logs, look for an app that lists users and roles, searches mailboxes or reads whole messages."
  - "Export the logs now. Entra keeps sign-in logs for 7 days on the free tier and 30 days on P1 or P2."
  - "Don't rely on the published IP list alone. Microsoft warns that cloud addresses are easy to replace."
check:
  - "Replace every credential you stored in Ivanti's ITSM cloud. Ivanti says to start with email and collaboration connectors and identity systems."
  - "Do it yourself. Microsoft notes that Ivanti can't switch these apps off or change their secrets for you."
  - "Remove secrets and certificates you didn't add, or the attackers keep their way in after you change the original keys."
  - "If an app was misused, Microsoft advises disabling it first instead of deleting it, so the evidence stays."
  - "Change any password or key that sits in the mail the attackers searched."
  - "Limit which mailboxes each app can read, for example with Exchange's RBAC for Applications."
  - "If you run ITSM on your own servers, Ivanti advises switching off its Anonymous User function as a precaution."
unknown:
  - "How the attackers got into Ivanti's database, and who they are."
  - "How many customers' tenants they entered, and how much mail they read."
  - "Which AI framework ran the attack. Ivanti names ARTEX, but Microsoft's report doesn't say."
  - "Whether data other than credentials and email was taken."
  - "When Ivanti's ITSM cloud will be back."
jobs: [incident-responder, cloud-security-engineer, iam-engineer, soc-analyst, threat-hunter, third-party-risk-analyst]
topics: [third-party-incidents, workload-identity, secrets-management, cloud-iam, cloud-logs, ai-enabled-threats]
sources:
  - name: "Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access"
    url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
  - name: "CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools"
    url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
  - name: "CSO Online: Ivanti takes ITSM cloud service offline, urges customers to rotate credentials"
    url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customers-to-rotate-credentials.html"
---

A help desk tool has to talk to many systems. It opens tickets, looks up users, sends mail and checks devices. So customers of Ivanti's cloud ITSM gave it the keys it needed. Those were passwords, API keys and app secrets for Microsoft 365, identity systems and more. Ivanti kept them in one database. In December 2026 someone reached it.

The keys worked like passwords for apps. With them, the attackers signed in to customers' Microsoft tenants as Ivanti's own connector apps. Nobody saw a prompt, and no second step was asked for. Microsoft Graph, the interface programs use to read Microsoft 365 data, then answered their questions: who works here, who is an admin, which apps exist.

Next, they made sure they could come back. They added their own secrets and certificates to other apps, so changing the stolen keys alone wouldn't lock them out. Then they went looking for more keys. They searched mailboxes for words like “password”, “secret” and “connection string”, and downloaded what they found.

Microsoft thinks an AI framework ran the steps. Ivanti switched its whole ITSM cloud off, and it can't fix the customers' side for them. Every customer has to replace the keys it handed over, and check that the attackers didn't leave keys of their own.
