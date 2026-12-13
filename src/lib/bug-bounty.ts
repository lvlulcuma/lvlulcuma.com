// Bug bounty: the /bug-bounty/ hub, the steps of its path and the findings.
//
// The section is an ordered path: one learner's way into bug bounty, written up step by step as it happens, so readers
// can follow it in the same order. Three files make up the path:
//   - content/bug-bounty/path.yml: the phases and every step, planned or published, by number (the same in every
//     language);
//   - `path:` in content/pages/bug-bounty/<lang>.md: the words for them (phase names and goals, gates, planned titles);
//   - content/bug-bounty/steps/<slug>/<lang>.md: a published step's own page, which takes its planned place.
// Findings (content/bug-bounty/findings/<slug>/) are real reports, published only once the program approved it.
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { BbStepType, Lang } from "../i18n/ui";
import { getPage } from "./content";
import { cweHref, getCategories, getCwes, writtenFor } from "./cwe";
import { getIdeas } from "./lab";
import { getTopics } from "./roadmap";

export type Step = {
  entry: CollectionEntry<"bbSteps">;
  slug: string;
  /** The language this step's text is in: the page's own, or English while it isn't translated yet. */
  lang: Lang;
  /** Its number on the path. */
  n: number;
  phase: number;
  type: BbStepType;
  date: Date;
};

export type Finding = {
  entry: CollectionEntry<"bbFindings">;
  slug: string;
  /** The language this finding's text is in: the page's own, or English while it isn't translated yet. */
  lang: Lang;
  date: Date;
};

/** One step on the path: its own page once it's published, otherwise its planned title and one line. */
export type PathStep = {
  n: number;
  phase: number;
  type: BbStepType;
  /** The Sunday it's planned to go up. */
  due: Date;
  title: string;
  line: string;
  /** The language of `title` and `line`. */
  lang: Lang;
  page?: Step;
};

export type Phase = {
  n: number;
  weeks: [number, number];
  /** The day its gate was passed. */
  passed?: Date;
  name: string;
  goal: string;
  gate: string;
  steps: PathStep[];
};

const PLAN = "content/bug-bounty/path.yml";
/** Addresses under /<lang>/bug-bounty/ that a step folder may not use. */
const RESERVED = ["findings", "rss.xml"];

export const stepHref = (s: Step) => `/${s.lang}/bug-bounty/${s.slug}/`;
export const findingHref = (f: Finding) => `/${f.lang}/bug-bounty/findings/${f.slug}/`;

/** path.yml, checked: phases and steps numbered 1, 2, 3… in order, each step in a phase that exists. */
async function getPlan() {
  const entry = await getEntry("bbPath", "path");
  if (!entry) throw new Error(`Missing file: ${PLAN}`);
  const { phases, steps } = entry.data;
  phases.forEach((p, i) => {
    if (p.phase !== i + 1) throw new Error(`${PLAN}: phases are numbered 1, 2, 3… in order, but place ${i + 1} holds phase ${p.phase}.`);
    if (p.weeks[0] > p.weeks[1]) throw new Error(`${PLAN}: phase ${p.phase} has weeks [${p.weeks.join(", ")}]; the first week comes first.`);
  });
  steps.forEach((s, i) => {
    if (s.step !== i + 1) throw new Error(`${PLAN}: steps are numbered 1, 2, 3… in order with no gaps, but place ${i + 1} holds step ${s.step}.`);
    if (!phases.some((p) => p.phase === s.phase)) throw new Error(`${PLAN}: step ${s.step} is in phase ${s.phase}, which isn't under phases:.`);
    const prev = steps[i - 1];
    if (prev && s.phase < prev.phase) throw new Error(`${PLAN}: step ${s.step} (phase ${s.phase}) comes after step ${prev.step} (phase ${prev.phase}); steps go phase by phase.`);
  });
  return { phases, steps };
}

const visibleStep = (e: CollectionEntry<"bbSteps">) => import.meta.env.DEV || !e.data.draft;
const visibleFinding = (e: CollectionEntry<"bbFindings">) => import.meta.env.DEV || !e.data.draft;

/** For each folder, the entry in this language, or the English one while it isn't translated yet. */
function bestPerFolder<T extends { id: string }>(entries: T[], lang: Lang): T[] {
  const rank = (l: string) => (l === lang ? 0 : l === "en" ? 1 : 2);
  const best = new Map<string, T>();
  for (const e of entries) {
    const [slug, l] = e.id.split("/");
    const cur = best.get(slug);
    if (!cur || rank(l) < rank(cur.id.split("/")[1])) best.set(slug, e);
  }
  return [...best.values()];
}

/** Checks a list of CWE numbers against content/cwe/owasp-2025.yml, so a typo stops the build. */
async function checkCwes(file: string, nums: number[]) {
  const known = new Set((await getCategories()).flatMap((c) => c.cwes.map(([n]) => n)));
  for (const n of nums) if (!known.has(n)) throw new Error(`${file}: cwe lists ${n}, but CWE-${n} isn't in content/cwe/owasp-2025.yml.`);
}

/** Every published step in one language (English where it isn't translated yet), in path order. Checks each one
 *  against path.yml, the Roadmap, the lab ideas and the CWE list, so a mistake stops the build instead of shipping a
 *  dead link or a step out of place. */
export async function getSteps(lang: Lang): Promise<Step[]> {
  const { steps: planned } = await getPlan();
  const all = await getCollection("bbSteps", visibleStep);
  // Every language of a step must say the same number.
  const numbers = new Map<string, number>();
  for (const e of all) {
    const [slug, l] = e.id.split("/");
    const seen = numbers.get(slug);
    if (seen !== undefined && seen !== e.data.step) throw new Error(`content/bug-bounty/steps/${slug}/${l}.md: step: ${e.data.step}, but another language of this step says ${seen}.`);
    numbers.set(slug, e.data.step);
  }
  const topics = await getTopics(lang);
  const ideas = new Set((await getIdeas(lang)).map((i) => i.slug));
  const out: Step[] = [];
  const taken = new Map<number, string>();
  for (const entry of bestPerFolder(all, lang)) {
    const [slug, l] = entry.id.split("/");
    const file = `content/bug-bounty/steps/${slug}/${l}.md`;
    const d = entry.data;
    if (RESERVED.includes(slug)) throw new Error(`content/bug-bounty/steps/${slug}/: "${slug}" is already an address under /bug-bounty/. Rename the folder.`);
    const plan = planned.find((s) => s.step === d.step);
    if (!plan) throw new Error(`${file}: step: ${d.step} isn't in ${PLAN}. Add it there first (its phase, type and due date).`);
    if (taken.has(d.step)) throw new Error(`${file}: step ${d.step} is also the number of content/bug-bounty/steps/${taken.get(d.step)}/. Each step has its own number.`);
    taken.set(d.step, slug);
    for (const t of d.topics) if (!topics.has(t)) throw new Error(`${file}: topics lists "${t}", but there is no folder content/roadmap/topics/${t}/.`);
    if (d.lab && !ideas.has(d.lab)) throw new Error(`${file}: lab is "${d.lab}", but there is no folder content/lab/${d.lab}/.`);
    await checkCwes(file, d.cwe);
    out.push({ entry, slug, lang: l as Lang, n: d.step, phase: plan.phase, type: plan.type, date: d.date });
  }
  return out.sort((a, b) => a.n - b.n);
}

/** Every published finding in one language (English where it isn't translated yet), newest first. */
export async function getFindings(lang: Lang): Promise<Finding[]> {
  const { steps: planned } = await getPlan();
  const out: Finding[] = [];
  for (const entry of bestPerFolder(await getCollection("bbFindings", visibleFinding), lang)) {
    const [slug, l] = entry.id.split("/");
    const file = `content/bug-bounty/findings/${slug}/${l}.md`;
    if (!planned.some((s) => s.step === entry.data.step)) throw new Error(`${file}: step: ${entry.data.step} isn't in ${PLAN}.`);
    await checkCwes(file, entry.data.cwe);
    out.push({ entry, slug, lang: l as Lang, date: entry.data.date });
  }
  return out.sort((a, b) => b.date.valueOf() - a.date.valueOf() || a.slug.localeCompare(b.slug));
}

/** The whole path in one language: each phase with its words and its steps, published or planned, in order. */
export async function getPath(lang: Lang): Promise<Phase[]> {
  const { phases, steps } = await getPlan();
  const file = `content/pages/bug-bounty/${lang}.md`;
  const words = (await getPage("bug-bounty", lang)).data.path ?? {};
  const pw: Record<string, any> = words.phases ?? {};
  const sw: Record<string, any> = words.steps ?? {};
  for (const k of Object.keys(pw)) if (!phases.some((p) => String(p.phase) === k)) throw new Error(`${file}: path → phases → ${k} isn't a phase in ${PLAN}.`);
  for (const k of Object.keys(sw)) if (!steps.some((s) => String(s.step) === k)) throw new Error(`${file}: path → steps → ${k} isn't a step in ${PLAN}.`);
  const published = new Map((await getSteps(lang)).map((s) => [s.n, s]));
  return phases.map((p) => {
    const w = pw[p.phase];
    for (const k of ["name", "goal", "gate"]) if (!w?.[k]) throw new Error(`${file}: path → phases → ${p.phase} → ${k} is missing.`);
    return {
      n: p.phase, weeks: p.weeks, passed: p.passed, name: w.name, goal: w.goal, gate: w.gate,
      steps: steps.filter((s) => s.phase === p.phase).map((s) => {
        const page = published.get(s.step);
        if (page) return { n: s.step, phase: s.phase, type: s.type, due: s.due, title: page.entry.data.title, line: page.entry.data.dek, lang: page.lang, page };
        const x = sw[s.step];
        if (!x?.title || !x?.line) throw new Error(`${file}: path → steps → ${s.step} needs title: and line: (the step isn't published yet).`);
        return { n: s.step, phase: s.phase, type: s.type, due: s.due, title: x.title, line: x.line, lang };
      }),
    };
  });
}

/** The CWEs a step or a finding practices, each linked to the write-up that explains it once that's written (its
 *  own page, or the page that covers it), with its name from the OWASP list. */
export async function cweItems(lang: Lang, nums: number[]) {
  const names = new Map((await getCategories()).flatMap((c) => c.cwes.map(([n, name]) => [n, name] as const)));
  const all = await getCwes(lang);
  return nums.map((n) => {
    const page = writtenFor(all, n);
    return { n, name: names.get(n) ?? "", href: page ? cweHref(page.lang, page.id, "both") : undefined };
  });
}
