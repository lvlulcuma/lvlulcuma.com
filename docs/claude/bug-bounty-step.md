# Playbook: one step of the Bug bounty path

The Bug bounty section (`/<lang>/bug-bounty/`) records one way into bug bounty as an **ordered path**: numbered steps
in four phases, each phase closed by a gate. A reader should be able to start at step 1 and take the same steps in the
same order. A step is a lesson to the reader (what to learn now, how to practice it, how to know it's done) together
with the author's own run through it (how it went, with real numbers).

Files: the plan in `content/bug-bounty/path.yml` (phases, and every step by number, phase, type and due date, the same
in every language); the words for the phases and the planned steps under `path:` in
`content/pages/bug-bounty/<lang>.md`; a published step in `content/bug-bounty/steps/<slug>/{en,ua,pl}.md`, shown at
`/<lang>/bug-bounty/<slug>/`. Findings are in `content/bug-bounty/findings/` (section 6).

**One step per run and per pull request.** Branch `claude/bug-bounty-step-<n>-<slug>` (`claude/bug-bounty-step-2-access-control`),
commit `Bug bounty: step <n>, <title>`.

## 1. What a step needs before it can be written

A step is written **after** the owner has done it, from **his notes**: the dates he worked on it, the hours, which
labs he finished, what was hard, what he got wrong, what clicked. They come from the chat, from his notes in the "Web
bug bounty mastery path" doc, or from his checklist for that week. Usually he writes the raw step on Sunday morning
and pastes it into a chat that starts "Bug bounty step <n>" with a working title. **The steps come with it:** each
week's plan in his notes writes out the tasks of that week's step, and his step template carries them, changed where he
did something differently. Where his notes and the plan disagree, his notes win. Detail that makes a step easier to
follow (a menu path, what the screen shows when it worked) may be added from the tool's own documentation or source
read in this run; a step he didn't take may not. Never invent any of it: not a number, not a struggle, not a result. If the notes are missing or thin, ask; if nobody can answer (a scheduled run),
open the pull request as a **draft** with the lesson written and the "How it went" section marked as waiting for his
notes.

Steps go in order. Step `n` is written only once step `n − 1` is published (or in the same week, when both are ready);
the hub shows a planned step's title and due date until then, and "Coming soon" once its day has passed.

## 2. Research

- The lesson part rests on sources read in this run: the PortSwigger Web Security Academy topic for that bug class,
  the OWASP Web Security Testing Guide section, the platform's documentation (for method steps: HackerOne, Bugcrowd,
  Intigriti docs), the tool's own documentation (Burp Suite, Autorize, ffuf…). Put them in `sources:`.
- Link the matching Roadmap topic pages and CWE write-ups instead of re-teaching them: `topics:` and `cwe:` list them,
  and the page shows them under "The theory behind this step" (as links once they're written, grey until then).
- PortSwigger labs are named and linked by their topic page (`https://portswigger.net/web-security/<topic>`), not by
  their solutions.
- Every menu path, button, setting, command and label in the steps is checked against the tool's own documentation
  (or its source code) in this run. The pull request names the versions they were checked against.

## 3. Front matter

```yaml
---
title: "Access control and IDOR"   # the planned title in path.yml words, or a better one
dek: "One sentence: what the reader gets from this step."
step: 2                 # its number in content/bug-bounty/path.yml
date: 2027-01-17        # the day it's published: the Sunday it goes up
week: 2                 # the week of the plan it was worked through
from: 2027-01-11        # the days it was worked through
to: 2027-01-16
hours: 7.5              # how long it took, from the owner's notes
cwe: [639, 862]         # CWEs it practices (must be in content/cwe/owasp-2025.yml)
topics: [web-app-testing, auth-bugs]   # Roadmap topic folders it practices
lab: web-app-hacking    # optional: a lab idea it uses (content/lab/<idea>/)
medium: "https://medium.com/@lvlulcuma/..."   # optional: added later, once the Medium story that tells it is out
sources:
  - name: "PortSwigger Web Security Academy: Access control vulnerabilities"
    url: "https://portswigger.net/web-security/access-control"
---
```

Its phase and type come from `path.yml`. The build stops on a `step:` that isn't in `path.yml` or that another step
already uses, a topic, lab idea or CWE that doesn't exist, and `from:` after `to:`. Front matter is the same in all
three languages except `title` and `dek`.

## 4. The step itself

`##` sections (numbered by the page and listed in the box), always the same ones in the same order, so a reader knows
where to look on every step (the owner's layout, decided 12 Dec 2026):

1. **Why this step, why now.** What the earlier steps gave you, and what this one adds. Two or three sentences.
2. **What to do.** The ideas in a few plain sentences, with the topic and CWE pages for the details. Then **every
   task the step took, in order, written so a reader can do it on their own, on any day.** The owner's ask (16 Dec
   2026): readers use the section as a guide they come back to, so a step gives all the steps, not an overview.
   - **Parts:** one `###` heading per part, in the order he did them (for a bug class: read the topic, the labs, the
     redo, the reports, the build; for a method: its setup or routine). Under each, a line on what the part is for, a
     numbered list of steps (numbering starts again in each part), and a last line **Done when:** saying how the reader
     knows the part worked.
   - **No dates, weekdays or clock times:** the reader picks when. Durations only where the method needs them ("give
     each lab at most 45 minutes, then open the solution"; "the next day, from memory").
   - **Exact names:** every link; menu paths, buttons and settings in bold as the app shows them (**Proxy > HTTP
     history**); file names; commands in code blocks; and what the reader sees when it worked. A tip where the owner
     hit a common snag.
   - **Every system:** where a step differs by system, say what's different for each, or give each system its own box
     (`<!-- for: windows -->`, as in guides; the step page draws it). Never only the owner's own system (CLAUDE.md:
     nothing about his devices).
   - **Guides:** where a published guide already covers a part (installing Docker), a "Step by step" line
     (`<!-- guide: … -->`) instead of repeating its clicks. Don't write new guides for a step's parts unless the owner
     asks (one guide per pull request, `docs/claude/guide.md`).
   - **Pictures** where a beginner needs to see the screen, as in guides: words under `visuals:` in the front matter, a
     line `<!-- pic: <name> -->` where each goes (`docs/claude/guide.md`).
   - **Labs are named and linked, never solved on the page:** the step says how to work through them (blind, the time
     limit, when to open the solution, what to write in the lab note), not what to send. The attack-side line below
     holds for every step.
   - **Journal work is optional** (the owner's decision, 19 Dec 2026: not every reader wants to write things down).
     Lab notes, report notes, the weekly log and study blocks go in one last part (step 1: `### A journal and a
     routine`), with a line `<!-- optional -->` right under its heading. No other part, the checklist or **Done when**
     may depend on it, and the parts before it never tell the reader to write something down. It says what to write,
     never where in the owner's own notes app or vault. "How it went" still uses his own notes.
3. **How it went.** The owner's run, in the first person: what took longest, what tripped him up, what he built,
   broke and fixed, his numbers (hours, labs). Real numbers only (section 1).
4. **Your checklist.** For a bug class, five things to look for in an app once this step is done. For a method step,
   the short version of "What to do": five lines to run through whenever the reader does it again.
5. **Reports worth reading.** The three publicly disclosed reports he read that week, one line each in his words, with
   links, under `reports:` (section 4a). Only reports their programs made public.
6. **Done when.** The milestone that closes the step. On a phase's last step, also the gate and the day it was passed
   (and `passed:` on that phase in `path.yml`).

### 4a. How the page draws it

A step must be easy and entertaining to follow, not a wall of text (the owner's ask, 17 Dec 2026). The page
(`src/pages/[lang]/bug-bounty/[slug].astro`, CSS "Bug bounty steps") draws most of it from the text and front matter;
the build stops on a step without exactly the six `##` sections above, in that order.

- **What to do:** its `###` parts become framed panels with "Part n of N" on a tab, and tiles above them link to each.
  On wide screens (from 1340px) the tiles move to the right column as the step's outline, beside the title, with the
  reader's progress. A tip (`> [!TIP]`) placed directly in a part moves to the right margin there, level with where it
  would be, so keep tips short side advice; a warning (`> [!WARNING]`) stays in the text.
  The optional part (`<!-- optional -->`, always last) isn't counted: a dashed frame, an "Optional" tab, a "+" tile.
- **Marking parts done** (19 Dec 2026, with JavaScript on): each part's **Done when** box gets a checkbox, and a click
  anywhere on the box ticks it too; a part
  marked done turns its panel and tile green, and the finish box says so once every part but the optional one is. The
  hub shows each reader's own progress on the path. Progress stays in the browser (`lvl:bb`) and goes into save codes
  (`src/scripts/saves.ts`). So **every part ends with a Done when line** (the build stops otherwise), and each part is
  an item `<step slug>:<part number>` (`<slug>:+` for the optional one) in `"bb"` in `src/lib/save-ids.json`: add a new
  step's items at the end of that list (the build names any that are missing). **Never renumber, reorder or remove
  the parts of a published step**, or readers' ticks and save codes would land on the wrong parts; a new part goes
  after the others.
  Every line that starts with **Done when:** (`**Готово, коли:**`, `**Gotowe, gdy:**`) becomes a green box with a
  ticked square, so keep those exact words at the start.
- **Pictures in every part** where something can be shown rather than told (`visuals:`, as in guides): cards for a set
  of things (the four moves, the journal's folders, the weekly blocks), a window for a form or a setting (FoxyProxy's
  form), a window with `states` for before and after (a setting switched, a header swapped), a route for a flow. Step 1
  has seven. Don't also write out in the text what a picture shows: point to it ("fill in the form:").
- **No drawing is expected with his notes** (the owner's decision, 23 Dec 2026: the weekly canvas took too long). Don't
  ask for one; draw what needs showing with the pictures above. If he does send a drawing, it goes in as a `drawing`
  picture, as in step 1 (`docs/claude/guide.md`, section 5).
- **How it went:** `went:` draws the numbers above the text: up to four `stats` (a big number and a short label), the
  `hours` per part (in quarter hours, drawn as squares) and `snags` (what broke beside its fix). Real numbers from his
  notes only. The text under it then says only what the numbers can't: why something took long, what to watch for.
  On wide screens (from 1340px) the numbers sit in the right column beside the text, so keep the text short.
- **Your checklist:** the numbered list is drawn as squares to tick.
- **Reports worth reading:** one or two sentences in the text on why these three, then `reports:` draws a card per
  report: `title` (in the page's language), `url`, `where` (program · platform), `year`, `paid` (as the
  report's own page shows it today: "$1,200 · P3", "No bounty (a VDP)", "Paid, amount hidden") and `line` (his
  words). **Check `paid` on the report's page, opened in a browser** (hackerone.com shows nothing without JavaScript):
  its Bounty field and the timeline. Lists and copies of reports (Vulners, GitHub lists) keep amounts that were hidden
  later, or show $0 for them, so an amount found only there stays off the site.
- **Done when:** drawn as the finish line, with the next step under it. Don't name the next step in the text.

```yaml
went:
  stats:
    - { n: "4 h", label: "spent, of the 6¾ planned" }
  hours:
    - { part: "Burp and its tutorials", h: 2 }
  snags:
    - problem: "Juice Shop's traffic from the Firefox testing profile didn't show up in Burp."
      fix: "<code>network.<wbr>proxy.<wbr>allow_hijacking_localhost</code> was still <code>false</code>. …"
reports:
  - title: "A team member with the Program permission could make themselves Admin"
    url: "https://hackerone.com/reports/605720"
    where: "HackerOne's own program"
    year: 2019
    paid: "Paid, amount hidden"
    line: "Admin permissions left unguarded get used."
```

### 4b. The checkpoint

Every step has a short quiz just before its finish line (the owner's ask, 21 Dec 2026), called **Checkpoint** (UA
«Короткий тест», PL „Krótki test”). It asks "what would you do here?", never "what does X mean": the Roadmap topic pages
have "Check yourself" for the theory. Its questions go under `checkpoint:` in the front matter. The page places and
draws them (`src/components/Checkpoint.astro`); there's no line for it in the text.

- **Only what the week covered** (the owner's rule, 22 Dec 2026). The answer to every question is on the step's page, in
  one of its reports, or in a guide or topic page it sends the reader to. The owner's notes say what's worth asking,
  but the reader must have met it too. No new facts, however useful, and no made-up scenario that needs one. A mention
  isn't enough: step 1 says every port line starts with `127.0.0.1` but not why, so "which line opens the lab to the
  Wi-Fi?" was taken out. Before the pull request, write down for each question where its answer is.
- **Every question is one a reader wants to answer** (the owner's rule, 23 Dec 2026: "the ones that would be nice to
  answer, not boring ones", and important enough to "help us in the future"). The test for each one, before the pull
  request:
  - It puts the reader somewhere: a screen, a request, a reply, a decision to make. Never "which of these is true?".
  - The answer isn't obvious, or it surprises: something that looks safe isn't, or a tempting move is the wrong one.
  - It leaves a habit the reader will use again on any app: what to try next, what not to trust, when to stop. Not a
    name, a date, a number or a definition to remember.
  - The wrong answers are mistakes people really make, so missing one teaches something too.
- **Five or six questions, about three minutes.** About half on what the reader did in this step, about half on
  something interesting from that week's reading and the owner's notes: a snag he hit, a surprising report, a key
  takeaway. His notes are in his Obsidian vault (lab notes, report notes, the week's log, `classes/`); read them when
  the chat is linked to his Mac, otherwise ask for them. Report facts are checked against the disclosed report.
- **From step 2 on, two of the questions come back to earlier steps**, because questions on older material help it
  stick. Their `see:` names the earlier step's folder first: `"setup:4"` (its part 4) or `"setup:reports"`. The answer
  then links to that step's page. Set the question in this step's work where you can ("Your app opens on port 5005…"),
  so it's a new situation and not the old question again.
- **Mix the kinds** (`kind:`, two or three words): fix the setup, what changed, switch accounts, from the reports,
  follow the money, what next. One may show a picture (`pic:`, a name under `visuals:`).
- **Answers:** three or four, all believable, about the same length, the right one not always in the same place. One
  may be a little funny. `why:` says in two to four short sentences why it's right and why the tempting one isn't.
- **`see:`** is where the step teaches it: a part of "What to do" by its number, or `went`, `checklist` or `reports`.
  The answer links there. For an earlier step, put its folder in front (above).
- **No spoilers and no payloads.** A question never gives away the solution of a lab or a Juice Shop challenge, and what
  this step tells readers to leave for later stays out. A request shown to judge is made up, says so, has words in place
  of tokens, and matches no lab or real app. The line on the attack side below holds here too.
- **Optional, like the journal:** a step is done without it. Once every question has been answered right (missed ones can
  be tried again), the step's tile and the hub say "Checkpoint passed". Only that is kept (`lvl:ck`, and in save codes),
  never the score. Add the step's slug at the end of `"ck"` in `src/lib/save-ids.json` (the build says so if it's
  missing), and never rename a published step's folder.
- **The same questions in all three languages**, in the same order: the build stops if the number of options, `answer:`,
  `see:` or `pic:` differ.

```yaml
checkpoint:
  - kind: "What changed?"
    q: "Yesterday Juice Shop was in Burp's scope. You open Burp today, and it isn't. Why?"
    options:
      - "Juice Shop's address changed overnight"
      - "The free edition forgets the scope when Burp closes"
      - "Your Juice Shop token expired"
    answer: 2          # counted from 1
    why: "The free edition keeps the scope only until Burp closes, so add Juice Shop again each time. …"
    see: 3             # part 3 of "What to do", or: went, checklist, reports
```

The page adds the rest by itself: the place on the path, dates and hours in the box, the Roadmap topics, CWE pages and
lab idea from the front matter, the Medium story once `medium:` is set, the sources, and the next and previous steps.

**The line on the attack side is the same as for CWE pages** (`docs/claude/cwe-entry.md`): method and understanding,
what to look for and why it works, how to judge and report it. No ready-to-run payloads, no copy-paste exploit
strings, no "send this, get that" walkthrough, even with made-up names. The hands-on part happens in the labs.

Phases 3 and 4 work on real programs: **never name the program, its company, its domains or its app** in a step, and
nothing that would let someone work out which program it is or what was found there before it's disclosed. Say "the
program" and describe the kind of app ("a team collaboration app with three roles").

Nothing personal about the author (CLAUDE.md): not where he lives, his devices, his schooling or employers. Write to
the reader ("Start with…"), with the author's run in the first person ("I finished the labs in 6 hours").

## 5. Update the plan, translate, check, open the pull request

1. In `path.yml`, nothing changes for the step itself. When a phase's gate is met, add `passed: <date>` to that phase,
   in the same pull request as the step that passes it. Steps for phases 3 and 4 are added to `path.yml` (and their
   words to `path: steps:` in all three page files) when the path gets there, in their own pull request.
2. `ua.md` and `pl.md` by meaning (`docs/claude/translation.md`, section "Bug bounty"). Tool names, labels on screen,
   HTTP and code stay as in English.
3. The checks in CLAUDE.md, then look at the step's page and the hub in each language (the step now shows as a link,
   "Published …", and the next step's due date).
4. The pull request says which notes the step came from and anything you couldn't check.

## 6. Findings

A finding is a real report to a real program, published at `/<lang>/bug-bounty/findings/<slug>/`
(`content/bug-bounty/findings/<slug>/`, front matter in that folder's README). Only **after the program agreed to its
disclosure**:

- `approval: platform`: the program disclosed the report on the platform; `report:` links it, and the page says so.
- `approval: written`: the program agreed in writing; the owner keeps that message.

Read the program's disclosure rules again before writing: what may be shown, whether its name may be used, what must
be redacted. A private program stays unnamed and unmentioned even after a disclosure, unless the program's own
approval says otherwise: on some platforms revealing that a private program exists is itself a violation. Show no
personal data, no secrets, nothing the program asked to keep out, and no working exploit for a bug that might still be
live elsewhere. Branch `claude/bug-bounty-finding-<slug>`, commit `Bug bounty: finding, <title>`; open it as a
**draft** and say in the description which approval it rests on, so the owner confirms it before merging.