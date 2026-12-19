// Fails the build if any page contains something the Content Security Policy would block (the rule in
// public/_headers that lets browsers load only this site's own files), or if a script breaks the site's
// script rules (CLAUDE.md → "Scripts", docs/claude/interactive.md):
// - in pages: inline <style> blocks, style="" attributes, inline event handlers, javascript: URLs, third-party
//   files, and any <script> that isn't one of the site's own bundled files (<script type="module"
//   src="/_astro/….js"></script>, which is what Astro makes from a <script> in a component);
// - in the site's script files: anything that writes HTML or runs text as code (blocked by Trusted Types too),
//   anything that talks to the network, cookies, and inline styles set from a script.
// Run automatically by `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const pageRules = [
  [/<style\b/i, "inline <style> block"],
  [/\sstyle\s*=\s*["']/i, "style=\"\" attribute"],
  [/\son[a-z]+\s*=\s*["']/i, "inline event handler (onclick etc.)"],
  [/href\s*=\s*["']\s*javascript:/i, "javascript: URL"],
  [/(src|href)\s*=\s*["']https?:\/\/(?!lvlulcuma\.com)[^"']+\.(css|js|woff2?)["']/i, "third-party asset"],
];
// The only kind of <script> a page may contain: one of the site's own files, loaded as a module, nothing inside.
const OWN_SCRIPT = /^<script type="module" src="(\/_astro\/[\w.-]+\.js)"><\/script>$/;
// What a script file must never do. The site's scripts only add to a page that already works without them.
const scriptRules = [
  [/\binnerHTML\b|\bouterHTML\b|\binsertAdjacentHTML\b|\bcreateContextualFragment\b|\bsetHTMLUnsafe\b/, "writes HTML from text (use textContent and createElement)"],
  [/\bdocument\.write(ln)?\b/, "uses document.write"],
  [/\beval\s*\(|\bnew\s+Function\b|\bFunction\s*\(\s*[`"']/, "runs text as code (eval or new Function)"],
  [/\bset(Timeout|Interval)\s*\(\s*[`"']/, "runs text as code (setTimeout or setInterval with a string)"],
  [/\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|\bsendBeacon\b|\bimportScripts\b|\bimport\s*\(/, "talks to the network or loads more code"],
  [/\bdocument\.cookie\b|\bcookieStore\b/, "reads or sets cookies"],
  [/createElement\s*\(\s*[`"'](script|iframe|object|embed|style|link)[`"']/i, "creates a script, frame, style or link element"],
  [/\.style\s*[.=[]|\bcssText\b|setAttribute\s*\(\s*[`"']style[`"']/, "sets inline styles (toggle a class instead)"],
];

function* walk(dir, ext) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p, ext);
    else if (p.endsWith(ext)) yield p;
  }
}

let problems = 0;
let files = 0;
const used = new Set();
for (const file of walk(root, ".html")) {
  files++;
  const html = readFileSync(file, "utf8");
  for (const [re, what] of pageRules) {
    if (re.test(html)) {
      console.error(`CSP check: ${file} contains a ${what}`);
      problems++;
    }
  }
  // Every <script …> opening tag, with its contents and closing tag when there is one.
  for (const m of html.matchAll(/<script\b[^>]*>(?:[\s\S]*?<\/script>)?/gi)) {
    const own = m[0].match(OWN_SCRIPT);
    if (!own) {
      console.error(`CSP check: ${file} contains a <script> that isn't one of the site's own files: ${m[0].slice(0, 120)}`);
      problems++;
    } else if (!existsSync(join(root, own[1]))) {
      console.error(`CSP check: ${file} loads ${own[1]}, which isn't in the build`);
      problems++;
    } else used.add(own[1]);
  }
}

// Astro puts every script a page loads in dist/_astro/ (the only place OWN_SCRIPT allows). Downloads in public/,
// such as a lab's files, aren't run by the site, so they aren't checked here.
let scripts = 0;
const bundles = join(root, "_astro");
// The terminals' list of pages (scripts/term-tree.mjs) is data, not code: it must be exactly one assignment of a JSON
// list of [path, title, summary, [[id, heading], …]], and then its text (page titles, headings) isn't searched for
// the patterns below.
const TREE = /^term-tree-[a-z]{2}\.[0-9a-f]{10}\.js$/;
for (const file of existsSync(bundles) ? walk(bundles, ".js") : []) {
  scripts++;
  const js = readFileSync(file, "utf8");
  if (TREE.test(file.split(/[\\/]/).pop())) {
    const m = js.match(/^window\.lvlTree=(\[[\s\S]*\]);\n$/);
    let ok = false;
    const str = (x) => typeof x === "string";
    const pair = (h) => Array.isArray(h) && h.length === 2 && h.every(str);
    try { const rows = m && JSON.parse(m[1]); ok = Array.isArray(rows) && rows.every((r) => Array.isArray(r) && r.length === 4 && str(r[0]) && str(r[1]) && str(r[2]) && Array.isArray(r[3]) && r[3].every(pair)); } catch {}
    if (!ok) { console.error(`Script check: ${file} isn't only the terminal's list of pages`); problems++; }
    continue;
  }
  for (const [re, what] of scriptRules) {
    if (re.test(js)) {
      console.error(`Script check: ${file} ${what}`);
      problems++;
    }
  }
}

if (problems) {
  console.error(`\nCSP check failed: ${problems} problem(s). The live site would break under its Content-Security-Policy, or a script breaks the site's script rules.`);
  process.exit(1);
}
console.log(`CSP check passed: ${files} pages, no inline scripts or styles; ${scripts} script file(s), ${used.size} in use, all within the script rules.`);
