# Playbook: one interactive extra (a script)

An interactive extra is something a reader does on a page: types into the home page's terminal, answers a quiz and
sees a score, finds a hidden flag, ticks off topics they've read. Since 19 Dec 2026 these may use JavaScript (the
owner's decision), under the rules in CLAUDE.md → "Scripts". This file says how to build one so the rules hold.

**One feature per run and per pull request.** A feature and the page text it needs go together; a second feature
waits for its own pull request.

## 1. The page comes first

- Build the HTML so the page is complete and useful with JavaScript off: the menu still links everywhere, a quiz
  still shows its answers (in `<details>`, as "Check yourself" does today), a terminal still lists the sections.
  Then add the script on top. If JavaScript fails, the reader must lose only the extra, never content.
- Parts that only make sense with the script (an input line, a score) are in the HTML but hidden by CSS until the
  script marks the component as running: the script adds a class (for example `is-live`) to the component's own
  element, and CSS shows the extra parts only under it (`.lsmenu:not(.is-live) .term-in { display: none; }`). Never
  hide content from readers without JavaScript this way, only the extra.
- Everything the script needs is already in the page: data in `data-*` attributes or in hidden elements the build
  writes (`<template>`, `hidden` lists). No JSON in a `<script>` tag (the CSP check rejects every `<script>` that
  isn't a file) and no requests (the policy blocks them).

## 2. Where the code goes

- In the component that shows the feature, as a plain `<script>` (TypeScript is fine) at the end of the `.astro`
  file. Astro bundles it into `/_astro/<name>.<hash>.js` and adds `<script type="module" src="…">` to every page
  that uses the component. `vite.build.assetsInlineLimit: 0` in `astro.config.mjs` keeps it a file, however small.
- No `is:inline`, no `define:vars` (both write code into the page), no `client:*` islands, no UI framework and no
  npm package for the browser. Plain DOM code, small enough to read in one sitting.
- Look elements up from the component's own root (`root.querySelector(...)`), so two features on a page never
  clash, and do nothing if the root isn't there.
- Build what the reader sees with `document.createElement`, `textContent`, `append`, `classList` and
  `setAttribute` (never `style`). The page's `Content-Security-Policy` has `require-trusted-types-for 'script'` and
  `trusted-types 'none'`, so `innerHTML` and the like throw in every current browser anyway; the build check catches
  them first.
- Reader input is text, always: show it with `textContent`, never let it pick an element, a URL or a property name
  unchecked. Links a script shows come from a fixed list the build wrote into the page, not from what was typed.

## 3. Words in three languages

- Every word the script shows comes from the page: the build writes the strings (from `content/ui/<lang>.yml` or
  the page's own front matter) into `data-*` attributes or hidden elements, and the script reads them. No English
  inside the script, apart from things that are the same in every language (command names such as `ls` or `cd`,
  file names on the English menu).
- Translate by meaning, like any page (`docs/claude/translation.md`).

## 4. For everyone

- **Keyboard:** everything works with Tab, Enter, Space and Esc; the focus ring stays visible; nothing traps the
  focus (Tab always leaves the feature). Don't move focus or scroll the page by yourself when it loads.
- **Screen readers:** a real `<label>` (visible or `visually-hidden`) for every input; new output goes in an
  element with `aria-live="polite"`; decorative parts keep `aria-hidden="true"`.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, text appears at once (no typing effect, no blinking).
- **Phones:** fits 360–390 px with no sideways scroll; the on-screen keyboard mustn't hide what the reader types.
  Inputs use `font-size` of at least 16px, or iPhones zoom in.
- **Light and dark:** use the existing CSS variables only.

## 5. Saved state

- Only when the feature needs it (a score, progress, found flags, the terminal's history). Use `localStorage` with keys `lvl:<feature>`,
  every read and write inside `try { … } catch {}` (it can be off, full or blocked), and a visible way to reset it.
- Nothing personal, nothing sent anywhere, no cookies. The site's privacy line stays true.
- **Save codes** (`src/scripts/saves.ts`, Dec 2026) carry progress to another browser or device, or back after the
  browser cleared it (private windows, Safari's 7-day rule for script storage): the terminal's `save` prints a code like
  `lvl1-c25-8e01` and `load <code>` brings it back; the CTF page has the same as a box. A code is `lvl` + version, one
  part per feature (a letter, then the items done as a hex bit mask over the feature's list in `src/lib/save-ids.json`),
  and four check characters for typos. Loading only adds items, only to listed features, only items from their lists.
- **"Not in a save code yet":** `lvl:saved` keeps the last code the reader took (printed by `save`, copied on the CTF
  page, or loaded). `unsaved(feature)` in `saves.ts` says whether there's progress it doesn't hold; the hub and the CTF
  page then show a short warning line, and listen for the `lvl:saved` event to hide it. Browsers don't say when they'll
  delete a site's data, so pages never show a countdown. Only Safari readers (`isSafari()`, by the browser's own name)
  get one line that Safari can clear it after 7 days without a click or tap on the site (WebKit's tracking
  prevention); nobody else sees it (the owner's call, 19 Dec 2026).
- **The hub's progress box** (`.bb-mine`, `src/pages/[lang]/bug-bounty/index.astro`): steps done with a square each,
  the save code with Copy, the reminder, the Safari line, a form that loads a code, Start over. Above the path on
  smaller screens; from 1340px in the right column beside the title, where it stays (not sticky: the owner's pick).
- Progress that's a set of things (flags found, steps done, topics read) joins save codes this way: store the item ids
  as a JSON list under `lvl:<feature>` with `readItems`/`writeItems`; add the feature's items to `src/lib/save-ids.json`
  and an entry to `FEATURES` in `saves.ts` with an unused letter; add `save_<feature>` ("Capture the flag, {n} of {total}
  flags") to `terminal:` in the three home texts and to `TERM_KEYS` (`src/lib/terminal.ts`); and listen for the
  `lvl:loaded` event (and `storage`, for other tabs) to repaint, as the CTF page does. **Lists only grow at the end:**
  never remove, rename or reorder an item, or codes readers already have would bring back the wrong ones. Anything
  else (a score, a setting) needs a new code version: say so in the pull request.

## 6. Checks before the pull request

```
npm ci
npm run build:all-langs   # then the link check
npm run build             # ends "CSP check passed: … script file(s), … in use, all within the script rules."
npm run check:links       # 0 broken
```

- **With the real policy:** serve `dist/` and add the `/*` headers from `public/_headers` to every response (in
  Playwright, `page.route("**/*", …)` with `route.fulfill({ response, headers })`), then use the feature in
  Chromium. The console must show no CSP or Trusted Types errors.
- **With JavaScript off:** a Playwright context with `java_script_enabled=False`. The page must read and link the
  same as before, with no empty input lines or dead buttons on show.
- **Keyboard only, phone width (375 px), light and dark, reduced motion:** screenshots of each, and a short
  recording of the feature in use for the owner (stills can't show interaction).
- If the check flags something (a regular expression in `scripts/check-csp.mjs` matched), change the code. Never
  loosen the check or the policy without the owner's yes.

## 7. Keep the site's words true

Since the home page's terminal (the first script, Dec 2026), these say what's true about scripts: the README ("How
it's built"), SECURITY.md ("Good to know"), the About page ("Nothing tracks you"), the footer (`noTrack` in
`content/ui/<lang>.yml`) and "How this site is secured" ("Hosting", and "Third-party scripts: 0" beside the page).
Every page works without JavaScript; scripts are the site's own files, only add interactive extras and send nothing
anywhere; no third-party scripts, cookies, analytics or trackers. A feature that would make any of these untrue
needs the owner's yes first, and then rewrites them in three languages.

## 8. The first one: the home page's terminal

`src/pages/[lang]/index.astro` is the example to copy: the menu's links stay plain HTML, the command line's words
are `terminal:` in `content/pages/home/<lang>.md`, written into a `<template class="term-words">` the script reads,
the script reads the sections from the menu's own links, and CSS shows the command line only under `.is-live`
("Home: the menu's command line" in `global.css`). Every page's path and title reach it through
`/_astro/term-tree-<lang>.<hash>.js` (`window.lvlTree`, a list of [path, title, summary, [[id, heading], …]]), which `scripts/term-tree.mjs` writes
after `astro build` and adds to every page (it needs the finished pages; noindex pages and the CTF page are left out),
so `cd`, `ls`, `cat`, `search` and Tab work on any page without a request. `scripts/check-csp.mjs` lets that one file
through only if it's nothing but that data.

The commands live in one place, `src/scripts/terminal.ts`, shared by the home terminal and the **drop-down terminal**
on every other page (`src/components/QuickTerminal.astro`, a `<dialog>` that the key under Esc opens and closes, plus
"Terminal" buttons at the right end of the path bar and in the footer, shown only when the script runs). Their words
and the menu come from `src/lib/terminal.ts`. A new command goes into `terminal.ts`, its `help` line into `TERM_CMDS`
(src/lib/terminal.ts) and `terminal: → commands:` in the three home texts.

Each command and its answer form one block (`.term-block`, a dashed line between them). A new command fades the older
blocks out step by step (`.is-old`: the one before the newest at half, the rest further; full colour again on focus,
or under a mouse that has really moved there: `.is-pointing`, so a long answer that grew under a still pointer stays
faded) and gives their links `tabindex="-1"`, so Tab reaches only the newest results; they stay clickable. An
animation on these blocks must not hold its end state (`backwards`, not `both`), or it overrides the fade. The
terminals share what was typed: the last 100 commands under `lvl:history`, so ↑/↓ and `history` carry on from page
to page (read again before each new line, so two tabs don't overwrite each other); `history -c` empties it. Save codes
leave it out. The drop-down grows with its output down to the window's bottom (on phones, about half the screen, above the keyboard),
then scrolls inside with the top edge fading out (`.is-scrolled`); `clear` takes it back to one line. In it, Tab goes
round the newest results and the prompt (Shift+Tab backwards, Tab with text still completes), typing on a result goes
back to the prompt, and an answer taller than the window opens at its first line. The home terminal is part of the
page, so Tab there still leaves it as usual.

The CTF hunt (`src/pages/[lang]/ctf.astro`, Dec 2026) is the example for a feature that keeps the reader's progress:
found flags are card ids in `localStorage` under `lvl:ctf`, read inside `try`, with a "Start over" button; flags are
checked by their SHA-256 hash (`crypto.subtle`), so the page never holds a flag in the open. Its save box (code, Copy,
a form that loads a code) is the example for save codes; its words are `save:` in `content/pages/ctf/<lang>.md`.

Bug bounty steps (Dec 2026) are the second: a checkbox in each part's "Done when" box marks it done
(`src/pages/[lang]/bug-bounty/[slug].astro`, items like `setup:2` under `lvl:bb`), and the hub's path shows the reader's
own progress with a "Start over" button (`src/pages/[lang]/bug-bounty/index.astro`, words `path: you:`).

The checkpoint before a Bug bounty step's finish line (`src/components/Checkpoint.astro`, Dec 2026) is the example for a
quiz. Without the script it's every question with its answers and a fold with the right one. The script moves each
answer's own words into a button (no words are written by the script), shows one question at a time, and moves the reason
from the fold into an `aria-live` box under the answers. Answered buttons get `aria-disabled` instead of `disabled`, so
the picked one keeps the focus; a click on "Next question" takes the focus to the new question. Only "passed" is kept,
as a save-code feature of its own (`ck`, letter `k`), so the terminal's "parts done" still counts only parts. What to
ask: `docs/claude/bug-bounty-step.md`, section 4b.

Long source lists (`src/components/Sources.astro`, Dec 2026) are the example for an extra that only changes how a
page's own content shows, with nothing stored: without the script, the sources after the first three fold under
"Show N more" (a `<details>`); with it, they join one list (each keeps its number, `li.value`) with "Show 10 more",
"Show all", "Show fewer" and "13 of 55 shown" under it, and lists of 20 or more get a find box that narrows them by
name or site (on the heading's line, ending where the sources end; under the heading on phones). The buttons and box are in the HTML, hidden
until `.is-live`; their words are `srcs*` in `content/ui/<lang>.yml`, read from `data-*` on the list.
