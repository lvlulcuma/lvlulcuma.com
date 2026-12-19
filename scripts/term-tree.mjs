// Gives the site's terminals (the home page's and the drop-down one on every other page) the whole site, so
// `cd news/2026-w50`, `ls guides`, `search` and Tab reach every page. Runs after `astro build` (part of
// `npm run build`), because it needs the finished pages. For each built language it:
//   1. lists every page under dist/<lang>/ as [path, title, summary, headings]: the summary is the page's
//      description (its <meta name="description">), the headings its h2 and h3 with an id, as [id, text] pairs, so
//      `search` finds pages by what they're about and can point to the right section;
//   2. writes them to dist/_astro/term-tree-<lang>.<hash>.js as `window.lvlTree=[…];` (the hash in the name lets
//      browsers keep it for a year, like Astro's own files: /_astro/* is cached as immutable in public/_headers);
//   3. adds <script type="module" src="/_astro/term-tree-<lang>.<hash>.js"></script> to every page of that language.
// Scripts never fetch anything (CLAUDE.md → "Scripts"), so the list arrives as a script file the page loads.
// scripts/check-csp.mjs checks the file is nothing but that one assignment of plain data.
// Left out: pages marked noindex (made-up examples, other views of a page) and the CTF hunt, which `ls -a` on the
// home page reveals on purpose.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const SKIP = ["ctf"];

function* pages(dir, rel = "") {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    const path = rel ? `${rel}/${name}` : name;
    if (!rel && SKIP.includes(name)) continue;
    if (existsSync(join(p, "index.html"))) yield { path, file: join(p, "index.html") };
    yield* pages(p, path);
  }
}
function* html(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* html(p);
    else if (name.endsWith(".html")) yield p;
  }
}
const unescape = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, e) => {
  if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }[e.toLowerCase()];
});

const langs = readdirSync(root).filter((l) => /^[a-z]{2}$/.test(l) && existsSync(join(root, l, "index.html")));
if (!langs.length) {
  console.error("Terminal tree: no home page was built.");
  process.exit(1);
}
for (const lang of langs) {
  const rows = [];
  for (const { path, file } of pages(join(root, lang))) {
    const page = readFileSync(file, "utf8");
    if (/<meta name="robots" content="noindex"/.test(page)) continue;
    if (!/^[\w./-]+$/.test(path)) {
      console.error(`Terminal tree: ${file}: an address with characters the tree can't hold (${path}).`);
      process.exit(1);
    }
    // The title as the page shows it in the tab, without the site's name ("Title · lvlulcuma").
    const title = unescape((page.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").replace(/\s*·\s*lvlulcuma$/, "").trim());
    const summary = unescape(page.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "").trim();
    // The headings of the page's own text (not the box beside it): those with an id, so a result can link to them.
    const body = page.match(/<article class="content">([\s\S]*?)<\/article>/)?.[1] ?? "";
    const heads = [...body.matchAll(/<h[23] id="([^"]+)"[^>]*>([\s\S]*?)<\/h[23]>/g)]
      .map(([, id, inner]) => [id, unescape(inner.replace(/<[^>]+>/g, "").replace(/\s+/g, " ")).trim()])
      .filter(([, text]) => text);
    rows.push([path, title, summary === title ? "" : summary, heads]);
  }
  const js = `window.lvlTree=${JSON.stringify(rows)};\n`;
  const name = `term-tree-${lang}.${createHash("sha256").update(js).digest("hex").slice(0, 10)}.js`;
  writeFileSync(join(root, "_astro", name), js);
  const tag = `<script type="module" src="/_astro/${name}"></script>`;
  let n = 0;
  for (const file of html(join(root, lang))) {
    const page = readFileSync(file, "utf8");
    if (!page.includes("</head>") || page.includes("/_astro/term-tree-")) continue;
    writeFileSync(file, page.replace("</head>", `${tag}</head>`));
    n++;
  }
  console.log(`Terminal tree: ${rows.length} pages listed for ${lang} (${(js.length / 1024).toFixed(0)} KB), loaded by ${n} pages.`);
}
