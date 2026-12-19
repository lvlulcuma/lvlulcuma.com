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

- Only when the feature needs it (a score, progress, found flags). Use `localStorage` with keys `lvl:<feature>`,
  every read and write inside `try { … } catch {}` (it can be off, full or blocked), and a visible way to reset it.
- Nothing personal, nothing sent anywhere, no cookies. The site's privacy line stays true.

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

The README ("no JavaScript runs in your browser"), SECURITY.md, the About page ("No cookies, no analytics, no
JavaScript"), the footer (`noTrack` in `content/ui/<lang>.yml`) and "How this site is secured" (its "Hosting"
paragraph and the "JavaScript files" number beside the page) describe the site as script-free. The pull request that
ships the first script rewrites them, in three languages, to what is then true: small, optional scripts from this
domain only, no cookies, no trackers, no analytics. Later features update the "JavaScript files" number if it
changes.
