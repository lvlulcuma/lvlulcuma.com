// The terminal behind the home page's `ls` menu (src/pages/[lang]/index.astro) and the drop-down one on every other
// page (src/components/QuickTerminal.astro, opened with the ` key). Both run these same commands, so they never drift.
// Rules (checked by the build): no HTML from text (createElement and textContent only), no network, no cookies, no
// inline styles. Every word comes from the page (a <template> of words, from `terminal:` in the home text); the list
// of pages comes from /_astro/term-tree-<lang>.<hash>.js, which scripts/term-tree.mjs writes after the build and
// every page loads (it sets window.lvlTree). `save` and `load` use the save codes in src/scripts/saves.ts.
import { loadCode, makeCode, markSaved, tally, type Tally } from "./saves";

/** A menu entry: a section (news/, about.md) or a hidden one (.ctf/, .flag on the home page). */
export type Entry = { key: string; name: string; dir: boolean; href: string; desc: string };
type Node = { path: string; name: string; title: string; desc: string; heads: [string, string][]; page: boolean; kids: Node[] };
type Page = { name: string; href: string };

export interface Options {
  out: HTMLElement;
  input: HTMLInputElement;
  words: Map<string, string[]>;
  /** The menu, in the header's order. */
  sections: Entry[];
  /** Shown only by `ls -a` (the home page's CTF entries). */
  hidden?: Entry[];
  /** The page this terminal is on, as a path under /<lang>/ ("" on the home page): pwd, `cd ..`, relative names. */
  here: string;
  /** What `cat` prints for a hidden file (the CTF's .flag), if anything. */
  reveal?: (e: Entry) => string | undefined;
  /** Before jumping somewhere on this same page (goto, top): the drop-down closes itself. */
  leave?: () => void;
  /** After every command or Tab list: `cleared` is true after clear / Ctrl+L. */
  after?: (cleared: boolean) => void;
}

/** Words from a <template class="…-words">: key → lines (a key can repeat, one line each). */
export function readWords(tpl: HTMLTemplateElement | null) {
  const words = new Map<string, string[]>();
  for (const el of tpl?.content.querySelectorAll<HTMLElement>("[data-k]") ?? []) {
    const k = el.dataset.k ?? "";
    words.set(k, [...(words.get(k) ?? []), el.textContent ?? ""]);
  }
  return words;
}

export const COMMANDS = ["help", "ls", "cd", "cat", "search", "toc", "goto", "top", "lang", "save", "load", "whoami", "pwd", "date", "echo", "history", "clear"];

export function createTerminal(o: Options) {
  const { out, input, words, sections } = o;
  const hidden = o.hidden ?? [];
  const say = (k: string, v: Record<string, string> = {}) =>
    (words.get(k) ?? []).map((l) => l.replace(/\{(\w+)\}/g, (m: string, n: string) => (n in v ? v[n] : m)));
  const base = sections[0]?.href.match(/^\/[a-z]{2}\//)?.[0] ?? "/";
  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Names and paths
  const norm = (s: string) =>
    s.trim().toLowerCase().replace(/^["']+|["']+$/g, "").replace(/[\u2019\u02bc`]/g, "'").replace(/\s+/g, " ")
      .replace(/^~\/lvlulcuma\/?/, "").replace(/^\.\//, "").replace(/\/+$/, "").replace(/\.md$/, "");
  const find = (arg: string) => {
    const n = norm(arg);
    return n ? [...sections, ...hidden].find((s) => norm(s.name) === n || s.key === n) : undefined;
  };
  // Every page of the site, from window.lvlTree ([path, title, summary, [[id, heading], …]]), read the first time
  // it's needed: the file may load after this script. Folders come from the paths, so `ls guides` and `cd news/2026-w50` reach any page.
  let nodes: Map<string, Node> | null = null;
  function tree() {
    if (nodes) return nodes;
    const map = new Map<string, Node>();
    const node = (path: string): Node => {
      let n = map.get(path);
      if (!n) {
        n = { path, name: path.slice(path.lastIndexOf("/") + 1), title: "", desc: "", heads: [], page: false, kids: [] };
        map.set(path, n);
        if (path.includes("/")) node(path.slice(0, path.lastIndexOf("/"))).kids.push(n);
      }
      return n;
    };
    const data: unknown = (window as unknown as { lvlTree?: unknown }).lvlTree;
    if (Array.isArray(data)) for (const row of data) {
      if (!Array.isArray(row) || typeof row[0] !== "string" || typeof row[1] !== "string") continue;
      const n = node(row[0]);
      n.page = true;
      n.title = row[1];
      n.desc = typeof row[2] === "string" ? row[2] : "";
      n.heads = Array.isArray(row[3]) ? row[3].filter((h: unknown): h is [string, string] => Array.isArray(h) && typeof h[0] === "string" && typeof h[1] === "string") : [];
    }
    if (Array.isArray(data)) nodes = map; // try again next time if the file hasn't arrived yet
    return map;
  }
  // The folder you're "in": the page itself if it has pages under it, else the folder it sits in.
  const folder = () => {
    const n = o.here ? tree().get(o.here) : undefined;
    return n?.kids.length ? o.here : o.here.slice(0, Math.max(0, o.here.lastIndexOf("/")));
  };
  /** A path as the section's key plus the page's address, or null when `..` climbs above the top. */
  function join(start: string, rel: string) {
    const parts = start ? start.split("/") : [];
    for (const seg of rel.split("/")) {
      if (!seg || seg === ".") continue;
      if (seg === "..") { if (!parts.length) return null; parts.pop(); } else parts.push(seg.toLowerCase());
    }
    return parts.join("/");
  }
  // A typed path → its page. From the top: the first part is a section as the menu names it, or its English key
  // ("Новини/2026-w50" = "news/2026-w50"). Relative: a name in the current folder, or `..` from this page.
  function locate(arg: string): Node | undefined {
    const raw = arg.trim().replace(/^["']+|["']+$/g, "").replace(/\/+$/, "");
    const map = tree();
    if (raw.startsWith("..") || raw === ".") {
      const p = join(o.here, raw);
      return p === null || p === "" ? undefined : map.get(p);
    }
    const s = raw.replace(/^~\/lvlulcuma\/?/, "").replace(/^\.?\/+/, "").replace(/^(en|ua|pl)\//, "");
    if (!s) return undefined;
    const [first, ...rest] = s.split("/");
    const sec = find(first);
    const top = map.get([sec ? sec.key : norm(first), ...rest.map((r) => r.toLowerCase())].join("/"));
    if (top || /^[~/]/.test(raw)) return top;
    const p = join(folder(), s);
    return p ? map.get(p) : undefined;
  }
  // A page's path written back: the section as the menu names it, then the rest of the address.
  function label(n: Node) {
    const [first, ...rest] = n.path.split("/");
    const sec = sections.find((s) => s.key === first);
    return [sec ? sec.name.replace(/\/$|\.md$/, "") : first, ...rest].join("/") + (n.kids.length ? "/" : "");
  }
  // What's inside a folder: dated entries newest first (weeks, articles), numbers in order (CWE), the rest A to Z.
  function kidsOf(n: Node) {
    const rank = (k: Node) => (/^\d{4}-/.test(k.name) ? 0 : /^\d+$/.test(k.name) ? 1 : 2);
    return [...n.kids].sort((a, b) => rank(a) - rank(b) || (rank(a) === 0 ? b.name.localeCompare(a.name)
      : rank(a) === 1 ? Number(a.name) - Number(b.name) : a.name.localeCompare(b.name)));
  }
  const pageOf = (n: Node): Page => ({ name: label(n), href: `${base}${n.path}/` });
  const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  // `search`: pages whose title, summary, section headings or path hold every word typed, at the start of one of their
  // words ("ransom" finds "ransomware", "dns" doesn't find "CDNs"). Best first: words in the title count most, then in
  // a heading, then in the summary; shorter paths win ties. When the words all sit in one heading and not all in the
  // title, the result points to that section ("Linux basics › Permissions"). Case and accents don't matter (ą = a).
  type Hit = { n: Node; head?: [string, string]; score: number };
  const wordsOf = (s: string) => fold(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  function search(q: string): Hit[] {
    const ws = wordsOf(q);
    if (!ws.length) return [];
    const found: Hit[] = [];
    for (const n of tree().values()) {
      if (!n.page) continue;
      const title = wordsOf(n.title), desc = wordsOf(n.desc), path = wordsOf(label(n));
      const heads = n.heads.map((h) => wordsOf(h[1]));
      const has = (field: string[], w: string) => field.some((t) => t.startsWith(w));
      if (!ws.every((w) => has(title, w) || has(desc, w) || has(path, w) || heads.some((h) => has(h, w)))) continue;
      const inTitle = ws.filter((w) => has(title, w)).length;
      const best = heads.map((h, i) => ({ i, k: ws.filter((w) => has(h, w)).length })).sort((x, y) => y.k - x.k)[0];
      const score = inTitle * 3 + (best?.k ?? 0) * 2 + ws.filter((w) => has(desc, w)).length - n.path.split("/").length / 10;
      const head = best && best.k === ws.length && inTitle < ws.length ? n.heads[best.i] : undefined;
      found.push({ n, head, score });
    }
    return found.sort((x, y) => y.score - x.score || x.n.path.localeCompare(y.n.path));
  }
  // This page's sections, for toc and goto: its h2 headings.
  const headings = () => [...document.querySelectorAll<HTMLElement>("main h2")].filter((h) => h.offsetParent !== null || h.getClientRects().length);

  // ---- Printing (DOM nodes only)
  // Each command and what it printed form one block (.term-block), so a run of commands reads as separate answers.
  // A new command fades the older blocks (CSS .is-old) and takes their links out of the Tab order: Tab moves only
  // through the newest results (they stay clickable). The last 40 blocks are kept.
  let block: HTMLElement | null = null;
  // Pointing at an older answer brings it back to full colour, but only once the mouse really moves over the output
  // (.is-pointing). A long answer, like help's, that grows or scrolls under a still pointer stays faded; the browser's
  // own hover would light it up. The next command ends it.
  let at = "";
  window.addEventListener("pointermove", (e) => {
    const now = `${e.screenX},${e.screenY}`;
    if (now === at) return; // the page moved under a still pointer
    at = now;
    if (e.pointerType === "mouse" && out.contains(e.target as Node)) out.classList.add("is-pointing");
  }, { passive: true });
  function begin() {
    out.classList.remove("is-pointing");
    for (const old of out.querySelectorAll(".term-block:not(.is-old)")) old.classList.add("is-old");
    for (const a of out.querySelectorAll("a")) a.setAttribute("tabindex", "-1");
    block = document.createElement("div");
    block.className = "term-block";
    out.append(block);
    while (out.childElementCount > 40) out.firstElementChild?.remove();
  }
  function add(el: HTMLElement) {
    if (!block || !block.isConnected) begin();
    block!.append(el);
  }
  /** The newest block and its links, for a terminal that moves Tab through them (the drop-down one). */
  const latest = () => (block?.isConnected ? block : null);
  const links = () => [...(latest()?.querySelectorAll<HTMLAnchorElement>("a") ?? [])];
  type Part = string | [string, string];
  function print(parts: Part[], cls = "") {
    const p = document.createElement("p");
    p.className = cls ? `term-o ${cls}` : "term-o";
    for (const part of parts) {
      if (typeof part === "string") p.append(part);
      else {
        const span = document.createElement("span");
        span.className = part[0];
        span.textContent = part[1];
        p.append(span);
      }
    }
    add(p);
  }
  const lines = (k: string, v: Record<string, string> = {}, cls = "") => say(k, v).forEach((l) => print([l], cls));
  // Two columns, like the menu: a name (a link for a page) and its line, which wraps under itself on phones.
  function table(rows: [HTMLElement, string][], cls = "") {
    const box = document.createElement("div");
    box.className = cls ? `term-o term-rows ${cls}` : "term-o term-rows";
    for (const [first, text] of rows) {
      const p = document.createElement("p");
      const d = document.createElement("span");
      d.className = "d";
      d.textContent = text;
      p.append(first, d);
      box.append(p);
    }
    add(box);
  }
  function cell(text: string, cls: string, href?: string) {
    const el = document.createElement(href ? "a" : "span");
    el.className = cls;
    if (el instanceof HTMLAnchorElement && href) el.href = href;
    el.textContent = text;
    return el;
  }
  const entryRow = (s: Entry): [HTMLElement, string] => [cell(s.name, s.dir ? "dir" : "file", s.href || undefined), s.desc];
  const nodeRow = (n: Node): [HTMLElement, string] =>
    [cell(n.name + (n.kids.length ? "/" : ""), n.kids.length ? "dir" : "file", n.page ? pageOf(n).href : undefined), n.title];
  function echo(text: string) {
    begin();
    const p = document.createElement("p");
    p.className = "ln term-cmd";
    p.setAttribute("aria-hidden", "true");
    p.textContent = text;
    add(p);
  }
  function go(s: Page) {
    lines("opening", { name: s.name }, "muted");
    window.setTimeout(() => window.location.assign(s.href), 250);
  }
  // save and load: what a code holds, in words ("CTF hunt, 3 of 8 flags"), and copying it where the browser allows.
  const holds = (ts: Tally[]) =>
    ts.map((t) => say(`save_${t.name}`, { n: String(t.n), total: String(t.total) })[0] ?? "").filter(Boolean).join("; ");
  function copy(code: string) {
    const then = (ok: boolean) => { lines(ok ? "save_copied" : "save_how", {}, "muted"); o.after?.(false); };
    if (!navigator.clipboard?.writeText) return then(false);
    navigator.clipboard.writeText(code).then(() => then(true), () => then(false));
  }
  // Ways to say "the top": `cd` alone, ~, /, and `..` that climbs all the way up.
  const HOME = ["~", "/", "~/", "~/lvlulcuma", "/home/guest/lvlulcuma", "-"];
  const toTop = (t: string) => !t || HOME.includes(t) || (/^\.\.(\/|$)/.test(t) && join(o.here, t) === "");
  const homePage: Page = { name: "~/lvlulcuma", href: base };

  // ---- Commands
  // What was typed, kept in this browser (localStorage, lvl:history) so ↑/↓ and `history` carry on from page to page and
  // between the home terminal and the drop-down one: the last 100 commands; `history -c` empties it. Read again before
  // each new line, so two open tabs don't overwrite each other. Without storage it simply lasts for the page.
  const HIST = "lvl:history", KEEP = 100;
  function stored(): string[] {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(HIST) ?? "[]");
      return Array.isArray(saved) ? saved.filter((h): h is string => typeof h === "string").slice(-KEEP) : [];
    } catch {
      return [];
    }
  }
  function keep() {
    try {
      if (history.length) localStorage.setItem(HIST, JSON.stringify(history));
      else localStorage.removeItem(HIST);
    } catch {}
  }
  const history: string[] = stored();
  let pos = history.length;
  // cd and open: a section, any page by its path (absolute, relative, `..`), a section of a page (#…), or the top.
  function cd(cmd: string, target: string) {
    // A section of a page: cd guides/check-hash#…, or #… alone for one on this page (search shows these).
    const at = target.indexOf("#");
    if (at >= 0) {
      const id = target.slice(at + 1);
      const n = at ? locate(target.slice(0, at)) : undefined;
      if (!at || (n && n.path === o.here)) { // a section of this page: jump there
        const h = id ? document.getElementById(id) : null;
        if (!h) return lines("goto_none", { arg: target });
        o.leave?.();
        h.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
        return;
      }
      if (n?.page) return go({ name: label(n).replace(/\/$/, "") + `#${id}`, href: `${pageOf(n).href}#${id}` });
      return lines("no_such", { cmd, arg: target });
    }
    if (toTop(target) || (target === "." && !o.here)) return o.here ? go(homePage) : lines("home");
    if (target === ".") return;
    if (/^\.\.(\/|$)/.test(target) && join(o.here, target) === null) return lines("home"); // above the top
    const s = find(target);
    if (s && !s.href) return lines("not_dir", { cmd, name: s.name });
    if (s && !target.includes("/")) return go(s);
    const n = locate(target); // any page: cd news/2026-w50, cd .., a name in this folder
    if (n?.page) return go(pageOf(n));
    return n ? lines("no_page", { cmd, name: label(n) }) : lines("no_such", { cmd, arg: target });
  }

  function run(raw: string) {
    echo(raw);
    const text = raw.trim();
    if (!text) return;
    if (text.length <= 500) { // a pasted page of text isn't worth keeping
      const now = stored();
      if (now.length) history.splice(0, history.length, ...now);
      if (history[history.length - 1] !== text) history.push(text);
      history.splice(0, Math.max(0, history.length - KEEP));
      keep();
    }
    pos = history.length;
    const first = text.split(/\s+/)[0];
    const cmd = first.toLowerCase();
    const arg = text.slice(first.length).trim();
    const target = arg.replace(/^(-\w+\s*)+/, "");
    switch (cmd) {
      case "help":
        lines("intro", {}, "muted");
        return table(COMMANDS.map((c) => [cell(c, "cmd"), say(`cmd:${c}`)[0] ?? ""]));
      case "ls": {
        const all = /(^|\s)-\w*a/.test(arg); // ls -a, -la, -al: hidden names too
        if (target && toTop(target)) return table(sections.map(entryRow));
        if (!target) {
          const here = folder() ? tree().get(folder()) : undefined;
          if (here?.kids.length) return table(kidsOf(here).map(nodeRow)); // on a page with pages under it: those
          return table((all ? [...hidden, ...sections] : sections).map(entryRow));
        }
        const s = find(target);
        const n = s?.key.startsWith(".") ? undefined : locate(target);
        if (n?.kids.length) return table(kidsOf(n).map(nodeRow)); // ls news: the pages inside
        if (s) return table([entryRow(s)]);
        return n ? table([nodeRow(n)]) : lines("no_such", { cmd: "ls", arg: target });
      }
      case "cd":
      case "open": return cd(cmd, target);
      case "cat":
      case "less":
      case "more": {
        if (!target) return lines("cat_what");
        const s = find(target);
        if (s) {
          if (s.dir) return lines("is_dir", { name: s.name });
          const secret = o.reveal?.(s);
          if (secret !== undefined) return print([secret]);
          print([s.desc]);
          return lines("cat_open", { name: s.name }, "muted");
        }
        const n = locate(target); // any page: its title
        if (!n) return lines("no_such", { cmd, arg: target });
        if (n.kids.length) return lines("is_dir", { name: label(n) });
        print([n.title]);
        return lines("cat_open", { name: label(n) }, "muted");
      }
      case "search": {
        if (!arg) return lines("search_what");
        const hits = search(arg);
        if (!hits.length) return lines("search_none", { q: arg });
        // One result per line pair, like a search engine: the title (a link), its path under it.
        const SHOW = 12;
        const box = document.createElement("div");
        box.className = "term-o term-hits";
        for (const { n, head } of hits.slice(0, SHOW)) {
          const p = document.createElement("p");
          const hash = head ? `#${head[0]}` : "";
          p.append(cell(head ? `${n.title} › ${head[1]}` : n.title, "", pageOf(n).href + hash), cell(label(n).replace(/\/$/, "") + hash, "d"));
          box.append(p);
        }
        add(box);
        if (hits.length > SHOW) lines("search_more", { n: String(hits.length - SHOW) }, "muted");
        return;
      }
      case "toc": {
        const hs = headings();
        if (!hs.length) return lines("toc_none");
        return table(hs.map((h, i) => [cell(String(i + 1), "cmd"), h.textContent?.replace(/\s+/g, " ").trim() ?? ""]), "tight");
      }
      case "goto": {
        if (!target) return lines("goto_what");
        const hs = headings();
        const t = fold(target);
        const h = /^\d+$/.test(target) ? hs[Number(target) - 1] : hs.find((x) => fold(x.textContent ?? "").includes(t));
        if (!h) return lines("goto_none", { arg: target });
        o.leave?.();
        h.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "start" });
        if (h.id) window.history.replaceState(null, "", `#${h.id}`);
        if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
        return;
      }
      case "top": {
        o.leave?.();
        window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
        return;
      }
      case "lang": {
        // The header's language switch: the same page in another language.
        const links = [...document.querySelectorAll<HTMLAnchorElement>("header nav.lang a")];
        const names = links.map((a) => (a.getAttribute("aria-current") ? `[${a.textContent}]` : a.textContent ?? "")).join(" ");
        if (!target) return lines("lang_list", { langs: names });
        const a = links.find((l) => (l.textContent ?? "").toLowerCase() === target.toLowerCase());
        if (!a) return lines("lang_none", { arg: target, langs: names });
        return go({ name: a.textContent ?? "", href: a.getAttribute("href") ?? base });
      }
      case "save": {
        // The code shows in full on its own line (CSS lets one click select all of it) and goes to the clipboard.
        const code = makeCode();
        if (!code) return lines("save_none");
        lines("save_code", {}, "muted");
        print([["save-code", code]]);
        markSaved(code);
        lines("save_holds", { what: holds(tally()) });
        return copy(code);
      }
      case "load": {
        if (!arg) return lines("load_what");
        const got = loadCode(arg);
        if (got === "bad") return lines("load_bad", { arg });
        if (got === "newer" || got === "blocked") return lines(`load_${got}`);
        return lines("load_ok", { what: holds(got) });
      }
      case "whoami": return lines("whoami");
      case "pwd": {
        const n = o.here ? tree().get(o.here) : undefined;
        return print([(say("pwd")[0] ?? "") + (o.here ? `/${(n ? label(n) : o.here).replace(/\/$/, "")}` : "")]);
      }
      case "date": {
        const when = new Date().toLocaleString(document.documentElement.lang || undefined, { dateStyle: "full", timeStyle: "short" });
        return print([when]);
      }
      case "echo": return print([arg]);
      case "history": {
        if (/^-\w*c/.test(arg)) { // history -c, like bash: forget everything typed
          history.length = 0;
          pos = 0;
          keep();
          return lines("history_cleared", {}, "muted");
        }
        return history.forEach((h, n) => print([["d", String(n + 1).padStart(4) + "  "], h]));
      }
      case "clear": return out.replaceChildren();
      case "sudo": return lines("sudo");
      case "rm": {
        if (/^-\w*r\w*\s+\/(\s|$)/.test(arg) && !/--no-preserve-root/.test(arg)) return lines("rm_root");
        return lines("rm", { arg: target.replace(/\s*--no-preserve-root/, "") || "*" });
      }
      case "exit":
      case "logout": return lines("exit");
    }
    const s = find(text); // a section's name, or any page's path, on its own opens it
    if (s?.href) return go(s);
    if (/^[^\s#]+#\S+$/.test(text)) return cd("cd", text); // a path with a section on its own: open it
    const n = text.includes("/") ? locate(text) : undefined;
    if (n?.page) return go(pageOf(n));
    lines("not_found", { cmd: first });
  }

  // ---- Tab: commands, sections, and the names inside a path ("news/20", "Новини/") or this folder.
  function complete() {
    const value = input.value;
    const space = value.search(/\s/);
    const head = space < 0 ? "" : value.slice(0, space + 1).replace(/\s+$/, " ");
    const part = space < 0 ? value : value.slice(space + 1).trimStart();
    const cut = part.lastIndexOf("/");
    let lead = head, word = part, pool: string[];
    if (cut >= 0) {
      const dir = locate(part.slice(0, cut) || "/");
      if (!dir?.kids.length) return;
      lead = head + part.slice(0, cut + 1);
      word = part.slice(cut + 1);
      pool = kidsOf(dir).map((k) => k.name + (k.kids.length ? "/" : ""));
    } else {
      const keys = new Set(sections.map((s) => s.key));
      const map = tree();
      const extra = [...map.values()].filter((n) => !n.path.includes("/") && n.page && !keys.has(n.path)).map(label);
      const here = folder() ? map.get(folder()) : undefined;
      const near = here ? kidsOf(here).map((k) => k.name + (k.kids.length ? "/" : "")) : [];
      const names = [...new Set([...near, ...sections.map((s) => s.name), ...extra, ...(part.startsWith(".") ? hidden.map((s) => s.name) : [])])];
      pool = space < 0 ? [...COMMANDS, ...names] : names;
    }
    const hits = pool.filter((n) => n.toLowerCase().startsWith(word.toLowerCase()));
    if (!hits.length) return;
    if (hits.length === 1) {
      input.value = lead + hits[0] + (space < 0 && COMMANDS.includes(hits[0]) ? " " : "");
      return;
    }
    let common = hits[0];
    for (const h of hits) while (!h.toLowerCase().startsWith(common.toLowerCase())) common = common.slice(0, -1);
    if (common.length > word.length) input.value = lead + common;
    else {
      echo(value);
      print(hits.map((h) => h + "  "), "muted");
    }
  }

  /** The keys a terminal shares: Enter, ↑/↓, Tab, Ctrl+L, Ctrl+C. Returns true when it used the key. */
  function key(e: KeyboardEvent) {
    if (e.isComposing) return false;
    if (e.key === "Enter") {
      e.preventDefault();
      run(input.value);
      input.value = "";
      o.after?.(out.childElementCount === 0);
      return true;
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (!history.length) return false;
      e.preventDefault();
      pos = Math.max(0, Math.min(history.length, pos + (e.key === "ArrowUp" ? -1 : 1)));
      input.value = history[pos] ?? "";
      return true;
    }
    if (e.key === "Tab" && !e.shiftKey && input.value.trim()) {
      e.preventDefault(); // with nothing typed, Tab leaves the terminal as usual
      complete();
      o.after?.(false);
      return true;
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      out.replaceChildren();
      o.after?.(true);
      return true;
    }
    if (e.key === "c" && e.ctrlKey && input.selectionStart === input.selectionEnd) {
      e.preventDefault();
      echo(input.value + "^C");
      input.value = "";
      o.after?.(false);
      return true;
    }
    return false;
  }

  /** Run a command as if typed (the home page's "try" buttons). */
  function exec(raw: string) {
    run(raw);
    o.after?.(out.childElementCount === 0);
  }
  return { key, exec, say, latest, links };
}

/** The terminal key: the one under Esc (` on US layouts; another character on Ukrainian and many European ones,
 *  so it's matched by its place on the keyboard, e.key as a fallback). Never while typing in a field. */
export function isTerminalKey(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return false;
  return e.code === "Backquote" || e.key === "`";
}
export function typingIn(target: EventTarget | null) {
  const el = target instanceof HTMLElement ? target : null;
  return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}
