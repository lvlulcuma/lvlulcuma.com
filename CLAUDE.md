# lvlulcuma.com: instructions for Claude

A static cybersecurity site: weekly news digests and incident breakdowns, monthly articles, step-by-step guides,
a career Roadmap (fields → jobs → what to learn), research, home lab ideas built step by step, a Forensics hub that
gathers the digital forensics material with worked write-ups, and a Bug bounty section that records one way into bug
bounty as an ordered path of steps. Astro, fully static, **every page works without JavaScript** (small scripts
are optional extras, under the rules in "Scripts" below), hosted on Cloudflare (every merge into `main` deploys).
README.md explains the site for people; this file and `docs/claude/` are the working rules for Claude, including
scheduled runs that nobody is watching.

## How changes reach the site

- **Never push to `main` yourself.** Work on a branch named `claude/<short-topic>`, commit, push, and open a pull
  request. The site owner reviews and merges.
- **One exception: the weekly digest, with a breakdown for each of its stories.** It goes on a branch named exactly
  `claude/digest-YYYY-wNN` and touches only `content/news/weeks/YYYY-wNN/` and the new breakdown folders written
  with it (`content/news/incidents/<folder>/`, each linked from a story of that week). It's written just after
  midnight on Monday (Eastern Time). `.github/workflows/digest-auto-publish.yml` checks the pull request as soon as
  it opens and merges it by itself at 01:11 that Monday (or at the next hourly run, if it's ready later) when every
  check passes. Anything else in that pull request (any other file, a breakdown no story links to, a change to a
  breakdown that's already published) stops the automatic merge.
- **Other incident breakdowns** (a later update, or one written outside the digest) are normal pull requests,
  unless the owner asked for that breakdown to be published automatically. Only then use a branch named
  `claude/autopublish-incident-<folder>`: the same workflow publishes it (rules in `docs/claude/incident-breakdown.md`).
- If you aren't confident in a piece of work (thin sources, a check you can't make pass, a rule you had to bend),
  open the pull request as a **draft** and say why in its description. Drafts are never published automatically.
- Commit messages: `Area: what changed`, for example `News: week 45 digest` or `Roadmap: what to learn for Threat Intelligence Analyst`.

## Checks before every pull request

```
npm ci
npm run build:all-langs   # every language on (Polish is written but switched off), then the link check
npm run build             # as published; must end with "CSP check passed"
npm run check:links       # 0 broken
```

Don't commit `dist/`, `node_modules/`, temporary files or screenshots. `content/settings.yml` must stay unchanged
(`build:all-langs` restores it by itself).

## Rules for everything you write

- **Plain, friendly English**: short sentences (one idea each, about 15 words on average, none over 25;
  `python3 scripts/sentences.py <files>` lists the long ones), everyday words, explain a term in a few words the
  first time. Less text, said accurately, beats more text (the owner's rule, 19 Dec 2026).
  US spelling (organization, behavior). Concrete beats general: name the tool, the number, the date.
- **Three languages**: every page is written in English (`en.md`), Ukrainian (`ua.md`) and Polish (`pl.md`),
  guides included. Ukrainian is labelled **`ua`** (not `uk`) in folders, URLs and labels.
  **Translate by meaning, not word for word**; check the context. Terms and style: `docs/claude/translation.md`.
- **russia is always lowercase** in every language (russia, russian, росія, rosja), except proper names like the
  marketplace "Russian Market". Avoid starting a sentence with it.
- **No page may say which languages it's in.** The language switch is enough.
- **Write to the reader, never as a report to the owner.** Every page speaks from the site to its readers: what
  happened, what it shows, what to do. Summaries (`dek:`, `summary:` and the like) say what the reader gets, not what
  the writer did ("I went through the history, counted the commits and turned the clues into checks" is wrong). A
  method note says how a number is made ("Counted from the git history up to 5.6.1"), and a result names the setup
  ("On an Ubuntu 24.04 test machine, …"), never "I cloned…", "I got…". The same holds in Ukrainian and Polish.
- **Nothing personal about the author** on the site or in this repository: not where he lives, not which devices
  he owns, not his schooling or employers, and no "main focus" of his work. First-person wording ("I test…") is fine.
  The only contact address is lvlulcuma@outlook.com (also for security reports).
- Facts must come from sources you actually read in this run; keep at least two good sources per news story
  where possible, and put them in the file's `sources:`. Never invent quotes, numbers or dates.
- **Show it, don't only tell it** (the owner's rule, 17 Dec 2026: "people don't really like when everything is
  text"). Every new page is easy and entertaining to follow: break the text up with the site's components, such as
  pictures from `visuals:` (cards for a set of things, a window for a form or a setting, a route for a flow, a window
  with `states` for before and after), boxes (`> [!TIP]`), tiles, numbered steps and short paragraphs. Where a list of
  things, settings or numbers can be a card, a window or a tile, draw it instead of writing it out; a screen of plain
  paragraphs is too much. Bug bounty steps get most of this from their page (`docs/claude/bug-bounty-step.md`,
  section 4).
- **Questions for the reader are worth answering** (the owner's rule, 23 Dec 2026), in every quiz, checkpoint and
  "Check yourself": a small situation with a decision or a surprise in it, never a dull test of names, dates or
  definitions. Each is answered by what the page (or the week) covered, and leaves something the reader will use again.
  How to judge one: `docs/claude/bug-bounty-step.md`, section 4b.
- **Code and data in code blocks look the way developers see them:** JSON (and YAML, HTTP bodies and the like) on
  several lines, one key or item per line, two spaces per level. The build lays out a one-line ```json block by
  itself, but write it laid out anyway. A short piece quoted inside a sentence (`"accountId": 57`) is fine inline.
- Keep the design as it is: use the existing CSS variables and components, and don't add inline styles (the CSP
  check fails on them). JavaScript only under the rules in "Scripts" below.

## Scripts: small extras only

The owner's decision (19 Dec 2026): interactive extras such as a terminal, a quiz or a game may use JavaScript, under
rules strict enough for a security site. How to build one: `docs/claude/interactive.md`. `npm run build` enforces the
rules marked (checked).

- **Reading never needs a script.** Every page is complete with JavaScript off, blocked or broken: all text, links,
  menus and answers are in the HTML. A script only adds something on top (typing, tapping, a score).
- **Only the site's own files** (checked): a `<script>` in an Astro component, which the build turns into a file in
  `/_astro/`. No code inside a page, no `onclick=""`, no third-party scripts, CDNs, frameworks or browser packages.
- **No network** (checked): a script never fetches, sends or loads anything. What a feature needs is in the page.
- **No HTML from text** (checked; Trusted Types block it in browsers too): build the page with `textContent`,
  `createElement` and `classList`. Never `innerHTML`, `insertAdjacentHTML`, `document.write`, `eval` or `new
  Function`, and no inline styles from a script (toggle a class).
- **No cookies, analytics or tracking** (checked for cookies). A feature may keep the reader's own progress or score,
  or what they typed into it (the terminal's history), in `localStorage`, in their browser only, with a way to reset
  it. Progress also goes into the reader's **save code** (`src/scripts/saves.ts`: `save` and `load` in the terminal,
  the CTF page's save box), which they copy and load in another browser themselves; nothing is sent anywhere.
- **For everyone:** works by keyboard alone, says what changed to screen readers, respects reduced motion, fits a
  360 px phone, light and dark.
- **Three languages:** every word a script shows comes from the page or `content/ui/<lang>.yml`, never from
  English written inside the script.
- **One feature per pull request**, tested with JavaScript on and off.
- **Keep the site's claims true.** The README, SECURITY.md, the About page, the footer and "How this site is
  secured" say every page works without JavaScript, scripts are the site's own and send nothing, and there are no
  third-party scripts, cookies, analytics or trackers. A feature that would change any of that needs the owner's yes.

## Overview pages and step-by-step guides

The owner's rule for every section of the site:

- **Overview pages stay high level**, like the lab's Get started: what something is, why it matters, which choice to
  make and the few commands that count, with pictures where they help. No click-by-click instructions there.
  **Bug bounty steps are the exception** (the owner's ask, 16 Dec 2026): a step gives every task it took, in order, so
  readers can follow it on their own like a guide (`docs/claude/bug-bounty-step.md`, section 4).
- **Detailed how-tos are guides** in `content/guides/`, one per task ("Install VMware Workstation Pro on Windows").
  The overview page offers each one as an optional extra **right where it talks about that task**: a "Step by step"
  line under that sentence. In the text, `<!-- guide: install-utm -->` at the end of the paragraph or list item
  (several guides for one task on different systems: `<!-- guide: set-up-kali-vmware, set-up-kali-utm -->`); in a
  picture's card, a `guide:` field (several, one per hypervisor: separated by commas). Works on Get started and
  inside guides (`fillGuideRefs` and `guideRefHtml` in `src/lib/content.ts` can serve other pages too).
- **Guides are for beginners too**, so they show what the reader will see: pictures drawn in HTML and CSS (an app's
  window, where to click, a firmware screen, a fold per computer maker), never screenshots. Their words go under
  `visuals:` in the guide's front matter and a line `<!-- pic: <name> -->` places each one (`docs/claude/guide.md`).
  A guide for several systems puts each system's steps in its own labelled box (`<!-- for: windows -->`).
- **Every guide stands on its own:** someone may arrive just for that one task. "Before you start" (`requires:`) lists
  only guides whose result its steps can't do without, never one that merely comes earlier on the lab's path
  (`docs/claude/guide.md`, section 3).
- **A guide the page needs but that isn't written yet** goes in `content/guides/planned.yml`. Its mention says
  "Coming soon", without a link, until the guide is published; the build stops on a name that's neither written nor
  planned.
- **Order of work:** finish the overview page first. Then write each guide it announces **separately, one guide per
  request and per pull request** (`docs/claude/guide.md`), so each gets its own research and full precision. Never
  write the guides in the same run as the page that announces them.

## Playbooks

| Task | Playbook |
|---|---|
| Weekly news digest and its breakdowns (scheduled, Mondays at midnight) | `docs/claude/weekly-digest.md` |
| An incident breakdown (one big incident, its own page) | `docs/claude/incident-breakdown.md` |
| Topic ideas for the next monthly article | `docs/claude/article-topics.md` |
| One Roadmap job's "what to learn" | `docs/claude/roadmap-job.md` |
| One Roadmap topic's own page (teaches the whole topic) | `docs/claude/roadmap-topic.md` |
| One CWE weakness explained (attack + defense) | `docs/claude/cwe-entry.md` |
| One home lab idea (a step-by-step build) | `docs/claude/lab-idea.md` |
| One forensics write-up (a worked case for the Forensics hub) | `docs/claude/forensics-writeup.md` |
| One step of the Bug bounty path, or one disclosed finding | `docs/claude/bug-bounty-step.md` |
| One step-by-step guide (the next one is first in `content/guides/planned.yml`) | `docs/claude/guide.md` |
| An interactive extra (a script: terminal, quiz, game) | `docs/claude/interactive.md` |
| Monthly site check | `docs/claude/site-check.md` |
| Words and style in Ukrainian and Polish | `docs/claude/translation.md` |

## Where things are

- `content/`: all text. Pages in `content/pages/<page>/<lang>.md`, interface words in `content/ui/<lang>.yml`,
  news in `content/news/weeks/` and `content/news/incidents/`, articles in `content/articles/`, guides in
  `content/guides/` (the ones still to write: `content/guides/planned.yml`), home lab ideas in `content/lab/` (their downloads in `public/lab/<idea>/`), the Forensics hub's text in
  `content/pages/forensics/` and its write-ups in `content/forensics/writeups/`, the Bug bounty hub's text in
  `content/pages/bug-bounty/` with its path in `content/bug-bounty/path.yml`, steps in `content/bug-bounty/steps/` and
  findings in `content/bug-bounty/findings/`, the Roadmap in `content/roadmap/{fields,jobs,topics}/`, the CWE write-ups in `content/cwe/<id>/`
  (the categories and CWE names are in `content/cwe/owasp-2025.yml`). `content/README.md` maps pages to files.
- `src/`: Astro pages, components (with their `<script>`, if they have one), `src/lib/*.ts` helpers,
  `src/styles/global.css`. The site's terminal (home page and the drop-down one on every other page): commands in
`src/scripts/terminal.ts`, words and menu in `src/lib/terminal.ts`. The CTF hunt's flags and where each one hides: `src/lib/ctf-flags.json` (the build checks
  them with `scripts/check-ctf.mjs`; change a flag there and in its hiding place together). Save codes: `src/scripts/saves.ts`,
  with each feature's items in `src/lib/save-ids.json` (new items only ever go at the end of a list). Content schemas: `src/content.config.ts`.
- `scripts/`: build steps (`check-csp.mjs`, …), `check-links.mjs`, `build-all-langs.mjs`, `sentences.py` (lists the
  sentences over 25 words in the files you give it), and `scripts/roadmap/`
  (`next_job.py`, `next_topic.py`, `topic_inventory.py`, `write_job.py`).
