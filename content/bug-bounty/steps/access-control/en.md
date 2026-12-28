---
title: "Access control and IDOR"
dek: "Learn to check whether an app asks whose data it's handing out, on nine labs, a practice shop and a small app of your own."
step: 2
date: 2026-12-28
week: 2
from: 2026-12-14
to: 2026-12-23
hours: 10.45
cwe: [639, 862]
topics: [web-app-testing, access-control-in-code]
lab: web-app-hacking
visuals:
  # PortSwigger's access control topic (sources): the two directions.
  directions:
    kind: cards
    cards:
      - title: "Vertical"
        text: "A normal user reaches what only admins should."
        tags: ["an admin page", "a role change"]
      - title: "Horizontal"
        text: "A user reaches another user's things of the same kind."
        tags: ["their account page", "their files"]
    caption: "When an app fetches something by an ID from the request and never asks whose it is, that's an insecure direct object reference (IDOR)."
  method:
    kind: cards
    cards:
      - title: "Blind"
        text: "Read the lab's description, then try it on your own."
        tags: ["In Burp's browser"]
      - title: "Stuck"
        text: "Open the solution, but not before the time is up."
        tags: ["45 minutes at most"]
      - title: "Why"
        text: "Say what the developer assumed, and what would fix it."
        tags: ["One sentence each"]
      - title: "Again"
        text: "Redo the two slowest labs from memory."
        tags: ["The next day"]
  # OWASP WSTG-ATHZ-04 (sources): map every place where user input picks out an object.
  ids:
    kind: cards
    cards:
      - title: "The address"
        tags: ["/orders/1042"]
      - title: "The request body"
        tags: ["\"orderId\": 1042"]
      - title: "Headers and cookies"
        tags: ["X-Account-Id: 57"]
      - title: "File names"
        tags: ["invoice-1042.pdf"]
    caption: "Made-up examples. Anything that picks out one thing is an ID, whatever it looks like."
  # Juice Shop's data/static/challenges.yml (sources): names, stars and goals.
  shop:
    kind: cards
    layout: rows
    cards:
      - title: "Score Board"
        text: "Find it first: it tracks what you solve."
        tags: ["1 star"]
      - title: "View Basket"
        text: "See the other account's shopping basket."
        tags: ["2 stars"]
      - title: "Admin Section"
        text: "Reach the store's administration page."
        tags: ["2 stars"]
      - title: "Five-Star Feedback"
        text: "Get rid of all 5-star customer feedback."
        tags: ["2 stars"]
  # The author's own app, from his notes.
  routes:
    kind: window
    title: "app.py"
    head: ["Request", "What it does"]
    rows:
      - ["GET /", "Shows a login form"]
      - ["POST /login", "Checks the password, then keeps the user's name in the session"]
      - ["GET /notes", "Lists the numbers of your own notes"]
      - ["GET /notes/&lt;id&gt;", "Checks that someone is logged in, then shows the note"]
    mark: 4
    caption: "The marked one holds the bug: it never asks whose note it is."
  fixed:
    kind: window
    title: "Burp Repeater"
    head: ["Bob's request", "The app's answer"]
    rows:
      - ["GET /notes/1", "…"]
    mark: 1
    states:
      - { label: "Before the fix", value: "<code>200</code>, with Alice's note", tone: stop }
      - { label: "After the fix", value: "<code>404</code> Not Found", tone: go }
    caption: "The same request, in the same session. Only the app changed."
went:
  stats:
    - { n: "10 h 27 min", label: "spent, across two weeks of the plan" }
    - { n: "9 of 9", label: "labs solved blind, in an hour together" }
    - { n: "3 h", label: "in Juice Shop, the longest part" }
    - { n: "1 line", label: "changed to fix my own 59-line app" }
  hours:
    - { part: "Reading and the vertical labs", h: 1.95 }
    - { part: "Reading and the horizontal labs", h: 2.5 }
    - { part: "Juice Shop", h: 3 }
    - { part: "The three reports", h: 1 }
    - { part: "My own app", h: 1.25 }
    - { part: "The checklist and notes", h: 0.75 }
  snags:
    - problem: "My app didn't start. I had written <code>Flask(__idor__)</code>."
      fix: "It's always <code>Flask(__name__)</code>. <code>__name__</code> is built into Python, not a place for your app's name."
    - problem: "<code>flask --app run --port 5001</code> answered <code>No such option: --port</code>."
      fix: "The file's name was missing: <code>flask --app app run --port 5001</code>."
    - problem: "Port <code>5001</code> was already in use. VAmPI, from the practice lab, uses it too."
      fix: "I ran the app on <code>5005</code>. Any free port works."
reports:
  - title: "Anyone's attached files could be opened through a report's summary"
    url: "https://hackerone.com/reports/2442008"
    where: "HackerOne's own program"
    year: 2024
    paid: "Paid, amount hidden"
    line: "The other forms checked whose file it was. The summary didn't, and one endpoint was enough to open everyone's files."
  - title: "Another company's webhook could be changed and deleted"
    url: "https://hackerone.com/reports/3979217"
    where: "Basecamp · HackerOne"
    year: 2026
    paid: "Paid, amount hidden"
    line: "A webhook sends a project's updates to an address the company picks. Reading it was refused, but changing and deleting it worked on projects open to everyone in that company."
  - title: "A passenger could see another passenger's ride"
    url: "https://hackerone.com/reports/2374730"
    where: "Bykea · HackerOne"
    year: 2024
    paid: "Paid, amount hidden"
    line: "A long ID is not an access check. His own login plus another passenger's booking ID showed that passenger's ride."
# The checkpoint before the finish line (docs/claude/bug-bounty-step.md, section 4b). `answer` counts from 1; `see` is the part
# of What to do it goes back to, or a section; "setup:…" goes back to step 1. Both are the same in every language.
checkpoint:
  - kind: "What next?"
    q: "Logged in as your first test account, you ask for the second one's project by its ID. The answer is <code>403</code>. What do you try next?"
    options:
      - "Nothing: the check works"
      - "Changing and deleting it, with the same ID"
      - "The same request, a thousand times faster"
    answer: 2
    why: "That's the Basecamp report. Reading was refused, but changing and deleting worked. Each action needs its own check, and any one of them can be missing."
    see: reports
  - kind: "Behind the menu"
    q: "An admin page isn't in the menu. If a normal user opens it anyway, the page hides its buttons. \"Safe now,\" says the developer. What do you test?"
    options:
      - "Whether a search engine can find the page"
      - "Whether its address is hard to guess"
      - "Whether the server refuses the page's requests from a normal user"
      - "Nothing: without buttons, there's nothing to click"
    answer: 3
    why: "The page runs in the user's own browser, so hiding things there stops nobody. Do the admin action as an admin, then send the same request with a normal user's session. Only the server's answer counts."
    see: checklist
  - kind: "Empty history"
    q: "Your app opens fine on <code>127.0.0.1:5005</code>, in both browsers. Burp's history is set to in-scope items only, and shows nothing from it. Why?"
    options:
      - "Only Juice Shop's address is in scope"
      - "Burp can't read Flask apps"
      - "The app needs HTTPS first"
    answer: 1
    why: "Scope covers addresses that start with what you added, and Juice Shop's has another port. Add <code>http://127.0.0.1:5005</code> too. The free edition forgets both when it closes."
    see: "setup:3"
  - kind: "Write the fix"
    q: "Bob asks for note 1. It exists, but it's Alice's. What should your app answer?"
    options:
      - "<code>403</code>, \"This note belongs to Alice\""
      - "<code>200</code>, with an empty page"
      - "<code>404</code>, as if there were no note 1"
    answer: 3
    why: "With the same <code>404</code> for both cases, nobody can tell which notes are real. The <code>403</code> stops Bob too, but it tells him that note 1 exists, and even whose it is."
    see: 5
  - kind: "Make your case"
    q: "You report an IDOR. The program wants to rate it lower, because the IDs are too long to guess. What helps your case most?"
    options:
      - "A longer report, with more screenshots"
      - "A place where the app shows other people's IDs"
      - "A script that guesses IDs all night"
    answer: 2
    why: "If the app gives IDs away, in a post or a profile, nobody has to guess. Bykea raised the same point about its booking IDs, then kept the report at High."
    see: checklist
  - kind: "Before you send it"
    q: "Your report includes the request from Repeater, so the program can repeat your test. What do you take out first?"
    options:
      - "Your session cookie or token"
      - "The ID you changed"
      - "The name of the endpoint"
    answer: 1
    why: "A session token works like a password until it expires, so it stays out of reports. The changed ID and the endpoint stay in: without them, nobody can repeat the test."
    see: "setup:4"
sources:
  - name: "PortSwigger Web Security Academy: Access control vulnerabilities and privilege escalation"
    url: "https://portswigger.net/web-security/access-control"
  - name: "PortSwigger Web Security Academy: All labs (access control)"
    url: "https://portswigger.net/web-security/all-labs#access-control-vulnerabilities"
  - name: "OWASP Top 10:2025, A01 Broken Access Control"
    url: "https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/"
  - name: "OWASP Web Security Testing Guide: Insecure Direct Object References (WSTG-ATHZ-04)"
    url: "https://wstg.owasp.org/latest/09-Authorization/04-Insecure_Direct_Object_References/"
  - name: "OWASP Cheat Sheet: Insecure Direct Object Reference Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
  - name: "HackerOne: 3 Signals You Can't Ignore from the 2025 Hacker-Powered Security Report (4 Nov 2025)"
    url: "https://www.hackerone.com/blog/ai-security-trends-2025"
  - name: "OWASP Juice Shop: the challenges, with their stars and goals"
    url: "https://github.com/juice-shop/juice-shop/blob/master/data/static/challenges.yml"
  - name: "Flask documentation: Installation"
    url: "https://flask.palletsprojects.com/en/stable/installation/"
  - name: "Flask documentation: Quickstart (sessions, the --host option)"
    url: "https://flask.palletsprojects.com/quickstart/"
  - name: "Flask documentation: Development Server (choosing a port)"
    url: "https://flask.palletsprojects.com/server"
  - name: "PortSwigger: Setting the initial test scope in Burp Suite"
    url: "https://portswigger.net/burp/documentation/desktop/tutorials/using-target-scope"
  - name: "HackerOne report 2442008: Attachment disclosure via summary report"
    url: "https://hackerone.com/reports/2442008"
  - name: "HackerOne report 3979217: Cross-account webhook takeover (Basecamp)"
    url: "https://hackerone.com/reports/3979217"
  - name: "HackerOne report 2374730: Broken Access Control (IDOR) in Booking Detail and Bids (Bykea)"
    url: "https://hackerone.com/reports/2374730"
---

## Why this step, why now

Access control decides who may do what in an app. It comes first because it breaks often: broken access control is
number one in the OWASP Top 10:2025. HackerOne's 2025 report counted 29% more valid IDOR reports than a year earlier.
And you're ready for it: testing it takes two accounts, and step 1 set them up.

## What to do

Read the idea, practice it on labs and in Juice Shop, then write the bug yourself and fix it. How the bug works and how
to prevent it is on the [IDOR page](/en/cwe/639/).

### Two ways a check can fail

Logging in proves who you are. Access control decides what you may touch, and it can fail in two directions:

<!-- pic: directions -->

1. Open PortSwigger's
   [access control topic](https://portswigger.net/web-security/access-control) and read from the top through "Insecure
   direct object references".
2. Skip the next three sections for now, and read the last one, "How to prevent access control vulnerabilities".

**Done when:** for any request, you can say what the app trusts in it, and which way a missing check there would fail.

### The vertical labs

Four labs for beginners (level Apprentice) where a normal user reaches admin functions. Work through every lab in this
step the same way:

<!-- pic: method -->

1. [Unprotected admin functionality](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality)
2. [Unprotected admin functionality with unpredictable URL](https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality-with-unpredictable-url)
3. [User role controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter)
4. [User role can be modified in user profile](https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile)

> [!TIP]
> Stuck? Read what the server sent, not only what the page shows. Burp's **Proxy > HTTP history** has every answer in
> full.

**Done when:** all four are solved, and you can say what each developer assumed.

### The horizontal labs

Five more Apprentice labs, where one user reaches another's data by changing an ID. An ID can sit in many places:

<!-- pic: ids -->

1. [User ID controlled by request parameter](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter)
2. [User ID controlled by request parameter, with unpredictable user IDs](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-unpredictable-user-ids)
3. [User ID controlled by request parameter with data leakage in redirect](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-data-leakage-in-redirect)
4. [User ID controlled by request parameter with password disclosure](https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter-with-password-disclosure)
5. [Insecure direct object references](https://portswigger.net/web-security/access-control/lab-insecure-direct-object-references)

**Done when:** all five are solved, and the two slowest went again from memory.

### The same bugs in Juice Shop

Now in a whole app instead of a small lab. Use the [practice lab](/en/lab/web-app-hacking/) and the two accounts from
step 1.

1. Start the lab with `docker compose up -d`. If it was off, its data is gone, so register both accounts again.
2. Log in as the victim in the Firefox profile and as the attacker in Burp's browser. Add Juice Shop to Burp's scope
   again if you closed Burp.
3. Solve these four, without Juice Shop's hints:

   <!-- pic: shop -->
4. Want more? Forged Feedback, Forged Review, Manipulate Basket and Product Tampering (3 stars) use the same ideas. No
   later step needs them.
5. Switch the lab off with `docker compose down`.

> [!TIP]
> "Partially solved" on the Score Board is fine. It means the extra coding challenge, finding the bug in the code, is
> still open.

**Done when:** the three 2-star challenges are solved on the Score Board.

### Build the bug, then fix it

Write the bug yourself, and you'll see why it's so common: code that forgets the check looks finished. The app is a
tiny notebook in Flask, a small framework for Python 3.9 or newer. In a new folder, set it up:

<!-- for: windows -->

```
py -3 -m venv .venv
.venv\Scripts\activate
pip install flask
```

<!-- for: macos, linux -->

```
python3 -m venv .venv
. .venv/bin/activate
pip install flask
```

<!-- /for -->

1. Write `app.py`, 30 to 80 lines, with two made-up users, `alice` and `bob`. Note 1 is Alice's, note 2 is Bob's. The
   app answers four requests:

   <!-- pic: routes -->

   The marked one, bug included:

   ```python
   @app.get("/notes/<int:note_id>")
   def show_note(note_id):
       user = session.get("user")
       if user is None:
           abort(401)
       if note_id not in notes:
           abort(404)
       return notes[note_id]["text"]
   ```

   For the login, borrow from [Sessions](https://flask.palletsprojects.com/quickstart/#sessions) in Flask's quickstart.
2. Start it, and open `http://127.0.0.1:5005`:

   ```
   flask --app app run --port 5005
   ```
3. Add that address to Burp's scope. Log in as `alice` in the Firefox profile and as `bob` in Burp's browser.
4. Break it: open Bob's note, send the request to Repeater, and ask for note 1 instead. Alice's note comes back in
   Bob's session.
5. Fix it with one more condition: the note's owner must be the user in the session. Never take that name from the
   request.

   ```python
       if note_id not in notes or notes[note_id]["owner"] != user:
           abort(404)
   ```
6. Stop the app with **Ctrl+C**, start it again, and send the same request:

   <!-- pic: fixed -->
7. Check that Alice still gets her own note, then stop the app.

> [!WARNING]
> Don't add `--host=0.0.0.0`: it opens the app to your whole network. By default, only your own computer can reach it.

> [!TIP]
> A `401` after the restart? The session is gone. Give `app.secret_key` a fixed value, and logins survive a restart.

**Done when:** Bob's request gets Alice's note before the fix and `404` after it.

### Notes and your own checklist
<!-- optional -->

No later step needs these. If you keep a journal, this is what goes in it:
<!-- guide: set-up-hacking-journal -->

1. A note per lab: what the developer assumed, the request that broke it and the one-line fix. Add what to check on any
   app from now on.
2. A note per report below: the feature, the assumption, the request, the impact, and where else the idea could work.
3. Your own version of the checklist below, in your "Access control" note.
4. In the weekly log: the hours, what took longest, and what broke.

**Done when:** every lab and report has its note, and the checklist is in your own words.

## How it went

The labs went fast. The last one fooled me at first, because the ID wasn't where I was looking. Juice Shop took much
longer: Admin Section alone kept me busier than I expected.

In my own app, the login was the hardest part to understand: how the form, the password check and Flask's session fit
together. The bug was one missing question. My code asked if someone was logged in, but never whose note it was.

The app ran on Python 3.9 and Flask 3.1.3, and Burp Suite Community was 2026.12.2. Next time I'd pick port `5005` from
the start.

## Your checklist

Five things to test on any app, always between two accounts of your own:

1. Swap IDs between your accounts everywhere one appears: the address, the body, headers, cookies and file names.
2. When `GET` won't show the other account's item, still try to change or delete it with `PUT`, `PATCH` and `DELETE`.
3. If the API's address has a version, like `/v2/`, send the same request to `/v1/`. The old version may lack the check.
4. Look for places where the app gives away user IDs: posts, profiles, redirects and responses. If your second
   account's ID shows up there, an attacker could find anyone's.
5. Do an admin action as an admin, then send the same request with a normal user's session. Hiding the page or the
   button in the browser is not a check.

## Reports worth reading

The same bug as in the labs, on real products. Each hacker proved it with two accounts of their own. Before you read
how, guess which check was missing.

## Done when

The same request, with the other account's ID, gets their note before your fix and `404` after it.
