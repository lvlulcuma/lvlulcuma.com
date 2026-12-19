---
# CTF hunt → lvlulcuma.com/en/ctf/
# Not in the menu on purpose: readers find it through the home page's terminal (`ls -a` shows `.ctf/`) and the
# announcement in "New this week". The flags and where each one hides: src/lib/ctf-flags.json. The build checks
# that every flag is really in its place and that this page shows none of them (scripts/check-ctf.mjs).
# `code` in backticks is shown as code. Card order = the order in src/lib/ctf-flags.json; `id` must match.
updated: 2026-12-19
title: "Capture the flag"
intro: "Eight flags are hidden on this site. Each one sits behind a skill security testers use every day, and a browser is all you need, plus a terminal for one or two."
key: { label: "Flags hidden", value: "8" }
picture_alt: "A pixel-art flag on a pole"
how:
  heading: "How it works"
  items:
    - title: "Spot a flag"
      text: "Every flag looks like `lvl{some_words}`. Copy all of it, braces included."
    - title: "Start from a card"
      text: "Each card below says where to begin. Two hints and a walkthrough are folded under it, if you get stuck."
    - title: "Check it"
      text: "Paste the flag into the box. The card it belongs to turns green."
    - title: "Kept in your browser"
      text: "Found flags are saved in this browser only. Nothing is sent anywhere."
rules:
  heading: "Rules of the hunt"
  label: "Read this first"   # the tab on the box
  items:
    - text: "Only this site, and only what a browser shows or downloads. Every flag is in a public file."
    - text: "No scanners, no guessing addresses, no automated tools. None of the flags needs them."
    - text: "Cloudflare, GitHub and the domain's DNS aren't part of the hunt. Leave them alone."
    - text: "Found a real security problem instead of a flag? Report it privately, using the address in security.txt."
      link: "/.well-known/security.txt"
      link_text: "security.txt"
    - text: "Use these skills on other sites only with the owner's permission."
      link: "/lab/rules/"
      link_text: "Practice safely and legally"
check:
  heading: "Check a flag"
  label: "Flag"
  placeholder: "lvl{…}"
  button: "Check"
  progress: "{n} of {total} found"
  ok: "Correct! Flag found: {title}."
  again: "Already found: {title}."
  wrong: "That's not one of the flags. Check the spelling and the braces."
  empty: "Paste a flag first."
  done: "All {total} found. Every one of these skills is part of real recon. The Bug bounty path is a good next step."
  done_link: "/bug-bounty/"
  done_link_text: "Bug bounty"
  reset: "Start over"
  reset_ask: "Clear the flags found in this browser?"
  cleared: "Cleared. All {total} flags are hidden again."
  nojs: "Checking flags needs JavaScript, which is off or blocked here. You can still find every flag: they look like lvl{…}."
save:   # the save code box under the flag box (only with JavaScript on): the found flags as one short code that brings them back in another browser or on another device (src/scripts/saves.ts). `backticks` show as code; {n} and {total} are filled in
  heading: "Save code"
  intro: "Found flags stay in this browser only, and private windows or some browsers clear them after a while. This code brings them back in any browser, on any device. The site's terminal knows it too: `save` and `load`."
  new: "Copy it to keep your latest flags."   # shown when flags were found since the code was last copied (or the terminal's save, or a load)
  safari: "Safari can clear them after 7 days without a click or tap here."   # shown only in Safari
  empty: "Find a flag and your code shows up here."
  copy: "Copy"
  copied: "Copied."
  select: "Selected: press Ctrl+C (⌘C on a Mac) to copy it."   # when the browser doesn't allow copying from the button
  label: "Have a code?"
  placeholder: "lvl1-…"
  button: "Load"
  empty_in: "Paste a save code first."
  bad: "That's not a save code. Check it for typos."
  newer: "This code is from a newer version of the site. Reload the page and try again."
  blocked: "This browser doesn't let the site keep anything (a private window, or site data turned off)."
  loaded: "Loaded. Found in this browser now: {n} of {total}."
labels:
  easy: "Easy"
  medium: "Medium"
  skill: "Skill"
  start: "Start"
  hint: "Hint {n}"
  walk: "Walkthrough"
  why: "Why it matters"
  found: "Found"
flags_heading: "The flags"
flags:
  - id: source
    level: easy
    title: "Read the source"
    skill: "Viewing a page's HTML"
    start: { text: "The home page", link: "/" }
    hints:
      - "A page shows less than the server sent. Your browser can show you the rest."
      - "Look for a comment. In HTML, one starts with `<!--` and ends with `-->`."
    walk:
      - "Open the home page."
      - "Right-click an empty spot and choose View Page Source, or press `Ctrl+U` on Windows and Linux. In Safari, first turn on Settings → Advanced → Show features for web developers, then choose Develop → Show Page Source."
      - "Search the source for `lvl{` with `Ctrl+F` (`Cmd+F` on a Mac)."
    why: "Developers leave notes, old links and internal names in HTML comments, and every visitor downloads them. Reading the source is the first thing to do with any web app."
  - id: console
    level: easy
    title: "Open the console"
    skill: "The browser's developer tools"
    start: { text: "The home page", link: "/" }
    hints:
      - "Scripts can write messages that only developers see."
      - "The developer tools have a tab where those messages land."
    walk:
      - "Open the home page."
      - "Open the developer tools: `F12` or `Ctrl+Shift+I` on Windows and Linux, `Cmd+Option+I` on a Mac. In Safari, turn on Show features for web developers first, as in the first flag."
      - "Click the Console tab and read the messages there."
    why: "Web apps print debug notes, errors and sometimes data that was never meant to leave the server. The console is also where a page complains when you poke at it, which tells you how it works."
  - id: dotfile
    level: easy
    title: "Hidden files"
    skill: "Listing files in Linux"
    start: { text: "The terminal on the home page", link: "/" }
    hints:
      - "`help` doesn't list everything, and neither does a plain `ls`."
      - "In Linux, a name that starts with a dot is hidden. Which option makes `ls` show all files?"
    walk:
      - "In the terminal on the home page, type `ls -a` and press Enter."
      - "Two hidden names appear at the top. Read the file with `cat .flag`."
    why: "Settings and secrets hide in dot files and folders: `.env`, `.git`, `.ssh`. A website that serves its own `.env` or `.git` by mistake is one of the classic bug bounty findings."
  - id: robots
    level: easy
    title: "Ask the robots"
    skill: "Reading robots.txt"
    start: { text: "The address bar" }
    hints:
      - "Websites tell search engines which pages to skip, and that list is public."
      - "It lives at the same address on every site: `/robots.txt`."
    walk:
      - "Open `lvlulcuma.com/robots.txt`."
      - "A `Disallow` line names a file search engines are asked to skip. Open that file."
    why: "robots.txt only asks crawlers to stay away. Its standard, RFC 9309, says its rules are not a form of access authorization. Testers read it on every target, because it often points at admin pages and forgotten folders."
  - id: css
    level: medium
    title: "Styles with a secret"
    skill: "Reading a site's CSS"
    start: { text: "Any page on this site" }
    hints:
      - "Not everything is in the HTML. A page loads other files too."
      - "Stylesheets can store values in custom properties, the names that start with two dashes."
    walk:
      - "Open the developer tools and select the `<html>` element in the Elements tab (Inspector in Firefox)."
      - "In the Styles panel, find the `:root` rule and read its custom properties (names start with `--`)."
      - "Or open the stylesheet itself: a `.css` file under `/_astro/`, in Chrome's Sources tab or Firefox's Style Editor, and search it for `lvl{`."
    why: "CSS and JavaScript files are public, and they often say more than the page does: API addresses, feature names, pages that aren't linked anywhere. Reading them is a normal part of mapping an app."
  - id: header
    level: medium
    title: "Read the headers"
    skill: "HTTP response headers"
    start: { text: "How this site is secured", link: "/colophon/" }
    hints:
      - "The page you see is only the body of the server's answer. Something comes before it."
      - "That page lists its headers, but not all of them."
    walk:
      - "Open How this site is secured, then open the developer tools on the Network tab."
      - "Reload the page, click the first request (the page itself) and read its Response Headers."
      - "Or, in a terminal: `curl -I https://lvlulcuma.com/en/colophon/`"
    why: "Headers tell you about the server, the framework, caching and security settings. A missing security header is a common finding, and a chatty one (a version number, a debug header) is a first clue."
  - id: image
    level: medium
    title: "Pictures talk"
    skill: "File metadata"
    start: { text: "The flag picture at the top of this page" }
    hints:
      - "A picture file holds more than pixels."
      - "Tools like exiftool read the text stored inside image files."
    walk:
      - "Save the flag picture: right-click it and choose Save Image As."
      - "Read its metadata in a terminal: `exiftool flag.png`, or `strings flag.png` and look for the line with `lvl{` (copy only up to the closing brace)."
    why: "Photos can carry where they were taken (GPS), the camera, the author's name and the software used. Investigators rely on it, and anyone posting photos should strip it first."
  - id: base64
    level: medium
    title: "Lost and found"
    skill: "Decoding Base64"
    start: { text: "A page that doesn't exist" }
    hints:
      - "Open an address on this site that doesn't exist and read the page closely."
      - "Letters and numbers, sometimes with `=` at the end: that's Base64. It's an encoding, not encryption."
    walk:
      - "Open a missing page, for example `lvlulcuma.com/nothing-here`."
      - "Copy the text after `trace:` and decode it: `echo 'the text' | base64 --decode` in a terminal, or the From Base64 recipe in CyberChef."
    why: "Base64 turns any data into plain letters so it can travel as text, and anyone can turn it back. Tokens, cookies and \"hidden\" values in apps are often just Base64, so decoding them is one of the first things testers try."
---
