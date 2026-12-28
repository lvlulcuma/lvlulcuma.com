# Bug bounty steps

One folder per step of the path on `/bug-bounty/`, with `en.md`, `ua.md` and `pl.md`:
`content/bug-bounty/steps/<slug>/en.md` → `lvlulcuma.com/en/bug-bounty/<slug>/`.

The step's place on the path (its number, phase, type and due date) is in `content/bug-bounty/path.yml`; the file here
names it with `step:`. Once a step is published, its page replaces the planned title on the hub. How to write one:
`docs/claude/bug-bounty-step.md`.

```yaml
---
title: "Access control and IDOR"
dek: "One sentence: what the reader gets from this step."
step: 2                 # its number in content/bug-bounty/path.yml
date: 2027-01-17        # the day it's published (the Sunday it goes up)
week: 2                 # the week of the plan it was worked through
from: 2027-01-11        # the days it was worked through
to: 2027-01-16
hours: 7.5              # how long it took
cwe: [639, 862]         # CWEs it practices (checked against content/cwe/owasp-2025.yml)
topics: [web-app-testing, auth-bugs]   # Roadmap topic folders it practices (checked at build)
lab: web-app-hacking    # optional: a lab idea folder in content/lab/ it uses
medium: "https://medium.com/..."   # optional: the Medium story that tells this step, once it's out
# visuals: pictures as in guides (docs/claude/guide.md), each placed by a line <!-- pic: <name> -->
# went: "How it went" drawn as numbers: stats, hours per part, snags (docs/claude/bug-bounty-step.md, section 4a)
# reports: "Reports worth reading" drawn as cards: title, url, where, year, paid, line
# checkpoint: the quiz before the finish line: kind, q, options, answer, why, see, pic (section 4b)
#   see: a part's number, went, checklist or reports; an earlier step's: "setup:4", "setup:reports"
sources:
  - name: "PortSwigger Web Security Academy: Access control"
    url: "https://portswigger.net/web-security/access-control"
---
```

The folder name becomes the address, so keep it short and lowercase (`access-control`). `findings` and `rss.xml`
are taken.
