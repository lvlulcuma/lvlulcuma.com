---
# Bug bounty hub → lvlulcuma.com/en/bug-bounty/
# One way into bug bounty, written up as an ordered path that readers can follow in the same order. The page lists:
# the path (phases and numbered steps from content/bug-bounty/path.yml, their words under `path:` below; a step becomes
# a link once its page in content/bug-bounty/steps/ is published), the findings (content/bug-bounty/findings/), the
# learning path of the Roadmap job in `theory: job:`, the lab ideas whose `jobs:` include that job, and the jobs in
# `jobs: list:`. Everything on the page is in this front matter, short, because the page is built to be read at a
# glance; "What bug bounty is" (`what:` and `basics:`) stays high level, like every overview page: the details belong on
# the steps and the topic pages. Words under `basics:` may hold <b> and <a>.
updated: 2026-12-19
title: "Bug bounty"
intro: "Organizations invite researchers to find security bugs in their systems, under published rules, and many pay for valid reports. This section is one way into that work, step by step, so you can follow it yourself."
start:
  here: "Start here"
  latest: "Latest step"            # shown once more than one step is written up
  glance: "The path at a glance"
  steps: "{n} of {total} written up"   # under a phase's squares
  later: "Steps planned later"     # a phase whose steps aren't planned yet
what: "What bug bounty is"
basics:
  intro: "The basics in a few minutes, before the first step."
  kinds:
    - title: "Bug bounty program"
      text: "An organization invites you to test parts of its systems under its rules. A valid report earns a reward, and more severe bugs usually earn more."
    - title: "Vulnerability disclosure program (VDP)"
      text: "The same invitation, but a valid report usually earns thanks and recognition instead of money."
  more: 'A program is <b>public</b> when anyone can join, <b>private</b> when only invited researchers can (<a href="https://www.hackerone.com/blog/understanding-public-and-private-bug-bounties-and-vulnerability-disclosure-programs">HackerOne</a>). Many run on a platform such as HackerOne, Bugcrowd, Intigriti or YesWeHack.'
  permission:
    label: "Permission comes first"
    text: 'Testing a system without its owner''s permission is illegal, even with good intentions (<a href="https://kb.intigriti.com/en/articles/5247238-community-code-of-conduct">Intigriti</a>). The program''s policy gives that permission, but only for the systems it lists (its scope), never for other companies'' services.'
    safe: 'Many policies add a <b>safe harbor</b>: a promise not to take legal action over good-faith research that follows the rules. It never covers bad faith, such as extortion (<a href="https://docs.hackerone.com/en/articles/8494502-safe-harbor-overview-faq">HackerOne</a>).'
  rules:
    heading: "Six rules in almost every policy"
    intro: "Every policy is different, so read it in full before you start."
    items:
      - '<b>Test only what''s in scope.</b> Unsure? Ask the program first.'
      - '<b>Use your own test accounts</b>, never other people''s.'
      - '<b>Look at as little personal data as you can</b> to prove the bug, and never download or keep it.'
      - '<b>Keep automated tools gentle</b> and within the program''s rate limit.'
      - '<b>Send reports through the platform</b>, and don''t contact the company another way.'
      - '<b>Publish nothing until the program allows it.</b>'
  report:
    heading: "What happens to a report"
    send: "You send it."
    check: "The program's team, or the platform's triage team, checks that the bug is real and can be reproduced."
    accepted: "Accepted"
    closed: "Closed"
    # The accepted outcome first, then the ways a report is closed.
    outcomes:
      - name: "Triaged"
        text: "Accepted and passed on to be fixed."
      - name: "Duplicate"
        text: "The team already knew about it, or someone reported it first."
      - name: "Informative"
        text: "True, but needs no action."
      - name: "Not applicable"
        text: "Can't be reproduced, or shows no security impact."
    source: 'Source: <a href="https://docs.hackerone.com/en/articles/8475030-report-states">HackerOne''s report states</a>'
    lesson: "So two skills matter as much as finding bugs: looking where others haven't, and writing a report that's quick to confirm."
path:
  heading: "The path"
  intro: "Four phases, each closed by a gate: a goal to reach before the next phase starts. Take the steps in order. Each one becomes a link once it's written up."
  you:   # the reader's own progress, in a box (only with JavaScript on): beside the page on wide screens, above the path on smaller ones. Kept in this browser (lvl:bb) and in save codes (src/scripts/saves.ts). {n} and {total} are filled in
    title: "Your progress"
    count: "{n} of {total} steps"
    kept: "Kept in this browser only."
    parts: "{n} of {total} parts"   # beside a step on the path with some of its parts marked done
    done: "Done"                     # beside a step with all its parts marked done
    code: "Save code"
    empty: "Mark a part done on a step's page, and your code shows up here."
    copy: "Copy"
    copied: "Copied."
    select: "Selected: press Ctrl+C (⌘C on a Mac) to copy it."   # when the browser doesn't allow copying from the button
    new: "Copy it to keep your latest progress."   # when the code holds progress that wasn't copied (or saved, or loaded) yet
    safari: "Safari can clear what this site keeps after 7 days without a click or tap here."   # shown only in Safari
    load_label: "Have a code?"
    load: "Load"
    load_empty: "Paste a save code first."
    loaded: "Loaded."
    bad: "That's not a save code. Check it for typos."
    newer: "This code is from a newer version of the site. Reload the page and try again."
    blocked: "This browser doesn't let the site keep anything (a private window, or site data turned off)."
    reset: "Start over"
    reset_ask: "Clear your progress on the path in this browser?"
  legend:   # the key above the path
    done: "Written up"
    next: "Next"
    todo: "Planned"
    gate: "Gate"
  count: "{n} of {total} published"   # steps with their own page, out of all planned steps
  weeks: "Weeks {a}–{b}"              # the weeks of the plan a phase covers
  gate: "Gate {n}"                    # the box that closes a phase
  passed: "Passed on {date}"
  coming: "Coming {date}"             # a planned step, by the Sunday it's due
  soon: "Coming soon"                 # a planned step whose day has passed
  published: "Published {date}"
  later: "Its steps are planned when the path gets there. Steps on real programs never name the program."
  # One entry per phase in content/bug-bounty/path.yml: its name, its goal (one sentence) and its gate (what has to be
  # true before the next phase starts).
  phases:
    1:
      name: "Core bug classes and reading apps"
      goal: "The first bug classes, practiced on labs, and how to read an app through its traffic and JavaScript."
      gate: "PortSwigger's Practitioner labs on access control, authentication, business logic and API testing are done."
    2:
      name: "More bug classes, recon and a first program"
      goal: "More common bug classes, a first script that maps what a program has online, and choosing a first real program."
      gate: "A recon script runs on its own, and one program is chosen to stay with through phase 3."
    3:
      name: "A deep dive on one program"
      goal: "Three months on one real program: learning it in depth, testing each role and sending reports."
      gate: "A first valid report is accepted by a program."
    4:
      name: "Paid programs and advanced classes"
      goal: "Programs that pay, and harder bug classes such as request smuggling and cache poisoning."
      gate: "A first bounty is paid for a bug of medium severity or higher."
  # Planned steps that aren't published yet: a title and one line each. A published step shows its own title and dek
  # instead, so its entry here can stay or go.
  steps:
    1:
      title: "Set up Burp, a test browser and two accounts"
      line: "The setup every later step uses: Burp Suite Community, a separate browser profile that sends its traffic through it, and two test accounts to compare."
    2:
      title: "Access control and IDOR"
      line: "What happens when an app checks who you are but not what you may touch, and how two accounts show it."
    3:
      title: "Login, 2FA and password reset"
      line: "Where sign-in flows break: reset links that can be guessed or reused, second factors that can be skipped, sessions that never end."
    4:
      title: "Test a two-role app with Autorize"
      line: "Replay every request as a second user automatically, so missing permission checks show up while you browse."
    5:
      title: "Business logic and race conditions"
      line: "Bugs scanners miss: steps taken out of order, limits crossed, two requests sent at the same moment."
    6:
      title: "APIs and mass assignment"
      line: "Find the API behind an app, read what it expects, and send the fields it should ignore."
    7:
      title: "Server-side request forgery (SSRF)"
      line: "Make the server fetch an address for you, and learn what that lets it reach."
    8:
      title: "XSS and reading JavaScript"
      line: "Find where your input lands in a page, and read an app's JavaScript for hidden endpoints and parameters."
    9:
      title: "OAuth and JWT"
      line: "Signing in through another service, and signed tokens: the mistakes that let someone sign in as someone else."
    10:
      title: "CSRF and CORS"
      line: "Requests a browser sends on your behalf, and the headers that decide which other sites may read the answer."
    11:
      title: "SQL and NoSQL injection"
      line: "When input becomes part of a database query, and how to confirm it without harming the data."
    12:
      title: "A first recon pipeline"
      line: "A script that finds a program's subdomains and live sites, and flags what changed since the last run."
    13:
      title: "File uploads, path traversal and XXE"
      line: "Ways to make a server store, read or parse files it shouldn't."
    14:
      title: "Choose a first program"
      line: "How to read a program's policy and scope, and pick one worth three months of attention."
    15:
      title: "Map any web app in two hours"
      line: "A first pass you can repeat on any app: its features, its roles, its requests and the places worth a closer look."
    16:
      title: "Test the role matrix and send first reports"
      line: "Check every action against every role, and write reports a triage team can confirm quickly."
findings:
  heading: "Findings"
  intro: "Real reports from the path, published only once the program agreed: what was found, and how."
  empty: "No findings yet. Real programs start in phase 3."
theory:
  job: bug-bounty-hunter   # the Roadmap job whose learning path this page lists (content/roadmap/jobs/<job>/learn.yml)
  heading: "The theory behind it"
  intro: "The topics a bug bounty hunter needs, from first steps to expert. Each becomes a link once its page is written."
  pages: "{n} of {total} written"   # {n} topics with their own page, out of {total}
  full: "The full path, with what each topic covers"
labs:
  heading: "Practice in a lab"
  intro: "Deliberately vulnerable apps on your own computer: the place to try a technique before you use it on a real program."
  empty: "Lab ideas for web testing are on the way."
jobs:
  heading: "Where it leads"
  intro: "Jobs that use the same skills every day, each with its own learning path."
  list: [bug-bounty-hunter, penetration-tester, appsec-engineer, vulnerability-researcher]   # Roadmap job folders
---
