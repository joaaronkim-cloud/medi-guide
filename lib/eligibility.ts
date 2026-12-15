/**
 * lib/eligibility.ts
 *
 * Turns quiz answers into an ordered list of programs with dollar estimates.
 * Every number comes from data/facts.ts. This screens, it does not decide:
 * counties and agencies make the real decision.
 *
 * What counts toward the headline: only CalFresh and the Medicare Part B
 * premium, because those are the only monthly amounts we can work out from
 * official numbers and the answers given. Medi-Cal, WIC, SSI and the rest are
 * real money too, but we show them without adding them in.
 */
import { FACTS as F, bySize } from "@/data/facts";
import { getCounty } from "@/data/counties";
import { LOCAL_HELP } from "@/data/localHelp";
import type { Answers } from "./answers";

export type ProgramId =
  | "calfresh" | "msp" | "medi-cal" | "medi-cal-pregnancy" | "medi-cal-kids" | "covered-ca"
  | "medicare-signup" | "extra-help" | "wic" | "ihss" | "ssi" | "calworks" | "general-assistance"
  | "housing-mail" | "medi-cal-2027" | "medi-cal-extras" | "veteran" | "immigration" | "check-income";

export type ReasonId =
  | "income-under" | "income-unsure" | "has-medicare" | "pregnant" | "kids" | "kids-under-5" | "disability"
  | "age-65" | "lost-coverage" | "no-housing" | "has-medi-cal" | "over-medi-cal" | "veteran" | "immigration"
  | "no-insurance-listed";

export type Estimate = { monthly: number; upTo: boolean };

export type Result = {
  id: ProgramId;
  reasons: ReasonId[];
  /** Verified dollar estimate that is added to the headline. */
  estimate: Estimate | null;
  /** The income limit used in the "why" line, when there is one. */
  limit?: number;
  /** Extra dollar figure shown on the card only, never added up. */
  shown?: number;
  deadline?: { date: string; kind: "open-enrollment" | "medicare-gep" | "renewal" | "sixty-days" };
  flags: ("cf-work-rule" | "cf-work-paused" | "mixed-status" | "state-help" | "silver" | "sac-amount")[];
  score: number;
};

export type Plan = {
  results: Result[];
  total: number;
  /** true when any part of the total is an upper bound. */
  upTo: boolean;
};

const todayIso = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

/** The Part B premium changes every January 1. */
export const partBPremium = (now: Date) => (todayIso(now) >= "2027-01-01" ? F.partB2027.value : F.partB2026.value);

const fplMonthly = (size: number) => bySize(F.fplAnnual.value, size, F.fplAnnualExtra.value) / 12;

/**
 * CalFresh: maximum for the household size, minus 30% of counted income.
 * Counted income = income, minus the standard deduction, minus the largest
 * housing deduction the household could claim. That makes this an upper
 * estimate, so any household with income is shown as "up to".
 */
export function estimateCalFresh(size: number, income: number, noHousing: boolean): Estimate | null {
  if (income > bySize(F.cfGross.value, size, F.cfGrossExtra.value)) return null;
  const max = bySize(F.cfMax.value, size, F.cfMaxExtra.value);
  const shelter = noHousing ? F.cfHomelessShelter.value : F.cfShelterCap.value;
  const net = Math.max(0, income - bySize(F.cfStdDeduction.value, size) - shelter);
  const amount = Math.floor(max - Math.ceil(net * F.cfNetShare.value));
  const floor = size <= 2 ? F.cfMin.value : 0;
  const monthly = Math.max(amount, floor);
  return monthly > 0 ? { monthly, upTo: income > 0 } : null;
}

export function wicLimit(size: number): number {
  const t = F.wicMonthly.value;
  return size <= t.length ? t[size - 1] : Math.ceil((fplMonthly(size) * F.wicPct.value) / 100);
}

/** Most a household would pay per month for the benchmark Silver plan in 2027. */
export function silverCost(size: number, income: number): number | null {
  const pct = (income / fplMonthly(size)) * 100;
  if (pct < 100 || pct > 400) return null;
  let start = 0;
  for (const [upper, from, to] of F.ccContribution.value) {
    if (pct <= upper) {
      const share = from === to ? to : from + ((to - from) * (pct - start)) / (upper - start);
      return Math.round((income * share) / 100);
    }
    start = upper;
  }
  return null;
}

export function buildPlan(a: Answers, now: Date = new Date()): Plan {
  const results: Result[] = [];
  const add = (r: Omit<Result, "flags" | "estimate"> & Partial<Pick<Result, "flags" | "estimate">>) =>
    results.push({ flags: [], estimate: null, ...r });

  const today = todayIso(now);
  const has = (h: Answers["haves"][number]) => a.haves.includes(h);
  const is = (s: Answers["situations"][number]) => a.situations.includes(s);
  const known = a.income !== null;
  const income = a.income ?? 0;
  const size = a.household;
  const under = (limit: number) => !known || income <= limit;
  const why: ReasonId = known ? "income-under" : "income-unsure";
  const adult = a.age === "19-59" || a.age === "60-64";
  // Work rules excuse people with a young child at home, so ages are split at 14.
  const youngKidAtHome = is("kids-under-5") || is("kids-5-13");
  const kidAtHome = youngKidAtHome || is("kids-14-18");
  const hasKids = kidAtHome || a.age === "under-19";
  const mixed = a.immigration === true;
  const openEnrollment = today >= F.ccStart.value && today <= F.ccEnd.value;

  // CalFresh ----------------------------------------------------------------
  const cfLimit = bySize(F.cfGross.value, size, F.cfGrossExtra.value);
  if (!has("calfresh") && under(cfLimit)) {
    const county = getCounty(a.county);
    const workAge = (adult || a.age === "under-19") && !youngKidAtHome && !is("pregnant") && !is("disability");
    const paused = county ? F.cfWorkWaived.value.includes(county.name) : false;
    const estimate = known && !mixed ? estimateCalFresh(size, income, is("no-housing")) : null;
    add({
      id: "calfresh", reasons: [why], limit: cfLimit, estimate,
      shown: bySize(F.cfMax.value, size, F.cfMaxExtra.value),
      flags: [
        ...(adult && workAge ? [paused ? ("cf-work-paused" as const) : ("cf-work-rule" as const)] : []),
        ...(mixed ? ["mixed-status" as const] : []),
      ],
      score: 60 + (estimate ? estimate.monthly / 10 : 20),
    });
  }

  // Medicare Savings Program --------------------------------------------------
  if (has("medicare")) {
    const table = size >= 2 ? F.mspCouple.value : F.mspSingle.value;
    const limit = table[table.length - 1];
    // With full Medi-Cal the state usually pays Part B already, so do not count it.
    if (under(limit) && !has("medi-cal")) {
      const estimate = known && !mixed ? { monthly: partBPremium(now), upTo: false } : null;
      add({ id: "msp", reasons: ["has-medicare", why], limit, estimate, shown: partBPremium(now), score: 85 });
    }
    const eh = (size >= 2 ? F.ehCouple.value : F.ehSingle.value) / 12;
    if (under(eh)) add({ id: "extra-help", reasons: ["has-medicare", why], limit: Math.floor(eh), score: 66 });
  }

  // Medi-Cal ------------------------------------------------------------------
  const mcAdult = bySize(F.mcAdultMonthly.value, size, F.mcAdultExtra.value);
  const mcKid = bySize(F.mcKidMonthly.value, size, F.mcKidExtra.value);
  // Medi-Cal counts the baby during pregnancy. CalFresh does not.
  const mcPreg = bySize(F.mcPregMonthly.value, size + 1, F.mcPregExtra.value);
  const maybeSelf = a.age === "under-19" ? under(mcKid) : under(mcAdult);
  let mediCalLikely = has("medi-cal");
  if (!has("medi-cal")) {
    if (is("pregnant") && under(mcPreg)) {
      mediCalLikely = true;
      add({ id: "medi-cal-pregnancy", reasons: ["pregnant", why], limit: mcPreg, score: 98 });
    } else if (maybeSelf) {
      mediCalLikely = true;
      // For 65+ and disability the county also looks at assets. We screen with
      // the adult limit but do not print it as "the" limit for those groups.
      const ageOrDisability = a.age === "65-plus" || is("disability") || has("medicare");
      add({
        id: a.age === "under-19" ? "medi-cal-kids" : "medi-cal",
        reasons: [why],
        limit: ageOrDisability ? undefined : a.age === "under-19" ? mcKid : mcAdult,
        score: has("job-insurance") ? 70 : 92,
      });
    }
    if (kidAtHome && a.age !== "under-19" && !under(mcAdult) && under(mcKid)) {
      add({ id: "medi-cal-kids", reasons: ["kids", why], limit: mcKid, score: 80 });
    }
  }

  // Covered California ----------------------------------------------------------
  const cliff = bySize(F.ccCliffAnnual.value, size, F.ccCliffExtra.value) / 12;
  if (known && !maybeSelf && !mediCalLikely && !has("medicare") && a.age !== "65-plus" && !has("job-insurance")) {
    const pct = (income / fplMonthly(size)) * 100;
    const inRange = income <= cliff;
    const cost = inRange && !mixed ? silverCost(size, income) : null;
    add({
      id: "covered-ca",
      reasons: ["over-medi-cal", ...(is("lost-coverage") ? (["lost-coverage"] as const) : [])],
      limit: inRange ? Math.floor(cliff) : undefined,
      shown: cost ?? undefined,
      deadline: openEnrollment
        ? { date: F.ccEnd.value, kind: "open-enrollment" }
        : is("lost-coverage") ? { date: "", kind: "sixty-days" } : undefined,
      flags: [
        ...(inRange && pct <= F.ccStateHelpPct.value ? ["state-help" as const] : []),
        ...(inRange && pct <= F.ccSilver.value ? ["silver" as const] : []),
        ...(mixed ? ["mixed-status" as const] : []),
      ],
      score: openEnrollment || is("lost-coverage") ? 97 : 60,
    });
  }

  // Medicare sign-up ------------------------------------------------------------
  if (a.age === "65-plus" && !has("medicare")) {
    const gep = today <= F.gepEnd.value;
    add({
      id: "medicare-signup", reasons: ["age-65"],
      deadline: gep ? { date: F.gepEnd.value, kind: "medicare-gep" } : undefined,
      score: 95,
    });
  }

  // WIC. People on Medi-Cal, CalFresh or CalWORKs already meet the income test.
  if (!has("wic") && (is("pregnant") || is("kids-under-5"))) {
    const wicSize = size + (is("pregnant") ? 1 : 0);
    const limit = wicLimit(wicSize);
    if (under(limit) || has("medi-cal") || has("calfresh")) {
      add({ id: "wic", reasons: [is("pregnant") ? "pregnant" : "kids-under-5", has("medi-cal") ? "has-medi-cal" : why], limit, score: 78 });
    }
  }

  // Help at home ------------------------------------------------------------------
  if (is("disability") && (mediCalLikely || has("medicare"))) {
    add({ id: "ihss", reasons: ["disability", ...(has("medi-cal") ? (["has-medi-cal"] as const) : [])], score: 76 });
  }

  // Cash aid ------------------------------------------------------------------------
  const ssiMax = size >= 2 ? F.ssiCouple.value : F.ssiSingle.value;
  if ((a.age === "65-plus" || is("disability")) && under(ssiMax)) {
    add({ id: "ssi", reasons: [a.age === "65-plus" ? "age-65" : "disability", why], shown: ssiMax, score: 74 });
  }
  if ((hasKids || is("pregnant")) && a.age !== "65-plus" && under(bySize(F.cwNeed.value, size))) {
    const sac = a.county === "sacramento" && size <= 8;
    add({
      id: "calworks", reasons: [is("pregnant") && !hasKids ? "pregnant" : "kids", why],
      shown: sac ? bySize(F.cwSac.value, size) : undefined, flags: sac ? ["sac-amount"] : [], score: 77,
    });
  }
  if (adult && !hasKids && !is("pregnant") && known && income < F.cfMax.value[0]) {
    add({ id: "general-assistance", reasons: [why], score: is("no-housing") ? 73 : 55 });
  }

  // Situation cards -------------------------------------------------------------------
  if (is("no-housing")) add({ id: "housing-mail", reasons: ["no-housing"], score: 90 });
  if (has("medi-cal") && adult && !has("medicare")) {
    const exempt = is("pregnant") || youngKidAtHome || is("disability");
    add({
      id: "medi-cal-2027", reasons: ["has-medi-cal"],
      deadline: exempt || today > F.wrHoldHarmless.value ? undefined : { date: F.wrStartMember.value, kind: "renewal" },
      score: exempt ? 58 : 88,
    });
  }
  if (mediCalLikely) add({ id: "medi-cal-extras", reasons: has("medi-cal") ? ["has-medi-cal"] : [why], score: has("medi-cal") ? 72 : 45 });
  if (is("veteran")) add({ id: "veteran", reasons: ["veteran"], score: 71 });
  if (mixed) add({ id: "immigration", reasons: ["immigration"], score: 99 });

  // Never leave anyone with an empty page.
  if (results.length < 2) add({ id: "check-income", reasons: [], score: 10 });

  results.sort((x, y) => y.score - x.score);
  const counted = results.filter((r) => r.estimate);
  return {
    results,
    total: Math.round(counted.reduce((sum, r) => sum + r.estimate!.monthly, 0)),
    upTo: counted.some((r) => r.estimate!.upTo),
  };
}

export const hasDeepLocalHelp = (slug: string) => slug in LOCAL_HELP;
