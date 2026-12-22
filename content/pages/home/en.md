---
# Home page → lvlulcuma.com/en/
title: "Field notes on cybersecurity"   # browser tab, Google and RSS title
kicker: "Field notes · cybersecurity"   # small blue line above the headline
headline: "How security fails, and how to make it hold."
intro: "One practical write-up a month on cybersecurity: research, lab work and checklists for people who build, defend and test systems."   # sentence under the headline (also the Google description)
ls:   # the terminal menu under the headline: one short line per section, shown in the order of the header menu (counts are added automatically)
  news: "security news every week, big attacks explained"
  articles: "one write-up a month"
  guides: "set something up, step by step"
  cwe: "weaknesses explained for attackers and defenders"
  roadmap: "new to security? start here"
  research: "longer studies with real data"
  lab: "home lab ideas, built step by step"
  forensics: "digital forensics: a learning path, labs and write-ups"
  bug-bounty: "an ordered path into bug bounty, step by step"
  about: "what this site is and who writes it"
  contact: "email, with ready-made templates"
tree_summary: "{dirs} directories, {files} files"   # last line of the menu on phones (it turns into `tree` output there)
terminal:   # the site's terminal: the home page's menu takes commands, and every other page has a drop-down one (the key under Esc, or the footer's button). Words for both (src/lib/terminal.ts); only with JavaScript on, without it the menu is plain links. {cmd}, {arg} and {name} are filled in; a list prints one line each
  label: "Command"   # screen readers: the name of the input line
  placeholder: "type help and press Enter"   # the hint until the first command has run
  placeholder_next: "type a command and press Enter"   # the hint from then on (after the first command, typed or from a "try" button)
  try: "try"   # before the buttons that run a command with one tap
  examples: ["help", "whoami", "sudo su"]
  intro: "Type a command and press Enter. Tab finishes names and paths, ↑ and ↓ bring back what you typed, Esc leaves."
  commands:   # help's list, one line per command
    help: "this list"
    ls: "the sections, or what's inside one, like ls guides"
    cd: "open a section or any page in it, like cd guides/check-hash"
    cat: "what a page is about, like cat about.md"
    search: "find pages by title, summary or section, like search burp"
    toc: "the sections of this page"
    goto: "jump to one of them, like goto 2"
    top: "back to the top of the page"
    lang: "this page in another language, like lang ua"
    save: "a code that keeps your progress, for another browser or device"
    load: "bring progress back from a code, like load lvl1-…"
    whoami: "who you are here"
    pwd: "where you are"
    date: "today's date and time"
    echo: "say something back"
    history: "what you typed, on every page (history -c clears it)"
    clear: "clear the screen (Ctrl+L)"
  not_found: "{cmd}: command not found. Type help for the list."
  opening: "Opening {name} …"
  no_such: "{cmd}: {arg}: No such file or directory"
  is_dir: "cat: {name}: Is a directory. Open it with cd {name}"
  cat_what: "cat: which page? Try cat about.md"
  cat_open: "Open it with cd {name}"
  home: "You're already home: ~/lvlulcuma. Try cd news."
  whoami: "guest: no account, no cookies, just reading."
  pwd: "/home/guest/lvlulcuma"
  sudo: "guest is not in the sudoers file. This incident will be reported."
  rm: "rm: cannot remove '{arg}': Read-only file system"
  rm_root:
    - "rm: it is dangerous to operate recursively on '/'"
    - "rm: use --no-preserve-root to override this failsafe"
  exit: "There's nowhere to log out to. Type ls to look around."
  search_what: "search: what for? Try search burp"
  search_none: "search: nothing found for “{q}”. Try another word"
  search_more: "…and {n} more. Add a word to narrow it down"
  toc_none: "toc: this page has no sections"
  goto_what: "goto: which section? Type toc to see them"
  goto_none: "goto: {arg}: no such section. Type toc to see them"
  lang_list: "lang: {langs}"   # the site's languages, the current one in [brackets]
  lang_none: "lang: {arg}: not on this site. Try {langs}"
  quick_hint: "Type help for the commands. ` or Esc closes."   # the drop-down terminal on every other page (opened with the key under Esc)
  quick_open: "Terminal"   # the buttons that open it, in the path bar and the footer
  not_dir: "{cmd}: {name}: Not a directory"
  no_page: "{cmd}: {name}: no page here, only what's inside. Try ls {name}"   # a folder with no page of its own
  ctf_dir: "8 flags hidden on this site. Find them all"   # ls -a: the hidden .ctf/ folder (opens the CTF hunt)
  ctf_file: "you weren't supposed to see this"   # ls -a: the hidden .flag file (cat .flag prints a CTF flag)
  console:   # printed to the browser console (a CTF flag): {flag} = the flag, {ctf} = the CTF page's address
    - "You opened the console. Good instinct: sites often log more than they show."
    - "Here's your flag: {flag}"
    - "7 more are hidden on this site: {ctf}"
  save_none: "save: nothing to save yet. Flags you find in Capture the flag, and parts and checkpoints you finish on the Bug bounty path, go into the code."   # save: progress lives in this browser only; a save code carries it to another browser or device (src/scripts/saves.ts)
  save_code: "Your save code:"   # printed above the code
  save_holds: "It holds: {what}."   # {what} = save_ctf, filled in
  save_ctf: "Capture the flag, {n} of {total} flags"
  save_bb: "Bug bounty path, parts done: {n}"
  save_ck: "Bug bounty checkpoints passed: {n}"
  save_copied: "Copied. In another browser or on another device, type load and paste the code."
  save_how: "In another browser or on another device, type load and the code."   # when the browser doesn't allow copying
  load_what: "load: which code? Type save where your progress is, then load and the code here."
  load_bad: "load: {arg}: not a save code. Check it for typos."
  load_newer: "load: this code is from a newer version of the site. Reload the page and try again."
  load_blocked: "load: this browser doesn't let the site keep anything (a private window, or site data turned off)."
  load_ok: "Loaded. Now in this browser: {what}."
  history_cleared: "History cleared."   # history -c
year:   # "{year} in articles", the last block: one card per month of this year and the days until the next article
  heading: "{year} in articles"
  intro: "One article a month, out on the last Monday. Each card is a month with its article."
  next: "Next article"
  in: "in {n}"        # {n} = "23 days"
  today: "out today"
  day_one: "day"
  day_other: "days"
topic_week:   # "Topic of the week" beside the headline: a Roadmap topic that several jobs need, picked automatically (a different one each week, when the site is rebuilt)
  heading: "Topic of the week"
  more: "and {n} more"   # after the first jobs, when more than four jobs need the topic
  all: "Explore the Roadmap"   # link at the bottom, to the Roadmap
spotlight:   # "Job spotlight": one job from the Roadmap, a different one each week (picked automatically)
  heading: "Job spotlight"
  all: "All fields"        # link at the top right, to the Roadmap
  go: "See it on the Roadmap"
  path: "{count}, from first steps to expert. Apply after: {level} (topics 1–{n})."   # under the bar of topics, for jobs with a "what to learn" list: {count} = all topics, {level} = the level employers usually expect, {n} = topics up to it
# "New this week": the box beside the headline (under it on phones). It fills itself with everything published
# or changed on the site in the last 7 days: weekly digests, incident breakdowns, articles, guides, CWE write-ups,
# Roadmap jobs, research, lab ideas, forensics write-ups, bug bounty steps and findings, and their `revisions:`. A row
# drops off 7 days after its date (the site is rebuilt every night). Under the list the box adds when the next digest
# and the next article are due, and the RSS link.
changes:
  heading: "New this week"
  labels:   # the small word above each title, saying what it is (CWE write-ups show their number instead, like CWE-639)
    week: "Weekly digest"
    incident: "Breakdown"
    article: "Article"
    cwe: "CWE"
    guide: "Guide"
    roadmap: "Roadmap"
    research: "Research"
    lab: "Lab idea"
    writeup: "Write-up"
    step: "Bug bounty"   # a step of the Bug bounty path (shown with its number: "Step 2")
    finding: "Bug bounty finding"
    site: "Site"   # the announcements below
  roadmap: "What to learn: {job}"   # title of a Roadmap row; {job} is the job's name
  roadmap_n: "What to learn for {jobs}"   # one line for several Roadmap jobs at once; {jobs} is "9 jobs"
  updated: "Updated"                # before the note of something that changed after it was published
  more: "{n} more"   # opens the rest when there are more sections than fit (five, three on phones)
  empty: "Nothing new in the last 7 days."
  next_digest: "Next digest"
# Announcements: news about the site that the box can't see by itself (a new section, a new feature).
# Each one is in the box for 7 days from its date, like everything else, then drops off. Old ones can stay here.
#   date:   the day it went live (YYYY-MM-DD)
#   title:  a few words
#   text:   optional: one short sentence, shown under the title
#   link:   optional: a page on this site without the language, like "/guides/", or a full https:// address
announcements:
  - date: 2026-12-19
    title: "New: a capture-the-flag hunt"
    text: "Eight flags are hidden on this site, each behind a real recon skill. Hints included."
    link: "/ctf/"
  - date: 2026-12-19
    title: "The home page menu takes commands"
    text: "Type help in the terminal on the home page: ls, cd, whoami and a few surprises."
  - date: 2026-12-12
    title: "New section: Bug bounty"
    text: "An ordered path into bug bounty, written up step by step from January."
    link: "/bug-bounty/"
  - date: 2026-11-01
    title: "New section: Weaknesses (CWE)"
    text: "Software weaknesses explained for attackers and defenders."
    link: "/cwe/"
  - date: 2026-10-26
    title: "New section: Guides"
    text: "Step-by-step instructions for installing and securing tools, starting with six."
    link: "/guides/"
---
