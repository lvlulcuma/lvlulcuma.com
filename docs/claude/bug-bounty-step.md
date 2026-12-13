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

A step is written **after** the owner has done it, from **his notes**: the dates he worked on it, the hours, which labs
he finished, what was hard, what he got wrong, what clicked. They come from the chat, from his notes in the "Web bug
bounty mastery path" doc, or from his checklist for that week. Never invent any of it: not a number, not a struggle,
not a result. If the notes are missing or thin, ask; if nobody can answer (a scheduled run), open the pull request
as a **draft** with the lesson written and the "How it went" section marked as waiting for his notes.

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

`##` sections (numbered by the page and listed in the box). The usual order:

1. **Why now.** What the earlier steps gave you, and what this one adds. Two or three sentences.
2. **What to learn.** The ideas, high level, in plain words, with the topic and CWE pages for the details.
3. **How to practice.** Which labs or exercises, in which order, roughly how long, and what counts as done
   ("all Practitioner labs on the topic, without the solution"). For a method step: the setup or routine, as a short
   numbered list, with a step-by-step guide where one exists (`<!-- guide: … -->`, as on overview pages).
4. **How it went.** The owner's run, in the first person: dates, hours, labs done, what took longest, mistakes,
   what clicked. Real numbers only (section 1).
5. **Take it to a real app.** A short checklist of what to look for in an app once this step is done: places,
   signals, questions to ask. Method only.
6. **What's next.** One or two sentences that hand over to the next step.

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
be redacted. Show no personal data, no secrets, nothing the program asked to keep out, and no working exploit for a
bug that might still be live elsewhere. Branch `claude/bug-bounty-finding-<slug>`, commit
`Bug bounty: finding, <title>`; open it as a **draft** and say in the description which approval it rests on, so the
owner confirms it before merging.
