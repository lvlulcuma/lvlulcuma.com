---
title: "Set up Burp, a test browser and two accounts"
dek: "Burp Suite Community, a second browser that sends its traffic through it, a journal, a practice lab on your own computer and two test accounts: the setup every later step of the path uses."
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
    caption: "The victim works in the Firefox testing profile, the attacker in Burp's own browser. Both send their traffic through Burp at <code>127.0.0.1:8080</code> to Juice Shop at <code>127.0.0.1:3000</code>, so every request lands in Burp's HTTP history."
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
revisions:
  - date: 2026-12-18
    note: "Adds the 20 minutes the two test accounts took."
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
  - name: "HackerOne report 3371414: Editor can toggle admin-only workspace features (Lovable Cloud)"
    url: "https://hackerone.com/reports/3371414"
  - name: "HackerOne report 605720: Team member with Program permission only can escalate to Admin permission"
    url: "https://hackerone.com/reports/605720"
  - name: "Bugcrowd: a normal Trello workspace member can bypass the board deletion restriction"
    url: "https://bugcrowd.com/disclosures/36bcd5a4-4dfb-46f4-9675-f07910eefd2d/privilege-escalation-vulnerability-a-normal-workspace-member-can-bypass-the-restriction-of-board-deletetion-permision-set-by-workspace-admins-to-delete-any-board-in-the-workspace"
---

## Why this step, why now

Every later step comes down to the same move: watch a request, change it, send it again, and see what the app does
with it. Burp Suite is where that happens, so it comes first. Many bugs on this path, starting with access control in
step 2, only show when two accounts are compared: what one user can reach of another's data, or what a normal user
can do that only an admin should. So this step also sets up two test accounts, each in its own browser, both going
through Burp.

## What to do

Burp Suite is a proxy: it sits between your browser and a website and shows every request and response. Its free
Community Edition does everything this path needs for a long time. The step sets up four things, in this order: Burp,
a second browser that also sends its traffic through Burp, a journal for your notes, and a practice lab of apps that
are vulnerable on purpose, running only on your own computer. Then two accounts in that lab, one per browser. How a
request, its headers and its cookies work is on the "How the web works" topic page, linked below.

<!-- pic: traffic -->

### Burp Suite and its four moves

Install Burp and learn the four moves the whole path uses. All four work in the free Community Edition and in Burp's
own browser, which needs no setup.

<!-- pic: moves -->

1. Create a free account on the [Web Security Academy](https://portswigger.net/web-security). Its labs and the
   tutorials below ask you to sign in.
2. [Download and install Burp Suite Community Edition](https://portswigger.net/burp/documentation/desktop/getting-started/download-and-install),
   then start a temporary project with Burp's defaults. Take the installer for your system, not the JAR file: on a Mac
   with Apple silicon, Burp's browser only works when Burp is installed with the installer (the Apple menu >
   **About This Mac** shows the chip).
   <!-- guide: install-burp-suite -->
3. Work through PortSwigger's getting-started tutorials, in order, in Burp's browser (**Proxy > Intercept > Open
   browser**):
   - [Intercepting HTTP traffic](https://portswigger.net/burp/documentation/desktop/getting-started/intercepting-http-traffic)
   - [Modifying requests](https://portswigger.net/burp/documentation/desktop/getting-started/modifying-http-requests)
   - [Setting the target scope](https://portswigger.net/burp/documentation/desktop/getting-started/setting-target-scope)
   - [Reissuing requests](https://portswigger.net/burp/documentation/desktop/getting-started/reissuing-http-requests)
     (Burp Repeater)

   The series goes on with two more tutorials. Skip them: they need the paid Professional edition.

> [!TIP]
> When pages stop loading, **Intercept** is on and is holding each request until you click **Forward**. Turn it off
> when you only want to watch.

**Done when:** you can intercept, change, resend and scope a request.

### A Firefox testing profile

A second browser that also sends its traffic through Burp, so two accounts can be logged in at the same time. Keep it
for testing only: no personal logins, no Sync.
<!-- guide: set-up-firefox-burp -->

1. Create the profile: click the account icon in Firefox's toolbar, then **Profiles > + New profile**, and name it
   "testing". If there's no Profiles item yet (Mozilla is rolling it out gradually), type `about:profiles` in the
   address bar, click **Create a New Profile**, then **Launch profile in new browser**.
2. In that profile, install [FoxyProxy Standard](https://addons.mozilla.org/firefox/addon/foxyproxy-standard/). In
   its **Options**, on the **Proxies** tab, click **Add** and fill in the form:

   <!-- pic: foxyproxy -->
3. Install Burp's certificate, so HTTPS sites work through Burp: with Burp running, open `http://burpsuite` and click
   **CA Certificate**. Then in Firefox open **Settings > Privacy & Security > Certificates > View Certificates >
   Authorities > Import**, pick the file and tick **This certificate can identify websites**. Restart Firefox and open
   any HTTPS site: no warning means it worked.
4. Let it send your own computer's traffic through Burp too. Firefox skips the proxy for `127.0.0.1` by default, and
   the practice lab runs there. In this profile only, open `about:config`, search for the preference and switch it
   to `true`:

   <!-- pic: localhost -->
5. Browse a few pages and watch them appear in Burp's **Proxy > HTTP history**.

**Done when:** HTTPS pages load in the profile with no warnings, and they show in Burp.

### The journal and your weekly blocks

The journal is where every lab, report and idea goes from now on, in plain Markdown files or a notes app such as
Obsidian. Set up its skeleton now, so the next steps only fill it in.

<!-- pic: journal -->
<!-- guide: set-up-hacking-journal -->

1. Make the five folders above.
2. Make two templates with the lines shown above: one for lab notes, one for the weekly log.
3. Start a class note for "Access control" with only a heading for its five-item checklist (step 2 fills it in).
4. Start the reports log: a table with the six columns shown above.
5. Put five study blocks a week in your calendar, as repeating events:

   <!-- pic: week -->

**Done when:** the templates are saved, and the blocks repeat in your calendar.

### The practice lab

The [Web and API hacking lab](/en/lab/web-app-hacking/) runs four apps that are vulnerable on purpose (Juice Shop,
WebGoat, VAmPI and DVGA), reachable only from your own computer. Follow that page; the first start downloads a few
gigabytes.

1. Install Docker if it isn't there yet: Docker Desktop on Windows or a Mac, Docker Engine with the Compose plugin on
   Linux.

   <!-- guide: install-docker-desktop, install-docker-desktop-mac, install-docker-engine-linux -->
2. In a `practice-lab` folder, download `compose.yaml` from the lab page and read it: every port line starts with
   `127.0.0.1`. Start the apps, then check them:

   ```
   docker compose up -d
   docker compose ps
   ```

   Wait until every app shows `Up`. On a Mac with Apple silicon, Juice Shop, WebGoat and VAmPI are built for its chip;
   if DVGA won't start, use the fix under
   [If something goes wrong](/en/lab/web-app-hacking/#if-something-goes-wrong) on the lab page.
3. Open each app as the lab page describes: Juice Shop at `http://127.0.0.1:3000`, WebGoat (create its local
   account), VAmPI (`/createdb` once), DVGA in beginner mode. Leave Juice Shop's challenges for step 2.
4. Open Juice Shop in both Burp's browser and the Firefox testing profile, and check that requests from both appear in
   **Proxy > HTTP history**.
5. Put Juice Shop in Burp's target scope: in **Target > Site map**, right-click `http://127.0.0.1:3000`, choose
   **Add to scope**, and click **Yes** when Burp asks about out-of-scope traffic. Then click the display filter above
   the list in **Proxy > HTTP history** and select **Show only in-scope items**. Community Edition forgets the scope
   when Burp closes, so add it again each time.

**Done when:** all four apps open, and Juice Shop's requests from both browsers are in Burp.

### Two accounts

Two Juice Shop accounts, each in its own browser, both going through Burp. From step 2 on, access control tests
compare what one account can reach of the other's data.

1. Make two accounts with made-up emails, an attacker and a victim: in Juice Shop, **Account > Login > Not yet a
   customer?**, fill in the form and click **Register**, then log in. Use the victim in the Firefox testing profile
   and the attacker in Burp's browser.
2. Check that Burp's HTTP history shows requests from both, each with its own session token. Juice Shop sends the
   token in each request's `Authorization` header, after `Bearer `.
3. Replay one request with the other account's session: right-click one of the victim's requests in **Proxy > HTTP
   history** and choose **Send to Repeater**. In the **Repeater** tab, replace the token after `Bearer ` with the
   attacker's (copy it from one of the attacker's requests):

   <!-- pic: repeater -->
4. Switch the lab off with `docker compose down` when you're done. A vulnerable app that's switched off can't be
   attacked. Next time, `docker compose up -d` in the same folder starts it again.

> [!TIP]
> A session token works like a password for its account until it expires. Keep tokens in the lab: out of notes you
> share, screenshots and, later, reports.

**Done when:** both accounts' requests show in Burp's HTTP history, and one request was replayed in Repeater with the
other account's session.

### Write it down

1. In your weekly log, note the hours each part took; the versions you installed (Burp: **Help > About**; Firefox:
   **Help > About Firefox**, or **Firefox > About Firefox** on a Mac; Docker: run `docker version` and read the
   `Server:` line); what took longest; and what broke and how you fixed it.

**Done when:** the notes are saved. They make the next setup much faster.

## How it went

Burp and the tutorials took longest, because I kept trying to find a vulnerability on my own along the way. The rest
went smoothly, apart from the snag above: it's step 4 of the Firefox profile part, and the easiest one to miss.

The setup ran on Burp Suite Community 2026.12.2, Firefox 162 and Docker Desktop 4.74. So far there's nothing I'd do
differently.

## Your checklist

The short version, to run through whenever you set up again:

1. Burp Suite Community opens, and **Proxy > Intercept > Open browser** starts Burp's own browser.
2. The Firefox testing profile sends its traffic through FoxyProxy to Burp at `127.0.0.1:8080`, with Burp's CA
   certificate imported and `network.proxy.allow_hijacking_localhost` set to `true`.
3. The lab runs with every port on `127.0.0.1`, Juice Shop opens at `http://127.0.0.1:3000`, and it's in Burp's
   scope.
4. Two accounts, one per browser, each with its own token in Burp's HTTP history.
5. The lab is switched off when you're done.

## Reports worth reading

Three disclosed reports where a lower role did something only a higher role should. Each was found by comparing what
two roles may do, which is what the two accounts are for.

## Done when

Burp, the testing profile, the lab and the two accounts all work together: both accounts' requests show in Burp's HTTP
history, and one request was replayed in Repeater with the other account's session.
