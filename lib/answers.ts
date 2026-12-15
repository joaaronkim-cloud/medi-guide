/**
 * lib/answers.ts
 *
 * The quiz answers, and how they are packed into a link.
 *
 * PRIVACY: the packed plan goes in the URL *hash* (after the #). Browsers never
 * send the hash to a server. The immigration answer is NEVER packed, because
 * links get texted, printed and opened on shared phones. lib/analytics.ts also
 * strips the hash before any page view is counted.
 */
import { COUNTIES, slugify } from "@/data/counties";

export type AgeBand = "under-19" | "19-59" | "60-64" | "65-plus";
export const AGES: readonly AgeBand[] = ["under-19", "19-59", "60-64", "65-plus"];

/** Append only. The order is part of saved links, so never reorder or remove. */
export const HAVES = ["medi-cal", "medicare", "calfresh", "wic", "job-insurance"] as const;
export type Have = (typeof HAVES)[number];

/** Append only, same reason. */
export const SITUATIONS = [
  "pregnant", "kids-under-5", "kids-5-13", "disability", "no-housing", "lost-coverage", "veteran", "kids-14-18",
] as const;
export type Situation = (typeof SITUATIONS)[number];

export type Lang = "en" | "es";

export type Answers = {
  county: string; // slug
  age: AgeBand;
  household: number; // 1 to 12
  /** Monthly household income before taxes. null means "not sure". */
  income: number | null;
  haves: Have[];
  situations: Situation[];
  /** true = yes, false = no, null = skipped. Never leaves the page. */
  immigration: boolean | null;
};

export const MAX_HOUSEHOLD = 12;
export const MAX_INCOME = 99999;
const VERSION = "1";

const toMask = <T,>(all: readonly T[], picked: readonly T[]) =>
  all.reduce((m, item, i) => (picked.includes(item) ? m | (1 << i) : m), 0);
const fromMask = <T,>(all: readonly T[], mask: number) => all.filter((_, i) => mask & (1 << i));

const int = (s: string | undefined, min: number, max: number): number | null => {
  if (!s || !/^\d{1,5}$/.test(s)) return null;
  const n = Number(s);
  return n >= min && n <= max ? n : null;
};

/** Example: "1.sacramento.1.2.1500.4.2" (readable on purpose, no names). */
export function encodePlan(a: Answers): string {
  return [
    VERSION, a.county, AGES.indexOf(a.age), a.household,
    a.income === null ? "x" : Math.round(a.income),
    toMask(HAVES, a.haves), toMask(SITUATIONS, a.situations),
  ].join(".");
}

/** Returns null for anything malformed. Never throws. */
export function decodePlan(code: string | null | undefined): Answers | null {
  if (!code || code.length > 80) return null;
  const p = code.split(".");
  if (p.length !== 7 || p[0] !== VERSION) return null;
  if (!COUNTIES.some((c) => slugify(c.name) === p[1])) return null;
  const age = int(p[2], 0, AGES.length - 1);
  const household = int(p[3], 1, MAX_HOUSEHOLD);
  const income = p[4] === "x" ? null : int(p[4], 0, MAX_INCOME);
  const haves = int(p[5], 0, (1 << HAVES.length) - 1);
  const situations = int(p[6], 0, (1 << SITUATIONS.length) - 1);
  if (age === null || household === null || haves === null || situations === null) return null;
  if (p[4] !== "x" && income === null) return null;
  return {
    county: p[1], age: AGES[age], household, income,
    haves: fromMask(HAVES, haves), situations: fromMask(SITUATIONS, situations),
    immigration: null,
  };
}

export function planUrl(origin: string, a: Answers, lang: Lang, site?: string): string {
  const base = site ? `${origin}/start?site=${encodeURIComponent(site)}` : `${origin}/find-my-benefits`;
  return `${base}#${lang}.${encodePlan(a)}`;
}

export function readPlanHash(hash: string): { lang: Lang; answers: Answers } | null {
  const h = hash.replace(/^#/, "");
  const lang = h.startsWith("es.") ? "es" : h.startsWith("en.") ? "en" : null;
  const answers = lang && decodePlan(h.slice(3));
  return lang && answers ? { lang, answers } : null;
}
