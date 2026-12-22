// Save codes: the reader's progress on this site as one short code they keep themselves, so it can come back in
// another browser, on another device, or after the browser has cleared what the site kept. Used by the terminal
// (`save`, `load <code>`, src/scripts/terminal.ts) and the CTF page's save box (src/pages/[lang]/ctf.astro). It holds
// the CTF hunt's found flags, and the Bug bounty path's parts marked done and checkpoints passed.
// Nothing leaves the browser: the reader copies the code and pastes or types it in themselves.
//
// A code looks like lvl1-c25-8e01: "lvl" and the format's version, then one part per feature that has progress (a
// letter, then the items done as a hexadecimal bit mask over that feature's list in src/lib/save-ids.json), then four
// characters that catch typos. A code only ever adds items (it never clears any), only to the features listed here,
// and only items from their lists, so a made-up code can do no more than tick boxes in its own reader's browser.
import { bb as bbItems, ck as ckItems, ctf as ctfItems } from "../lib/save-ids.json";

/** A feature that keeps progress: its letter in codes, its localStorage key, and its items in code order. */
export interface Feature { name: string; tag: string; key: string; items: readonly string[] }
export const FEATURES: readonly Feature[] = [
  { name: "ctf", tag: "c", key: "lvl:ctf", items: ctfItems },
  // Parts of Bug bounty steps marked done ("setup:2" = step "setup", part 2; "setup:+" = its optional part).
  { name: "bb", tag: "b", key: "lvl:bb", items: bbItems },
  // Bug bounty steps whose checkpoint was passed, by step (src/components/Checkpoint.astro).
  { name: "ck", tag: "k", key: "lvl:ck", items: ckItems },
];
/** Fired on window after a code is loaded, so a page showing that progress (the CTF page) can update. */
export const LOADED = "lvl:loaded";
const VERSION = "1";

/** What a feature keeps in this browser: the items it lists, nothing else. Empty if storage is off or blocked. */
export function readItems(f: Feature): Set<string> {
  const got = new Set<string>();
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(f.key) ?? "[]");
    if (Array.isArray(saved)) for (const id of saved) if (typeof id === "string" && f.items.includes(id)) got.add(id);
  } catch {}
  return got;
}
/** Keep a feature's items in this browser; false when the browser won't let the site keep anything. */
export function writeItems(f: Feature, items: Set<string>) {
  try {
    localStorage.setItem(f.key, JSON.stringify(f.items.filter((id) => items.has(id))));
    return localStorage.getItem(f.key) !== null;
  } catch {
    return false;
  }
}

// FNV-1a, cut to 16 bits: enough to catch a mistyped or missing character, not meant to keep anyone out.
function check(body: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < body.length; i++) {
    h ^= body.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(-4);
}

/** Done / all, per feature with any progress, in FEATURES order. */
export type Tally = { name: string; n: number; total: number };
export function tally(): Tally[] {
  return FEATURES.map((f) => ({ name: f.name, n: readItems(f).size, total: f.items.length })).filter((t) => t.n > 0);
}

/** This browser's progress as a code, or "" when there's nothing to keep yet. */
export function makeCode() {
  const parts: string[] = [];
  for (const f of FEATURES) {
    const got = readItems(f);
    if (!got.size) continue;
    let mask = 0n;
    f.items.forEach((id, i) => { if (got.has(id)) mask |= 1n << BigInt(i); });
    parts.push(f.tag + mask.toString(16));
  }
  if (!parts.length) return "";
  const body = `lvl${VERSION}-${parts.join("-")}`;
  return `${body}-${check(body)}`;
}

// A code read back into items, without changing anything: one entry per feature this page knows.
function parse(raw: string): "bad" | "newer" | [Feature, Set<string>][] {
  const text = raw.trim().toLowerCase().replace(/\s+/g, "");
  const m = text.match(/^lvl(\d+)((?:-[a-z][0-9a-f]+)+)-([0-9a-f]{4})$/);
  if (!m || check(`lvl${m[1]}${m[2]}`) !== m[3]) return "bad";
  if (m[1] !== VERSION) return "newer";
  const found: [Feature, Set<string>][] = [];
  for (const part of m[2].slice(1).split("-")) {
    const f = FEATURES.find((x) => x.tag === part[0]);
    if (!f) continue; // a feature this page doesn't know yet
    const mask = BigInt(`0x${part.slice(1)}`);
    const got = new Set<string>();
    f.items.forEach((id, i) => { if ((mask >> BigInt(i)) & 1n) got.add(id); });
    found.push([f, got]);
  }
  return found.length ? found : "newer";
}

/** Bring progress back from a code. "bad": not a code (or a typo); "newer": a code from a newer version of the site;
 *  "blocked": the browser keeps nothing; otherwise what each feature holds now. Items already here stay. */
export function loadCode(raw: string): "bad" | "newer" | "blocked" | Tally[] {
  const found = parse(raw);
  if (typeof found === "string") return found;
  for (const [f, got] of found) {
    const now = readItems(f);
    for (const id of got) now.add(id);
    if (!writeItems(f, now)) return "blocked";
  }
  markSaved(raw.trim().toLowerCase().replace(/\s+/g, ""));
  window.dispatchEvent(new Event(LOADED));
  return found.map(([f]) => ({ name: f.name, n: readItems(f).size, total: f.items.length }));
}

// The last code the reader took with them (printed by save, copied on the CTF page, or loaded), kept so the pages can
// say when there's progress it doesn't hold yet: "Some of this isn't in a save code yet."
export const SAVED_KEY = "lvl:saved";
/** Fired on window when the reader takes a code with them, so a page can hide its reminder. */
export const SAVED = "lvl:saved";
export function markSaved(code: string) {
  try { localStorage.setItem(SAVED_KEY, code); } catch {}
  window.dispatchEvent(new Event(SAVED));
}
/** Safari, going by the name the browser gives itself (it never leaves the page). Safari can clear what a site keeps
 *  after 7 days of use without a click or tap on it (WebKit's tracking prevention), so only Safari readers are told. */
export function isSafari() {
  const ua = navigator.userAgent;
  return /Version\/[\d.]+.*Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\/|OPR|OPiOS|Firefox|SamsungBrowser|Android/.test(ua);
}
/** True when any feature has progress the last code taken doesn't hold. */
export const unsavedAny = () => FEATURES.some((f) => unsaved(f));
/** True when this feature has items here that the last code taken doesn't hold (or no code was taken yet). */
export function unsaved(f: Feature) {
  let last: string | null = null;
  try { last = localStorage.getItem(SAVED_KEY); } catch {}
  const parsed = last ? parse(last) : [];
  const had = (Array.isArray(parsed) ? parsed.find(([x]) => x === f)?.[1] : undefined) ?? new Set<string>();
  for (const id of readItems(f)) if (!had.has(id)) return true;
  return false;
}
