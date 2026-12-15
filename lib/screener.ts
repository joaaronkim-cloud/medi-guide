/** The five text-message questions and how replies are read. No network, no storage. */
import type { Answers, AgeBand, Situation } from "./answers";
import type { County } from "@/data/counties";

export type ScreenerState = { step: number; county?: string; age?: AgeBand; household?: number; income?: number | null };

export const QUESTIONS = [
  "1 of 5: What county are you in? Example: Sacramento",
  "2 of 5: How old are you?",
  "3 of 5: How many people are in your household, counting you?",
  "4 of 5: About how many dollars does your household get a month before taxes? Reply 0 for none or ? if not sure.",
  "5 of 5: Reply with all the letters that fit:\nA pregnant or had a baby this year\nB child under 5\nC disability\nD no stable housing\nE have Medi-Cal\nF have Medicare\nG have CalFresh\nN none",
];

const ageBand = (n: number): AgeBand => (n < 19 ? "under-19" : n < 60 ? "19-59" : n < 65 ? "60-64" : "65-plus");

export function advance(s: ScreenerState, text: string, counties: County[]): { state: ScreenerState; answers?: Answers; error?: string } {
  const bad = (hint: string) => ({ state: s, error: `${hint}\n\n${QUESTIONS[s.step]}` });
  const num = Number(text.replace(/[$,\s]/g, ""));
  const next = (patch: Partial<ScreenerState>) => ({ state: { ...s, ...patch, step: s.step + 1 } });
  switch (s.step) {
    case 0: {
      const name = text.toLowerCase().replace(/county/g, "").trim();
      const c = counties.find((x) => x.name.toLowerCase() === name);
      return c ? next({ county: c.slug }) : bad("We did not find that California county. Check the spelling.");
    }
    case 1: return text && Number.isInteger(num) && num >= 0 && num <= 120 ? next({ age: ageBand(num) }) : bad("Please reply with a number, like 34.");
    case 2: return Number.isInteger(num) && num >= 1 && num <= 12 ? next({ household: num }) : bad("Please reply with a number from 1 to 12.");
    case 3: return /^(\?|not sure|idk)$/i.test(text) ? next({ income: null })
      : text && Number.isFinite(num) && num >= 0 && num <= 99999 ? next({ income: Math.round(num) }) : bad("Please reply with a number, like 1500.");
    default: {
      const letters = text.toUpperCase().replace(/[^A-Z]/g, "");
      if (!/^([A-G]+|N|NO|NONE)$/.test(letters)) return bad("Please reply with letters from the list, like AB, or N.");
      const on = (l: string) => /^[A-G]+$/.test(letters) && letters.includes(l);
      const situations = ([["A", "pregnant"], ["B", "kids-under-5"], ["C", "disability"], ["D", "no-housing"]] as [string, Situation][]).filter(([l]) => on(l)).map(([, v]) => v);
      const haves: Answers["haves"] = [];
      if (on("E")) haves.push("medi-cal");
      if (on("F")) haves.push("medicare");
      if (on("G")) haves.push("calfresh");
      return { state: s, answers: { county: s.county!, age: s.age!, household: s.household!, income: s.income ?? null, haves, situations, immigration: null } };
    }
  }
}
