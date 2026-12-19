// Fails the build if the CTF hunt (/<lang>/ctf/) is broken: a flag missing from where src/lib/ctf-flags.json says it
// hides, a flag showing in the open on the CTF page itself (it may only carry their SHA-256 hashes), or a flag with no
// place in save codes (src/lib/save-ids.json).
// Run automatically by `npm run build`, after the CSP check.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const root = "dist";
const { flags } = JSON.parse(readFileSync("src/lib/ctf-flags.json", "utf8"));
const flag = (id) => flags.find((f) => f.id === id).flag;
const b64 = (s) => Buffer.from(s, "utf8").toString("base64");
const sha = (s) => createHash("sha256").update(s, "utf8").digest("hex");
const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);
// Only the languages this build publishes (switched-off ones redirect, so they have no page).
const langs = ["en", "ua", "pl"].filter((l) => existsSync(join(root, l, "ctf", "index.html")));

const problems = [];
const expect = (ok, what) => { if (!ok) problems.push(what); };

expect(langs.length > 0, "no CTF page was built (dist/<lang>/ctf/index.html)");
for (const l of langs) {
  const home = read(`${l}/index.html`) ?? "";
  expect(home.includes(`<!-- ${flag("source")}`), `${l} home page: the "source" flag isn't in an HTML comment`);
  expect(home.includes(b64(flag("console"))), `${l} home page: the "console" flag (Base64) is missing`);
  expect(home.includes(b64(flag("dotfile"))), `${l} home page: the "dotfile" flag (Base64) is missing`);
  const page = read(`${l}/ctf/index.html`) ?? "";
  for (const f of flags) {
    expect(page.includes(sha(f.flag)), `${l} CTF page: no hash for the "${f.id}" flag`);
    expect(!page.includes(f.flag) && !page.includes(b64(f.flag)), `${l} CTF page: the "${f.id}" flag shows in the open`);
  }
}
const robots = read("robots.txt") ?? "";
expect(/^Disallow: \/backstage\.txt$/m.test(robots), "robots.txt: no Disallow line for /backstage.txt");
expect((read("backstage.txt") ?? "").includes(flag("robots")), "backstage.txt: the \"robots\" flag is missing");
const css = existsSync(join(root, "_astro")) ? readdirSync(join(root, "_astro")).filter((f) => f.endsWith(".css")).map((f) => read(`_astro/${f}`)).join("") : "";
expect(css.includes(flag("css")), "the site's CSS: the \"css\" flag (--ctf-flag) is missing");
const headers = read("_headers") ?? "";
expect(new RegExp(`^/:lang/colophon/\\n  X-CTF-Flag: ${flag("header").replace(/[{}]/g, "\\$&")}$`, "m").test(headers), "_headers: the \"header\" flag on /:lang/colophon/ is missing");
const png = existsSync(join(root, "ctf", "flag.png")) ? readFileSync(join(root, "ctf", "flag.png")) : Buffer.alloc(0);
expect(png.includes(Buffer.from(`Comment\0${flag("image")}`)), "ctf/flag.png: the \"image\" flag isn't in its Comment text chunk");
expect((read("404.html") ?? "").includes(`trace: ${b64(flag("base64"))}`), "404 page: the \"base64\" flag (trace:) is missing");
// Save codes (src/scripts/saves.ts) keep one bit per flag, in the order of the "ctf" list in src/lib/save-ids.json.
const saveIds = JSON.parse(readFileSync("src/lib/save-ids.json", "utf8")).ctf ?? [];
const noPlace = flags.filter((f) => !saveIds.includes(f.id)).map((f) => f.id);
expect(!noPlace.length, `src/lib/save-ids.json: no place in "ctf" for ${noPlace.join(", ")} (add new ids at the end of the list, never in between)`);
expect(new Set(saveIds).size === saveIds.length, "src/lib/save-ids.json: an id appears twice in \"ctf\"");

if (problems.length) {
  console.error(problems.map((p) => `CTF check: ${p}`).join("\n"));
  console.error(`\nCTF check failed: ${problems.length} problem(s). See src/lib/ctf-flags.json for where each flag belongs.`);
  process.exit(1);
}
console.log(`CTF check passed: ${flags.length} flags in place, none shown on the CTF page (${langs.join(", ")}).`);
