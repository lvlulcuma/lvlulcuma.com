// Tells Astro where the editable text lives. Everything a visitor reads is in the
// top-level content/ folder; this file only describes its shape so mistakes are
// caught when you run `npm run build`.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const lang = "{en,pl,ua}";

// content/articles/2026-10/en.md  →  /en/articles/2026-10/
const articles = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/articles" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    topic: z.enum(["research", "api", "lab"]),
    dek: z.string().min(1),
    related: z.string().optional(),
    // The same article on Medium, once it's there (import it from this site's address, so Medium points
    // search engines back here). Shows "Also on Medium" in the box and at the end of the article.
    medium: z.string().url().optional(),
    draft: z.boolean().default(false),
    // Changes after publishing. The box beside the page shows only the day of the latest one ("Updated"); the notes
    // go to the RSS feed.
    revisions: z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional(),
  }),
});

// content/research/ransomware-by-sector/en.md  →  /en/research/ransomware-by-sector/
const research = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/research" }),
  schema: z.object({
    order: z.number().int().positive(),
    status: z.enum(["in-progress", "planned"]),
    page: z.boolean().default(true),
    title: z.string().min(1),
    summary: z.string().min(1),
    question: z.string().optional(),
    why: z.string().optional(),
    method: z.array(z.object({ step: z.string(), text: z.string() })).optional(),
    sources: z.array(z.string()).optional(),
    status_note: z.string().optional(),
    related_article: z.string().optional(),   // folder name in content/articles/
    published: z.coerce.date(),
    current_step: z.number().int().min(0).default(0),
    revisions: z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional(),
  }),
});

// content/pages/<page>/en.md  →  the fixed pages (home, about, contact, …)
const pages = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/pages" }),
  schema: z.object({ updated: z.coerce.date().optional() }).passthrough(),
});

// content/ui/en.yml  →  menu labels and other small interface words
const ui = defineCollection({
  loader: glob({ pattern: `${lang}.yml`, base: "./content/ui" }),
  schema: z.object({}).passthrough(),
});

// content/settings.yml  →  published languages, email, GitHub, Medium, PGP
const settings = defineCollection({
  loader: glob({ pattern: "settings.yml", base: "./content" }),
  schema: z.object({
    languages: z
      .array(z.enum(["en", "pl", "ua"]))
      .min(1)
      .refine((l) => l.includes("en"), "languages: must include en (English is the default language)")
      .default(["en", "pl", "ua"]),
    email: z.string().email(),
    github: z.string().url(),
    medium: z.string().url().or(z.literal("")).default(""),
    pgp_fingerprint: z.string().default(""),
    pgp_key_path: z.string().default("/pgp-key.txt"),
  }),
});

// A guide's pictures: `visuals:` in its front matter, one entry per picture, each placed in the text by a line
// <!-- pic: <name> --> (drawn by src/components/GuideVisual.astro). Their words may hold <strong>, <code>, <kbd>
// and <a>. Rows and tabs are counted from 1 (`mark: 2` is the second row).
const pair = z.tuple([z.string(), z.string()]);
const caption = z.string().optional();
const guideVisual = z.discriminatedUnion("kind", [
  // A window of an app (Task Manager, a settings dialog): label and value rows, one of them marked. `head` names the
  // two columns ("Device", "Summary"); `lead` is a big line for a window about one thing ("CPU", an address) with a
  // short note under it. With `states`, the same window is drawn once per state, side by side, each giving the
  // marked row its own value.
  z.object({
    kind: z.literal("window"), title: z.string(), lead: pair.optional(), head: pair.optional(), rows: z.array(pair).min(1),
    mark: z.number().int().positive().optional(),
    states: z.array(z.object({ label: z.string(), value: z.string(), tone: z.enum(["go", "stop"]).optional() })).optional(),
    caption,
  }),
  // Where to click, in order: one row of buttons per stage ("In Windows", "After the restart").
  z.object({ kind: z.literal("route"), stages: z.array(z.object({ where: z.string(), steps: z.array(z.string()).min(1) })).min(1), caption }),
  // Cards side by side, each with a title, a line of text and labels shown the way they look on screen. With
  // `layout: rows` they stack instead, title on the left and labels on the right, for labels too long for a column.
  z.object({
    kind: z.literal("cards"), layout: z.enum(["side", "rows"]).default("side"),
    cards: z.array(z.object({ title: z.string(), text: z.string().optional(), tags: z.array(z.string()).default([]) })).min(1),
    caption,
  }),
  // A list of folds, one per maker or system: the key in its summary, then where to go, a note and their own page.
  z.object({
    kind: z.literal("finder"), title: z.string().optional(),
    labels: z.object({ key: z.string(), where: z.string(), note: z.string(), link: z.string() }),
    items: z.array(z.object({
      name: z.string(), key: z.string().optional(), tag: z.string().optional(), press: z.string().optional(),
      where: z.string(), note: z.string().optional(), link: z.string().url().optional(),
    })).min(1),
    caption,
  }),
  // A text-mode screen (firmware setup, an installer): tabs, setting rows with one marked, the keys along the bottom.
  z.object({
    kind: z.literal("screen"), title: z.string(), badge: z.string().optional(), tabs: z.array(z.string()).default([]),
    tab: z.number().int().positive().optional(), rows: z.array(pair).min(1), mark: z.number().int().positive().optional(),
    keys: z.array(pair).default([]), caption,
  }),
  // A drawing by the author (a canvas from Excalidraw, exported as an image), never a screenshot: `src` is its WebP file
  // in public/ (checked at build), `width` and `height` its size in pixels, and `alt` says what it shows.
  z.object({
    kind: z.literal("drawing"), src: z.string().regex(/^\/[a-z0-9/._-]+\.webp$/), alt: z.string().min(1),
    width: z.number().int().positive(), height: z.number().int().positive(), caption,
  }),
  // Questions to check yourself: one fold per question (`q`), its answer (`a`) inside. Several can be open at once.
  z.object({
    kind: z.literal("questions"), title: z.string().optional(),
    items: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).min(1), caption,
  }),
]);
export type GuideVisualData = z.infer<typeof guideVisual>;

// content/guides/<slug>/en.md  →  /en/guides/<slug>/
const guides = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/guides" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    category: z.enum(["install", "quick", "configure", "use", "harden", "fix"]),
    dek: z.string().min(1),
    order: z.number().int().default(99),   // position within its category
    time: z.number().int().positive(),       // rough minutes to complete
    platforms: z.array(z.enum(["windows", "macos", "linux"])).min(1),
    requires: z.array(z.string()).default([]), // guide folders to do first
    visuals: z.record(z.string().regex(/^[a-z0-9-]+$/), guideVisual).optional(), // pictures, see guideVisual above
    draft: z.boolean().default(false),
    revisions: z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional(),
  }),
});

// content/guides/planned.yml  →  guides that pages already point to but that aren't written yet. Their "Step by step"
// mentions show the working title and "Coming soon", without a link, until the guide is published (src/lib/content.ts).
const guidePlan = defineCollection({
  loader: glob({ pattern: "planned.yml", base: "./content/guides" }),
  schema: z.object({
    guides: z.array(z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/),                    // the folder it will get in content/guides/
      title: z.string().min(1),                                  // working title; the guide's own replaces it
      category: z.enum(["install", "quick", "configure", "use", "harden", "fix"]),
      platforms: z.array(z.enum(["windows", "macos", "linux"])).min(1),
      scope: z.string().optional(),                              // notes for whoever writes it; never shown
    })).default([]),
  }),
});

// content/lab/<idea>/en.md  →  /en/lab/<idea>/
// One home lab idea: a full step-by-step guide to building one practice setup. Listed on /en/lab/ by group.
// Keep the groups and levels in step with LAB_GROUPS and LAB_LEVELS in src/i18n/ui.ts.
const lab = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/lab" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),                                       // when it was published
    group: z.enum(["attack", "defend", "network", "analysis", "forensics"]),  // which group it's listed under
    order: z.number().int().default(99),                         // position within its group
    level: z.enum(["beginner", "intermediate", "advanced"]),
    dek: z.string().min(1),                                       // one sentence: what you build and what it's for
    time: z.number().positive(),                                  // rough hours to build it the first time
    ram: z.number().int().positive(),                             // GB of free memory it needs while it runs
    jobs: z.array(z.string()).default([]),                        // Roadmap job folders this practice helps with
    requires: z.array(z.string()).default([]),                    // other ideas to build first (folder names)
    files: z.array(z.string()).default([]),                       // downloads in public/lab/<idea>/, linked in the box
    related_article: z.string().optional(),                       // folder name in content/articles/
    draft: z.boolean().default(false),
    revisions: z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional(),
  }),
});

// Roadmap: the fields of cybersecurity, and the jobs in each, for people choosing where to start.
// content/roadmap/fields/cloud-security/en.md  →  one field: a card on /en/roadmap/ and its own page /en/roadmap/cloud-security/
// content/roadmap/jobs/cloud-security-engineer/en.md  →  one job, listed on its field's page (anchor #cloud-security-engineer)
//
// content/roadmap/topics/networking-basics/en.md  →  one topic, shared by every job that needs it. Shown as its title and
//   summary on job pages; once it has text under the dashes, it gets its own page /en/roadmap/topics/networking-basics/.
// content/roadmap/jobs/soc-analyst/learn.yml  →  what to learn for that job, level by level, and its own page
//   /en/roadmap/security-operations/soc-analyst/. Written once for all languages (it only lists topic folder names).
const fields = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/roadmap/fields" }),
  schema: z.object({
    group: z.enum(["defend", "attack", "build", "govern"]),   // which group it's listed under
    order: z.number().int().default(99),                        // position within its group
    title: z.string().min(1),
    summary: z.string().min(1),                                  // one or two sentences on the card
    also: z.array(z.string()).default([]),                       // other names people search for
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/roadmap/jobs" }),
  schema: z.object({
    field: z.string().min(1),                                    // folder name in content/roadmap/fields/ (checked at build)
    level: z.enum(["entry", "mid", "senior", "any"]),           // how far into a career people usually are
    order: z.number().int().default(99),                        // position within its level
    title: z.string().min(1),
    summary: z.string().min(1),                                  // one or two sentences: what the job is, day to day
    also: z.array(z.string()).default([]),                       // other titles used in job ads
  }),
});

// A topic with text under the dashes gets its own page, which teaches the whole topic (docs/claude/roadmap-topic.md).
// Only those pages need the fields after `summary:` (the page stops the build when `date:` or `sources:` is missing).
const topics = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/roadmap/topics" }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),                                  // what exactly to know, in one or two sentences
    date: z.coerce.date().optional(),                            // the day its own page is published
    sources: z.array(z.object({ name: z.string().min(1), url: z.string().url() })).default([]),
    visuals: z.record(z.string().regex(/^[a-z0-9-]+$/), guideVisual).optional(), // pictures, as in guides (guideVisual above)
    revisions: z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional(),
  }),
});

const topicList = z.array(z.string()).default([]);
const learn = defineCollection({
  loader: glob({ pattern: "*/learn.yml", base: "./content/roadmap/jobs" }),
  schema: z.object({
    hire: z.enum(["beginner", "knowledgeable", "intermediate", "advanced", "expert"]),   // the level employers usually expect when hiring
    beginner: topicList,
    knowledgeable: topicList,
    intermediate: topicList,
    advanced: topicList,
    expert: topicList,
    sources: z.array(z.object({ name: z.string().min(1), url: z.string().url() })).default([]),
    updated: z.coerce.date(),
  }),
});

// News: a short weekly digest of what happened, and breakdowns of big incidents (src/lib/news.ts).
// content/news/weeks/2026-w43/en.md      →  /en/news/2026-w43/            (folder = year and ISO week number)
// content/news/incidents/<name>/en.md    →  /en/news/incidents/<name>/
// The type of attack (`type:`) uses the same list in both, and its words are `newsTypes:` in content/ui/<lang>.yml.
// `example: true` marks made-up sample entries: they're labelled on the page and kept out of Google, the sitemap and RSS.
const newsType = z.enum(["ransomware", "breach", "supply-chain", "accounts", "vulnerability", "phishing", "ddos", "espionage", "takedown", "rules"]);
const source = z.object({ name: z.string().min(1), url: z.string().url() });
// A date in a list can be a full day (2026-10-14) or just a month (2026-10). YAML turns an unquoted
// full date into a Date, so it's turned back into text here.
const dayOrMonth = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/, "dates look like 2026-10-14 (or 2026-10 when only the month is known)"),
);
const revisions = z.array(z.object({ date: z.coerce.date(), note: z.string() })).optional();

const weeks = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/news/weeks" }),
  schema: z.object({
    title: z.string().min(1),                  // page heading, browser tab and Google title
    dek: z.string().min(1),                    // one line under the heading; also the Google description
    date: z.coerce.date(),                     // when this digest was published
    example: z.boolean().default(false),
    draft: z.boolean().default(false),
    action: z.string().optional(),             // "If you do one thing this week": shown in a box under the intro
    stories: z.array(z.object({
      title: z.string().min(1),
      type: newsType,
      // What happened, in plain words: one short paragraph, or a list of them.
      text: z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]),
      // Side notes beside the story: the most striking detail, a number, or a term explained.
      notes: z.array(z.object({ label: z.string().min(1), text: z.string().min(1) })).default([]),
      why: z.string().min(1),                  // why it matters
      do: z.string().optional(),               // what a reader should do about it, if anything
      incident: z.string().optional(),         // folder name in content/news/incidents/ when there's a full breakdown
      sources: z.array(source).default([]),
    })).min(1),
    // "Fun story of the week": a light, true story from the same week that isn't one of the stories above.
    // Shown beside the latest week on /news/ (in the empty right column on wide screens, under the week on others).
    fun: z.object({
      title: z.string().min(1),
      text: z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]),   // one short paragraph, or a list
      sources: z.array(source).default([]),
    }).optional(),
    revisions,
  }),
});

const incidents = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/news/incidents" }),
  schema: z.object({
    title: z.string().min(1),
    dek: z.string().min(1),
    type: newsType,
    status: z.enum(["unfolding", "confirmed", "report"]),   // how settled the facts are
    date: z.coerce.date(),                     // when the incident became public
    published: z.coerce.date(),                // when this breakdown was published
    who: z.string().min(1),                    // who was hit
    sector: z.string().min(1),
    entry: z.string().min(1),                  // how the attackers got in
    impact: z.string().min(1),
    timeline: z.array(z.object({ date: dayOrMonth, text: z.string().min(1) })).min(1),
    // Each step of the attack as a MITRE ATT&CK technique: T1190, or a sub-technique like T1003.001.
    attack: z.array(z.object({
      tactic: z.string().min(1),
      id: z.string().regex(/^T\d{4}(\.\d{3})?$/, "ATT&CK technique IDs look like T1190 or T1003.001"),
      name: z.string().min(1),
      text: z.string().min(1),
    })).default([]),
    detect: z.array(z.string()).default([]),   // what would have caught it (`backticks` show as code)
    check: z.array(z.string()).default([]),    // what readers should check in their own systems
    unknown: z.array(z.string()).default([]),  // open questions
    jobs: z.array(z.string()).default([]),     // Roadmap job folders (checked at build)
    topics: z.array(z.string()).default([]),   // Roadmap topic folders (checked at build)
    sources: z.array(source).min(1),
    example: z.boolean().default(false),
    draft: z.boolean().default(false),
    revisions,
  }),
});

// CWE: common software weaknesses, explained for attackers and defenders.
// content/cwe/owasp-2025.yml  →  the OWASP Top 10:2025 categories and the 249 CWEs mapped to them (the /cwe/ page lists them all)
// content/cwe/639/en.md       →  one write-up: /en/cwe/639/ (plus /attack/ and /defend/ views of the same page)
const cweMap = defineCollection({
  loader: glob({ pattern: "owasp-2025.yml", base: "./content/cwe" }),
  schema: z.object({
    categories: z.array(z.object({
      id: z.string().regex(/^a\d\d$/),          // a01 … a10, also the anchor on the /cwe/ page
      code: z.string().min(1),                  // "A01:2025"
      name: z.string().min(1),                  // OWASP's name, kept in English
      url: z.string().url(),
      cwes: z.array(z.tuple([z.number().int().positive(), z.string().min(1)])).min(1),
    })).length(10),
  }),
});

// content/cwe/plan.yml  →  which write-up explains which CWEs (all 249 on 67 pages), in the order they'll be written
const cwePlan = defineCollection({
  loader: glob({ pattern: "plan.yml", base: "./content/cwe" }),
  schema: z.object({
    pages: z.array(z.object({
      cwe: z.number().int().positive(),                       // the page's main CWE, also its folder name
      covers: z.array(z.number().int().positive()).default([]),   // the other CWEs it explains
      kind: z.enum(["full", "short"]),
      title: z.string().min(1),                               // working title; the write-up's own title is what readers see
    })).min(1),
  }),
});

const cwe = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/cwe" }),
  schema: z.object({
    title: z.string().min(1),                   // plain and searchable, e.g. "IDOR: when changing an ID shows someone else's data"
    cwe: z.number().int().positive(),           // must match the folder name
    name: z.string().min(1),                    // MITRE's official name, kept in English
    also: z.array(z.string()).default([]),      // other names people use (IDOR, BOLA, …)
    owasp: z.string().regex(/^A\d\d:2025$/),    // its OWASP Top 10:2025 category
    api: z.string().optional(),                 // OWASP API Security Top 10, e.g. "API1:2023"
    top25: z.number().int().min(1).max(25).optional(),   // rank in MITRE's latest CWE Top 25
    dek: z.string().min(1),
    date: z.coerce.date(),                      // first published
    sources: z.array(source).min(1),
    draft: z.boolean().default(false),
    revisions,
  }),
});

// Forensics: write-ups of investigations, listed on the /forensics/ hub (src/lib/forensics.ts).
// content/forensics/writeups/<slug>/en.md  →  /en/forensics/writeups/<slug>/
// A case from the author's own home lab (`source: lab`, the evidence made on purpose and described so readers can make
// it too), or a public DFIR challenge (`source: challenge`, only where the platform allows publishing solutions:
// `challenge:` names it, links it and says where its rules allow write-ups). Playbook: docs/claude/forensics-writeup.md.
const writeups = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/forensics/writeups" }),
  schema: z.object({
    title: z.string().min(1),
    dek: z.string().min(1),                                       // one sentence: the question the case answers
    date: z.coerce.date(),                                        // when it was published
    source: z.enum(["lab", "challenge"]),                         // keep in step with WRITEUP_SOURCES in src/i18n/ui.ts
    level: z.enum(["beginner", "intermediate", "advanced"]),
    time: z.number().positive().optional(),                       // rough hours to work the case yourself
    challenge: z.object({
      name: z.string().min(1),                                    // the challenge's own name
      platform: z.string().min(1),                                // who runs it (CyberDefenders, Blue Team Labs Online…)
      url: z.string().url(),                                      // the challenge's page
      rules: z.string().url(),                                    // where the platform says write-ups are allowed
    }).optional(),
    lab: z.string().optional(),                                   // a lab idea folder in content/lab/ that builds the evidence
    topics: z.array(z.string()).default([]),                      // Roadmap topic folders it practices (checked at build)
    tools: z.array(z.string()).default([]),                       // the tools used, as named by their makers
    sources: z.array(source).default([]),                         // documentation the write-up relies on
    draft: z.boolean().default(false),
    revisions,
  }).refine((d) => d.source !== "challenge" || d.challenge, {
    message: "source: challenge needs challenge: (name, platform, url and rules)", path: ["challenge"],
  }),
});

// Bug bounty: the /bug-bounty/ hub (src/lib/bug-bounty.ts). The section is an ordered path, one learner's way into bug
// bounty written up as it happens, so readers can follow it step by step: numbered steps, grouped into phases, each
// phase closed by a gate (what has to be true before moving on).
//
// content/bug-bounty/path.yml holds what is the same in every language: the phases (the plan's weeks each covers and
// the day its gate was passed) and every step, planned or published, in order. The words (phase names and goals, gate
// texts, planned steps' titles) are `path:` in content/pages/bug-bounty/<lang>.md.
const bbPath = defineCollection({
  loader: glob({ pattern: "path.yml", base: "./content/bug-bounty" }),
  schema: z.object({
    phases: z.array(z.object({
      phase: z.number().int().positive(),                                        // 1, 2, 3… in order
      weeks: z.tuple([z.number().int().positive(), z.number().int().positive()]),  // first and last week of the plan
      passed: z.coerce.date().optional(),                                        // the day its gate was passed
    })).min(1),
    steps: z.array(z.object({
      step: z.number().int().positive(),                                         // 1, 2, 3… in order, across phases
      phase: z.number().int().positive(),
      type: z.enum(["bug-class", "method"]),                                     // keep in step with BB_STEP_TYPES
      due: z.coerce.date(),                                                      // the Sunday it's planned to go up
    })).default([]),
  }),
});

// One step of the path: content/bug-bounty/steps/<slug>/en.md  →  /en/bug-bounty/<slug>/
// A lesson to the reader (what to do and why it comes now) with the author's own run of it (how it went, the numbers).
// Its number, phase and type come from path.yml. Playbook: docs/claude/bug-bounty-step.md.
const bbSteps = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/bug-bounty/steps" }),
  schema: z.object({
    title: z.string().min(1),
    dek: z.string().min(1),                              // one sentence: what the reader gets from this step
    step: z.number().int().positive(),                   // its number in path.yml
    date: z.coerce.date(),                               // when it was published
    week: z.number().int().positive(),                   // the week of the plan it was worked through
    from: z.coerce.date(),                               // the days it was worked through
    to: z.coerce.date(),
    hours: z.number().positive(),                        // how long it took
    cwe: z.array(z.number().int().positive()).default([]),   // CWEs it practices (pages on /cwe/, checked at build)
    topics: z.array(z.string()).default([]),             // Roadmap topic folders it practices (checked at build)
    lab: z.string().optional(),                          // a lab idea folder in content/lab/ it uses
    medium: z.string().url().optional(),                 // the Medium story that tells this step, once it's out
    visuals: z.record(z.string().regex(/^[a-z0-9-]+$/), guideVisual).optional(), // pictures, as in guides (guideVisual above)
    // "How it went" at a glance, drawn above that section's text (docs/claude/bug-bounty-step.md, section 4): big
    // numbers (`stats`), the hours per part as rows of quarter-hour squares (`hours`, shown as "1 h 20 min"), and what broke with its fix
    // (`snags`). Real numbers from the owner's notes only. <code>, <strong> and <a> are kept.
    went: z.object({
      stats: z.array(z.object({ n: z.string().min(1), label: z.string().min(1) })).max(4).default([]),
      hours: z.array(z.object({ part: z.string().min(1), h: z.number().positive() })).default([]), // 20 min = 0.33
      snags: z.array(z.object({ problem: z.string().min(1), fix: z.string().min(1) })).default([]),
    }).optional(),
    // "Reports worth reading" as cards, drawn after that section's text: the report's title and link, where it was
    // disclosed, the year, what it paid, and one line in the owner's words on what it shows.
    reports: z.array(z.object({
      title: z.string().min(1), url: z.string().url(), where: z.string().min(1), year: z.number().int(),
      paid: z.string().min(1), line: z.string().min(1),
    })).default([]),
    // The checkpoint before the finish line (docs/claude/bug-bounty-step.md, section 4b, src/components/Checkpoint.astro):
    // 5 or 6 questions, each with a short label (`kind`), its answers, the right one counted from 1 (`answer`), why it's
    // right (`why`), and where the step teaches it (`see`: a part of "What to do" by number, or a section; an earlier
    // step's with its folder in front, "setup:4" or "setup:reports"). `pic` shows one of the pictures under `visuals:`
    // with it. <code>, <strong> and <wbr> are kept.
    checkpoint: z.array(z.object({
      kind: z.string().min(1), q: z.string().min(1), pic: z.string().optional(),
      options: z.array(z.string().min(1)).min(3).max(4), answer: z.number().int().positive(), why: z.string().min(1),
      see: z.union([z.number().int().positive(), z.enum(["went", "checklist", "reports"]), z.string().regex(/^[a-z0-9-]+:([1-9][0-9]*|went|checklist|reports)$/)]),
    }).refine((x) => x.answer <= x.options.length, { message: "answer: counts from 1 and must be one of the options", path: ["answer"] })).min(5).max(6).optional(),
    sources: z.array(source).default([]),
    draft: z.boolean().default(false),
    revisions,
  }).refine((d) => d.from.valueOf() <= d.to.valueOf(), { message: "from: must be on or before to:", path: ["from"] }),
});

// One finding: content/bug-bounty/findings/<slug>/en.md  →  /en/bug-bounty/findings/<slug>/
// A real report of the author's, published only after the program approved disclosure: through the platform's own
// disclosure (`approval: platform`, `report:` links the disclosed report) or in writing (`approval: written`).
const bbFindings = defineCollection({
  loader: glob({ pattern: `*/${lang}.md`, base: "./content/bug-bounty/findings" }),
  schema: z.object({
    title: z.string().min(1),
    dek: z.string().min(1),
    date: z.coerce.date(),                               // when it was published here
    step: z.number().int().positive(),                   // the step of the path it came from
    platform: z.string().min(1),                         // HackerOne, Bugcrowd, Intigriti, YesWeHack, or the program's own
    program: z.string().min(1),                          // the program's name, as it's public
    severity: z.enum(["low", "medium", "high", "critical"]),   // keep in step with BB_SEVERITIES
    approval: z.enum(["platform", "written"]),
    report: z.string().url().optional(),                 // the disclosed report on the platform
    cwe: z.array(z.number().int().positive()).default([]),
    sources: z.array(source).default([]),
    draft: z.boolean().default(false),
    revisions,
  }).refine((d) => d.approval !== "platform" || d.report, {
    message: "approval: platform needs report: (the address of the disclosed report)", path: ["report"],
  }),
});

export const collections = { articles, research, pages, ui, settings, guides, guidePlan, lab, fields, jobs, topics, learn, weeks, incidents, cweMap, cwePlan, cwe, writeups, bbPath, bbSteps, bbFindings };
