// What the site's terminals need from the build: the menu as `ls` shows it and every word they print. Used by the
// home page's terminal (src/pages/[lang]/index.astro) and the drop-down one on every other page
// (src/components/QuickTerminal.astro). Text: `ls:` and `terminal:` in content/pages/home/<lang>.md. The commands
// themselves are in src/scripts/terminal.ts.
import { NAV, ui, type Lang } from "../i18n/ui";
import { getPage } from "./content";

/** The commands `help` lists, in its order (the same list as COMMANDS in src/scripts/terminal.ts). */
export const TERM_CMDS = ["help", "ls", "cd", "cat", "search", "toc", "goto", "top", "lang", "save", "load", "whoami", "pwd", "date", "echo", "history", "clear"];
const TERM_KEYS = ["label", "placeholder", "placeholder_next", "try", "examples", "intro", "commands", "not_found", "opening",
  "no_such", "is_dir", "not_dir", "no_page", "cat_what", "cat_open", "home", "whoami", "pwd", "sudo", "rm", "rm_root", "exit",
  "search_what", "search_none", "search_more", "toc_none", "goto_what", "goto_none", "lang_list", "lang_none", "quick_hint",
  "quick_open", "ctf_dir", "ctf_file", "console", "save_none", "save_code", "save_holds", "save_copied", "save_how", "save_ctf", "save_bb", "save_ck",
  "load_what", "load_bad", "load_newer", "load_blocked", "load_ok", "history_cleared"];
/** Words that aren't printed by the shared commands (the home page's input line and buttons, the drop-down's labels,
 *  and the CTF's lines, which only the home page has). */
const OWN = ["label", "placeholder", "try", "examples", "quick_hint", "quick_open", "ctf_dir", "ctf_file", "console"];

export async function terminalText(lang: Lang) {
  const t = ui[lang];
  const home = (await getPage("home", lang)).data;
  const file = `content/pages/home/${lang}.md`;
  const tm = home.terminal ?? {};
  for (const k of TERM_KEYS) if (!tm[k]) throw new Error(`${file}: terminal → ${k} is missing.`);
  for (const k of TERM_CMDS) if (!tm.commands[k]) throw new Error(`${file}: terminal → commands → ${k} is missing.`);
  // Sections are folders (blue, like `ls` colours directories); single pages are files. In English they're named like
  // the site's addresses (news/, about.md); in Ukrainian and Polish with the header menu's own words (Новини/, Про сайт.md).
  const ls = home.ls ?? {};
  const FILES: readonly string[] = ["about", "contact"];
  const menu = NAV.map((key) => {
    if (!ls[key]) throw new Error(`${file}: ls → ${key} is missing.`);
    const name = lang === "en" ? key : t.nav[key];
    const dir = !FILES.includes(key);
    return { key, name: dir ? `${name}/` : `${name}.md`, dir, href: `/${lang}/${key}/`, desc: String(ls[key]) };
  });
  /** The words the shared commands print, for a <template>: [key, line] pairs (a list gives one pair per line). */
  const words: [string, string][] = [];
  for (const [k, v] of Object.entries(tm)) {
    if (OWN.includes(k)) continue;
    if (k === "commands") for (const c of TERM_CMDS) words.push([`cmd:${c}`, String(tm.commands[c])]);
    else for (const line of [v].flat()) words.push([k, String(line)]);
  }
  return { tm, menu, words };
}
