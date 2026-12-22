---
title: "Set up Burp, a test browser and two accounts"
dek: "The setup every later step uses: Burp Suite, a second browser that goes through it, a practice lab and two test accounts."
step: 1
date: 2026-12-17
week: 1
from: 2026-12-14
to: 2026-12-16
hours: 4.33
cwe: []
topics: [web-basics, web-app-testing]
lab: web-app-hacking
visuals:
  # The author's own canvas from this step (Excalidraw), exported as a PNG and converted to WebP.
  traffic:
    kind: drawing
    src: "/bug-bounty/setup/traffic.webp"
    width: 936
    height: 715
    alt: "Hand-drawn diagram of the setup. Top: the victim's Firefox browser shows Juice Shop at 127.0.0.1:3000, and its traffic goes to Burp Suite at 127.0.0.1:8080 and back. Bottom: the attacker's Burp Suite browser does the same."
    caption: "The victim in the Firefox profile, the attacker in Burp's browser. Both go through Burp (<code>127.0.0.1:8080</code>) to Juice Shop (<code>127.0.0.1:3000</code>), so every request shows up in Burp."
  # PortSwigger's getting-started tutorials 1–4 (sources): the four moves and where each lives in Burp.
  moves:
    kind: cards
    cards:
      - title: "Intercept"
        text: "Hold a request before it leaves the browser."
        tags: ["Proxy > Intercept"]
      - title: "Change"
        text: "Edit the held request, then send it on."
        tags: ["Forward"]
      - title: "Resend"
        text: "Send a request again, changed each time."
        tags: ["Repeater"]
      - title: "Scope"
        text: "Keep only the target's traffic in view."
        tags: ["Add to scope"]
  # FoxyProxy's source code (sources): the Options page, its Proxies tab and the Add form's fields.
  foxyproxy:
    kind: window
    title: "FoxyProxy · Options > Proxies > Add"
    head: ["Field", "Enter"]
    rows:
      - ["Title", "Burp"]
      - ["Type", "HTTP"]
      - ["Hostname", "127.0.0.1"]
      - ["Port", "8080"]
    caption: "Then click <strong>Save</strong>, and pick \"Burp\" from FoxyProxy's toolbar button."
  # Mozilla bug 1535581 (sources): Firefox doesn't proxy 127.0.0.1 unless this preference is true.
  localhost:
    kind: window
    title: "about:config"
    head: ["Preference", "Value"]
    rows:
      - ["network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost", "…"]
    mark: 1
    states:
      - { label: "Firefox's default", value: "false", tone: stop }
      - { label: "Set for the lab", value: "true", tone: go }
    caption: "With <code>false</code>, requests to <code>127.0.0.1</code> skip the proxy, so the lab's traffic never reaches Burp."
  # The journal's layout, from the path's plan: one note per bug class, lab, report, target and week.
  journal:
    kind: cards
    layout: rows
    cards:
      - title: "Classes"
        text: "One note per bug class."
        tags: ["Its 5-item checklist"]
      - title: "Labs"
        text: "One note per lab."
        tags: ["What the developer assumed", "The request that broke it", "The one-line fix"]
      - title: "Reports"
        text: "One note per report you read, and the reports log."
        tags: ["date", "program", "class", "feature", "one-line idea", "severity"]
      - title: "Targets"
        text: "One note per program, once you test real ones."
        tags: ["Later on the path"]
      - title: "Weekly log"
        text: "One note per week."
        tags: ["hours per block", "labs solved", "reports read", "ideas tried"]
  week:
    kind: cards
    cards:
      - title: "Learn"
        text: "Read the topic, then do its labs."
        tags: ["2 h"]
      - title: "Redo"
        text: "The next day: the hardest labs again, from memory."
        tags: ["45 min"]
      - title: "Read"
        text: "Disclosed reports, one note each."
        tags: ["45 min"]
      - title: "Build"
        text: "Practice apps and your own small tools."
        tags: ["2½ h"]
      - title: "Notes"
        text: "Close the week: the log and the step."
        tags: ["45 min"]
  # Juice Shop's frontend (sources): the token goes in the Authorization header, after "Bearer ".
  repeater:
    kind: window
    title: "Burp Repeater"
    head: ["Header", "Value"]
    rows:
      - ["Authorization", "…"]
    mark: 1
    states:
      - { label: "As sent", value: "<code>Bearer</code> + the victim's token" }
      - { label: "Replayed", value: "<code>Bearer</code> + the attacker's token" }
    caption: "Click <strong>Send</strong> and compare the two answers. If the request also has a <code>token</code> cookie, swap that too."
  # For the checkpoint below: a request and its response to judge. Made up, and it matches no lab.
  orders:
    kind: window
    title: "Burp Repeater (made up)"
    rows:
      - ["Request", "<code>GET /orders/1042</code>"]
      - ["Token", "the attacker's"]
      - ["Response", "<code>200 OK</code>"]
      - ["In the response", "the victim's name and address"]
    mark: 4
went:
  stats:
    - { n: "4 h 20 min", label: "spent, of about 7 planned" }
    - { n: "2 h", label: "on Burp and its tutorials, the longest part" }
    - { n: "1", label: "snag, fixed in about:config" }
  hours:
    - { part: "Burp and its tutorials", h: 2 }
    - { part: "The journal and calendar", h: 0.5 }
    - { part: "The practice lab", h: 1 }
    - { part: "The two accounts", h: 0.33 }
    - { part: "The notes", h: 0.5 }
  snags:
    - problem: "Juice Shop's traffic from the Firefox testing profile didn't show up in Burp."
      fix: "<code>network.<wbr>proxy.<wbr>allow_hijacking_localhost</code> was still <code>false</code>. Switching it to <code>true</code> in <code>about:config</code> fixed it."
reports:
  - title: "An editor could switch on admin-only workspace features"
    url: "https://hackerone.com/reports/3371414"
    where: "Lovable VDP · HackerOne"
    year: 2025
    paid: "No bounty (a VDP)"
    line: "How easy a feature is to misuse when the server doesn't check the JWT behind the request."
  - title: "A team member with the Program permission could make themselves Admin"
    url: "https://hackerone.com/reports/605720"
    where: "HackerOne's own program"
    year: 2019
    paid: "$2,500"
    line: "Admin permissions left unguarded get used."
  - title: "A normal member could delete boards despite the admins' restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
    where: "Trello · Bugcrowd"
    year: 2025
    paid: "$1,200 · P3"
    line: "Changing one ID can open up an admin-only action."
# The checkpoint before the finish line (docs/claude/bug-bounty-step.md, section 4b). `answer` counts from 1; `see` is the part
# of What to do it goes back to, or a section. Both are the same in every language.
checkpoint:
  - kind: "Fix the setup"
    q: "Juice Shop opens in your Firefox testing profile. Other sites show up in Burp, but Juice Shop doesn't. What do you check first?"
    options:
      - "Burp's CA certificate"
      - "<strong>Intercept</strong>, in case it's on"
      - "<code>network.<wbr>proxy.<wbr>allow_<wbr>hijacking_<wbr>localhost</code>"
      - "Docker, in case the lab stopped"
    answer: 3
    why: "Firefox skips the proxy for <code>127.0.0.1</code> until this is <code>true</code>. The page opens, so the lab is running. The certificate only matters for HTTPS, and Juice Shop uses plain HTTP here."
    see: 2
  - kind: "Spot the risk"
    q: "Three port lines for Juice Shop in <code>compose.yaml</code>. Which one could let other people on the same Wi-Fi open it?"
    options:
      - "<code>\"3000:3000\"</code>"
      - "<code>\"127.0.0.1:3000:3000\"</code>"
      - "<code>\"127.0.0.1:3001:3000\"</code>"
    answer: 1
    why: "With no address in front, Docker opens the port on every network your computer is on. <code>127.0.0.1</code> keeps the app on your own computer. A different first number only changes the port you open."
    see: 3
  - kind: "Read the answer"
    q: "You sent one of the victim's requests again, with the attacker's token. What does the response tell you?"
    pic: orders
    options:
      - "All good: the token was valid, so <code>200</code> is right"
      - "The server doesn't check whose order it is"
      - "The victim's token leaked"
    answer: 2
    why: "A valid token only says who's asking. The server must also check that the order belongs to them. Nothing leaked: the token was the attacker's own. Step 2 is about this kind of bug."
    see: 4
  - kind: "From the reports"
    q: "On HackerOne's own site, the Group Management menu was hidden from a team member. They still made themselves Admin. How?"
    options:
      - "They guessed an admin's password"
      - "An admin added them by mistake"
      - "They opened the page by its address, and it worked"
    answer: 3
    why: "The menu was hidden, but the page behind it still opened. A hidden menu isn't a lock: the server has to check the role on every request."
    see: reports
  - kind: "Follow the money"
    q: "The HackerOne report paid $2,500. The Lovable one was a similar bug and paid nothing. Why?"
    options:
      - "It went to a VDP"
      - "It wasn't a real bug"
      - "Someone had reported it first"
    answer: 1
    why: "A VDP (vulnerability disclosure program) usually gives thanks and recognition, not money. Check which kind of program it is before you start testing."
    see: reports
  - kind: "What next?"
    q: "Only admins can delete boards in this workspace. You test as a member, and your delete is refused. What do you try next?"
    options:
      - "The same delete again, a few hundred times"
      - "Another way to the same result, like moving the board to your own workspace"
      - "Nothing: the check works, so there's no bug here"
    answer: 2
    why: "That's the Trello report. Deleting was blocked, but an edited request moved the board to the member's own workspace, where they could delete it. It paid $1,200. When one door is locked, try the others that lead to the same room."
    see: reports
revisions:
  - date: 2026-12-18
    note: "Adds the 20 minutes the two test accounts took."
  - date: 2026-12-19
    note: "Shorter and plainer, with the clicks in their guides. The journal is now optional, at the end."
  - date: 2026-12-21
    note: "Adds a checkpoint: six quick questions on the setup and the reports."
sources:
  - name: "PortSwigger: Download and install Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install"
  - name: "PortSwigger: Intercepting HTTP traffic with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic"
  - name: "PortSwigger: Modifying HTTP requests with Burp Proxy"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests"
  - name: "PortSwigger: Setting the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope"
  - name: "PortSwigger: Reissuing requests with Burp Repeater"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests"
  - name: "PortSwigger: Using the target scope"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "PortSwigger: Installing Burp's CA certificate in Firefox"
    url: "https://portswigger.net/burp/documentation/desktop/getting-started/proxy-setup/certificate/firefox"
  - name: "Mozilla Support: Manage Firefox profiles"
    url: "https://support.mozilla.org/kb/profile-management"
  - name: "Mozilla bug 1535581: proxying localhost needs network.proxy.allow_hijacking_localhost"
    url: "https://bugzilla.mozilla.org/show_bug.cgi?id=1535581"
  - name: "FoxyProxy Standard for Firefox"
    url: "https://addons.mozilla.org/firefox/addon/foxyproxy-standard/"
  - name: "FoxyProxy: browser extension source code (Options, Proxies, Add and Save)"
    url: "https://github.com/foxyproxy/browser-extension"
  - name: "OWASP Juice Shop: frontend source code (register, login, the token in the Authorization header)"
    url: "https://github.com/juice-shop/juice-shop/tree/master/frontend/src/app"
  - name: "Docker: Port publishing and mapping (which addresses a port opens on)"
    url: "https://docs.docker.com/engine/network/port-publishing/"
  - name: "HackerOne: Understanding Public and Private Bug Bounties and Vulnerability Disclosure Programs"
    url: "https://www.hackerone.com/blog/understanding-public-and-private-bug-bounties-and-vulnerability-disclosure-programs"
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Why this step, why now

Every later step comes down to one move: watch a request, change it, send it again, and see what the app does. Burp
Suite is where that happens, so it comes first. Many bugs, starting with access control in step 2, only show when you
compare two accounts, so this step sets up two.

## What to do

Burp Suite is a proxy: it sits between your browser and a website and shows every request and response. Its free
Community Edition is all this path needs for a long time. How requests, headers and cookies work is on the "How the
web works" topic page, linked below.

<!-- pic: traffic -->

### Burp Suite and its four moves

Install Burp and learn the four moves the whole path uses. All four work in the free edition, in Burp's own browser.

<!-- pic: moves -->

1. Create a free account on the [Web Security Academy](https://portswigger.net/web-security). Its labs and tutorials
   ask you to sign in.
2. Install [Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install)
   with the installer for your system, and start a temporary project with Burp's defaults.
   <!-- guide: install-burp-suite -->
3. Do PortSwigger's first four getting-started tutorials, in order, in Burp's browser (**Proxy > Intercept > Open
   browser**). Skip the two after them: they need the paid edition.
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)

> [!TIP]
> Pages stopped loading? **Intercept** is on: it holds each request until you click **Forward**. Turn it off when you
> only want to watch.

**Done when:** you can intercept, change, resend and scope a request.

### A Firefox testing profile

A second browser that also goes through Burp, so two accounts can be logged in at once. Use it for testing only: no
personal logins, no Sync.
<!-- guide: set-up-firefox-burp -->

1. Create a Firefox profile named "testing".
2. In it, install [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/) and add Burp as a
   proxy:

   <!-- pic: foxyproxy -->
3. Import Burp's CA certificate (from `http://burpsuite`, while Burp runs), so HTTPS sites work.
4. Firefox skips the proxy for `127.0.0.1`, where the lab runs. In this profile's `about:config`, switch this to
   `true`:

   <!-- pic: localhost -->
5. Browse a few pages and check they show up in Burp's **Proxy > HTTP history**.

**Done when:** HTTPS pages load with no warning and show up in Burp.

### The practice lab

The [Web and API hacking lab](/en/lab/web-app-hacking/) runs four apps that are vulnerable on purpose (Juice Shop,
WebGoat, VAmPI and DVGA), reachable only from your own computer. The first start downloads a few gigabytes.

1. Install Docker: Docker Desktop on Windows or a Mac, Docker Engine with the Compose plugin on Linux.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. In a `practice-lab` folder, download `compose.yaml` from the lab page and check that every port line starts with
   `127.0.0.1`. Start the apps, and wait until each one shows `Up`:

   ```
   docker compose up -d
   docker compose ps
   ```

   If DVGA won't start on a Mac with Apple silicon, see
   [If something goes wrong](/en/lab/web-app-hacking/#if-something-goes-wrong) on the lab page.
3. Open each app as the lab page describes. Leave Juice Shop's challenges for step 2.
4. Open Juice Shop (`http://127.0.0.1:3000`) in both browsers, and check that both show up in **Proxy > HTTP
   history**.
5. Add Juice Shop to Burp's scope: in **Target > Site map**, right-click `http://127.0.0.1:3000`, choose **Add to
   scope** and click **Yes**. Then set **Proxy > HTTP history** to **Show only in-scope items**. The free edition
   forgets the scope when Burp closes, so add it again each time.

**Done when:** all four apps open, and Juice Shop's requests from both browsers are in Burp.

### Two accounts

Two Juice Shop accounts: a victim in the Firefox profile, an attacker in Burp's browser. From step 2 on, you compare
what one can reach of the other's data.

1. Register both with made-up emails (**Account > Login > Not yet a customer?**), then log in.
2. In Burp's **Proxy > HTTP history**, check that each account's requests carry its own token: Juice Shop sends it in
   the `Authorization` header, after `Bearer `.
3. Right-click one of the victim's requests, choose **Send to Repeater**, and swap its token for the attacker's:

   <!-- pic: repeater -->
4. When you're done, switch the lab off with `docker compose down`: an app that's off can't be attacked.
   `docker compose up -d` starts it again.

> [!TIP]
> A session token works like a password until it expires. Keep it out of shared notes, screenshots and reports.

**Done when:** both accounts' requests show in Burp, and one request was replayed with the other account's token.

### A journal and a routine
<!-- optional -->

The next steps don't need it, but it helps lessons stick: a note for every lab, report and idea, and a fixed time to
study. Markdown files or a notes app both work.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Make the five folders above.
2. Make two templates: one for lab notes, one for the weekly log.
3. Start a class note, "Access control", with an empty five-item checklist. Step 2 fills it in.
4. Start the reports log: a table with the six columns above.
5. Add five study blocks a week to your calendar, as repeating events:

   <!-- pic: week -->
6. In your weekly log, note how long each part of this step took, the versions you installed, and what broke and how
   you fixed it.

**Done when:** the templates are saved, the blocks repeat in your calendar, and this step's notes are in your log.

## How it went

Burp and the tutorials took longest, because I kept trying to find a vulnerability on my own along the way. The rest
went smoothly, apart from the snag above: it's step 4 of the Firefox profile part, and the easiest one to miss.

The setup ran on Burp Suite Community 2026.12.2, Firefox 162 and Docker Desktop 4.74. So far there's nothing I'd do
differently.

## Your checklist

The short version, for whenever you set up again:

1. Burp opens, and **Proxy > Intercept > Open browser** starts its browser.
2. The Firefox testing profile goes through Burp (`127.0.0.1:8080`), with Burp's certificate imported and
   `network.proxy.allow_hijacking_localhost` set to `true`.
3. Every lab port is on `127.0.0.1`, and Juice Shop is in Burp's scope.
4. Two accounts, one per browser, each with its own token in Burp.
5. The lab is off when you're done.

## Reports worth reading

Three disclosed reports where a lower role did something only a higher role should. Each was found by comparing two
roles, which is what the two accounts are for.

## Done when

Burp, the testing profile, the lab and both accounts all work together.
