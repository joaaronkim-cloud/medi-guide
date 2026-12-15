import test from "node:test";
import assert from "node:assert/strict";
import { FACTS as F, bySize } from "../data/facts";
import { buildPlan, estimateCalFresh, silverCost, wicLimit, partBPremium, type ProgramId } from "../lib/eligibility";
import type { Answers } from "../lib/answers";

const DEC = new Date("2026-12-15T20:00:00Z");
const JAN = new Date("2027-01-05T20:00:00Z");
const FEB = new Date("2027-02-10T20:00:00Z");

const who = (o: Partial<Answers> = {}): Answers => ({
  county: "sacramento", age: "19-59", household: 1, income: 0, haves: [], situations: [], immigration: null, ...o,
});
const ids = (a: Answers, now = DEC) => buildPlan(a, now).results.map((r) => r.id);
const get = (a: Answers, id: ProgramId, now = DEC) => buildPlan(a, now).results.find((r) => r.id === id);
const cfMax = (n: number) => F.cfMax.value[n - 1];

test("1. single adult, no income: full CalFresh, Medi-Cal, General Assistance", () => {
  const p = buildPlan(who(), DEC);
  assert.equal(p.total, cfMax(1));
  assert.equal(p.upTo, false);
  for (const id of ["medi-cal", "calfresh", "general-assistance"] as const) assert.ok(ids(who()).includes(id));
  assert.equal(p.results[0].id, "medi-cal");
});

test("2. family of 4, no income: full CalFresh for 4 and CalWORKs amount for Sacramento", () => {
  const a = who({ household: 4, situations: ["kids-5-13"] });
  assert.equal(buildPlan(a, DEC).total, cfMax(4));
  assert.equal(get(a, "calworks")?.shown, F.cwSac.value[3]);
});

test("3. family of 4 at $3,000: CalFresh is reduced by 30% of counted income", () => {
  const net = 3000 - F.cfStdDeduction.value[3] - F.cfShelterCap.value;
  const want = Math.floor(cfMax(4) - Math.ceil(net * F.cfNetShare.value));
  const p = buildPlan(who({ household: 4, income: 3000, situations: ["kids-under-5"] }), DEC);
  assert.equal(p.total, want);
  assert.equal(p.upTo, true);
  assert.ok(ids(who({ household: 4, income: 3000, situations: ["kids-under-5"] })).includes("wic"));
});

test("4. family of 4 at $5,000: parents go to Covered California, kids to Medi-Cal", () => {
  const list = ids(who({ household: 4, income: 5000, situations: ["kids-5-13"] }));
  assert.ok(list.includes("covered-ca"));
  assert.ok(list.includes("medi-cal-kids"));
  assert.ok(!list.includes("medi-cal"));
});

test("5. family of 4 at $9,000: over Medi-Cal and CalFresh, inside 400% of poverty level", () => {
  const a = who({ household: 4, income: 9000, situations: ["kids-5-13"] });
  assert.ok(9000 * 12 <= F.ccCliffAnnual.value[3]);
  assert.ok(!ids(a).includes("calfresh"));
  assert.equal(get(a, "covered-ca")?.shown, Math.round(9000 * 0.1022));
  assert.equal(buildPlan(a, DEC).total, 0);
});

test("6. age 66 on Medicare, $1,500: Part B savings plus CalFresh, Extra Help", () => {
  const a = who({ age: "65-plus", income: 1500, haves: ["medicare"] });
  assert.equal(get(a, "msp")?.estimate?.monthly, F.partB2026.value);
  assert.equal(get(a, "msp", JAN)?.estimate?.monthly, F.partB2027.value);
  const cf = estimateCalFresh(1, 1500, false)!.monthly;
  assert.equal(buildPlan(a, DEC).total, Math.round(F.partB2026.value + cf));
  assert.ok(ids(a).includes("extra-help"));
});

test("7. Medicare just over the QI limit: no savings program, still Extra Help", () => {
  const list = ids(who({ age: "65-plus", income: F.mspSingle.value[2] + 1, haves: ["medicare"] }));
  assert.ok(!list.includes("msp"));
  assert.ok(list.includes("extra-help"));
});

test("8. couple on Medicare uses the couple limit", () => {
  const a = who({ age: "65-plus", household: 2, income: F.mspCouple.value[2], haves: ["medicare"] });
  assert.ok(ids(a).includes("msp"));
});

test("9. Medicare and Medi-Cal together: Part B is not counted twice", () => {
  const a = who({ age: "65-plus", income: 1200, haves: ["medicare", "medi-cal"] });
  assert.ok(!ids(a).includes("msp"));
  assert.ok(ids(a).includes("medi-cal-extras"));
  assert.ok(!ids(a).includes("medi-cal-2027"));
});

test("10. pregnant 22-year-old at $2,500: pregnancy Medi-Cal and WIC", () => {
  const a = who({ income: 2500, situations: ["pregnant"] });
  assert.ok(2500 > F.mcAdultMonthly.value[0] && 2500 <= F.mcPregMonthly.value[0]);
  const list = ids(a);
  assert.equal(list[0], "medi-cal-pregnancy");
  assert.ok(list.includes("wic"));
  assert.ok(!list.includes("covered-ca"));
  assert.ok(!get(a, "calfresh")?.flags.includes("cf-work-rule"));
});

test("11. no stable housing: mail and shelter card, homeless shelter deduction", () => {
  const a = who({ situations: ["no-housing"] });
  const list = ids(a);
  assert.ok(list.includes("housing-mail") && list.includes("general-assistance"));
  const net = 1200 - F.cfStdDeduction.value[0] - F.cfHomelessShelter.value;
  assert.equal(estimateCalFresh(1, 1200, true)!.monthly, Math.max(F.cfMin.value, Math.floor(cfMax(1) - Math.ceil(net * 0.3))));
});

test("12. single adult at $2,500 in open enrollment: dated deadline, state help", () => {
  const a = who({ income: 2500 });
  const cc = get(a, "covered-ca")!;
  assert.equal(cc.deadline?.date, F.ccEnd.value);
  assert.ok(cc.flags.includes("state-help") && cc.flags.includes("silver"));
  assert.equal(get(a, "covered-ca", FEB)?.deadline, undefined);
});

test("13. lost job coverage after open enrollment: 60-day window", () => {
  assert.equal(get(who({ income: 4000, situations: ["lost-coverage"] }), "covered-ca", FEB)?.deadline?.kind, "sixty-days");
});

test("14. already on Medi-Cal, age 40: 2027 card with a date, none for a parent of a young child", () => {
  assert.equal(get(who({ haves: ["medi-cal"] }), "medi-cal-2027")?.deadline?.date, F.wrStartMember.value);
  assert.equal(get(who({ haves: ["medi-cal"], situations: ["kids-5-13"] }), "medi-cal-2027")?.deadline, undefined);
});

test("15. immigration concern: nothing uncertain is added to the headline", () => {
  const p = buildPlan(who({ immigration: true }), DEC);
  assert.equal(p.total, 0);
  assert.equal(p.results[0].id, "immigration");
});

test("16. not sure about income: programs but no dollar headline", () => {
  const p = buildPlan(who({ income: null }), DEC);
  assert.equal(p.total, 0);
  assert.ok(p.results.some((r) => r.id === "calfresh" && r.shown === cfMax(1)));
});

test("17. age 65 without Medicare: sign-up card with the March 31 date", () => {
  assert.equal(get(who({ age: "65-plus", income: 5000 }), "medicare-signup")?.deadline?.date, F.gepEnd.value);
});

test("18. disability with Medi-Cal: help at home and SSI", () => {
  const list = ids(who({ haves: ["medi-cal"], situations: ["disability"], income: 600 }));
  assert.ok(list.includes("ihss") && list.includes("ssi"));
});

test("19. CalFresh work rule is paused in Tulare, active in Yolo", () => {
  assert.ok(get(who({ county: "tulare" }), "calfresh")!.flags.includes("cf-work-paused"));
  assert.ok(get(who({ county: "yolo" }), "calfresh")!.flags.includes("cf-work-rule"));
  assert.ok(!get(who({ situations: ["kids-5-13"] }), "calfresh")!.flags.includes("cf-work-rule"));
});

test("20. high income, insured by a job: still gets a useful page", () => {
  assert.ok(buildPlan(who({ income: 20000, haves: ["job-insurance"] }), DEC).results.length >= 1);
});

test("21. 16-year-old in a family of 3 at $5,000: children's Medi-Cal", () => {
  assert.equal(ids(who({ age: "under-19", household: 3, income: 5000 }))[0], "medi-cal-kids");
});

test("22. already has CalFresh: not counted again", () => {
  assert.equal(buildPlan(who({ haves: ["calfresh"] }), DEC).total, 0);
});

test("CalFresh is zero one dollar over the limit, for every size", () => {
  F.cfGross.value.forEach((limit, i) => assert.equal(estimateCalFresh(i + 1, limit + 1, false), null));
});

test("CalFresh never goes up when income goes up, and never passes the maximum", () => {
  for (let size = 1; size <= 10; size++) {
    let last = Infinity;
    for (let inc = 0; inc < 12000; inc += 50) {
      const v = estimateCalFresh(size, inc, false)?.monthly ?? 0;
      assert.ok(v <= last && v <= bySize(F.cfMax.value, size, F.cfMaxExtra.value));
      last = v;
    }
  }
});

test("official tables agree with the poverty guidelines", () => {
  F.fplAnnual.value.forEach((fpl, i) => {
    assert.equal(F.ccCliffAnnual.value[i], fpl * 4);
    assert.ok(Math.abs(F.mcAdultMonthly.value[i] - (fpl * 1.38) / 12) < 3);
    assert.ok(Math.abs(F.mcPregMonthly.value[i] - (fpl * 2.13) / 12) < 3);
    assert.ok(Math.abs(F.mcKidMonthly.value[i] - (fpl * 2.66) / 12) < 3);
    assert.ok(Math.abs(F.cfGross.value[i] - fpl / 6) < 3);
    assert.ok(Math.abs(wicLimit(i + 1) - (fpl * 1.85) / 12) < 2);
  });
});

test("Covered California cost matches the IRS table at band edges", () => {
  const income = (F.fplAnnual.value[0] / 12) * 2;
  assert.equal(silverCost(1, income), Math.round(income * 0.0678));
  assert.equal(silverCost(1, (F.fplAnnual.value[0] / 12) * 4.01), null);
});

test("Part B premium switches on January 1, Pacific time", () => {
  assert.equal(partBPremium(new Date("2027-01-01T07:00:00Z")), F.partB2026.value);
  assert.equal(partBPremium(new Date("2027-01-01T09:00:00Z")), F.partB2027.value);
});
