// Gives the home page's terminal the whole site, so `cd news/2026-w50`, `ls guides` and Tab can reach every page, not
// only the sections. Runs after `astro build` (part of `npm run build`): for each built language, it lists every page
// under dist/<lang>/ with its title and writes them into the home page's empty <template class="term-tree">, one
// <p data-p="news/2026-w50">Title</p> per page. The terminal's script reads them from there (scripts never fetch).
// Left out: the home page itself, pages marked noindex (made-up examples, other views of a page) and the CTF hunt,
// which `ls -a` reveals on purpose.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const SLOT = '<template class="term-tree"></template>';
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

let total = 0;
const langs = readdirSync(root).filter((l) => /^[a-z]{2}$/.test(l) && existsSync(join(root, l, "index.html")));
for (const lang of langs) {
  const home = join(root, lang, "index.html");
  const html = readFileSync(home, "utf8");
  if (!html.includes(SLOT)) {
    console.error(`Terminal tree: ${home} has no ${SLOT} to fill.`);
    process.exit(1);
  }
  const rows = [];
  for (const { path, file } of pages(join(root, lang))) {
    const page = readFileSync(file, "utf8");
    if (/<meta name="robots" content="noindex"/.test(page)) continue;
    if (!/^[\w./-]+$/.test(path)) {
      console.error(`Terminal tree: ${file}: an address with characters the tree can't hold (${path}).`);
      process.exit(1);
    }
    // The title as the page shows it in the tab, without the site's name ("Title · lvlulcuma"). It's already
    // HTML-escaped in <title>, so it goes into the <p> as it is.
    const title = (page.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").replace(/\s*·\s*lvlulcuma$/, "").trim();
    rows.push(`<p data-p="${path}">${title}</p>`);
  }
  writeFileSync(home, html.replace(SLOT, `<template class="term-tree">${rows.join("")}</template>`));
  total += rows.length;
  console.log(`Terminal tree: ${rows.length} pages in the ${lang} home page's terminal.`);
}
if (!langs.length) {
  console.error("Terminal tree: no home page was built.");
  process.exit(1);
}
