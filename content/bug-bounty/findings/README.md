# Bug bounty findings

One folder per finding, with `en.md`, `ua.md` and `pl.md`:
`content/bug-bounty/findings/<slug>/en.md` → `lvlulcuma.com/en/bug-bounty/findings/<slug>/`.

A finding is a real report sent to a real program. It's published here **only after the program agreed to its
disclosure**: through the platform's own disclosure (`approval: platform`, with `report:` linking the disclosed report)
or in writing (`approval: written`). Until then nothing about it goes on the site, not even a hint in a step. The
rules are in `docs/claude/bug-bounty-step.md`, section "Findings".

```yaml
---
title: "IDOR in an invoice export let any user read other teams' invoices"
dek: "One sentence: what was found and what it shows."
date: 2027-07-04        # the day it's published here
step: 18                # the step of the path it came from (content/bug-bounty/path.yml)
platform: "HackerOne"   # or Bugcrowd, Intigriti, YesWeHack, or the program's own
program: "Example Corp" # the program's name, as it's public
severity: medium        # low | medium | high | critical, as the program rated it
approval: platform      # platform | written
report: "https://hackerone.com/reports/..."   # the disclosed report (needed with approval: platform)
cwe: [639]
sources:
  - name: "The disclosed report on HackerOne"
    url: "https://hackerone.com/reports/..."
---
```
