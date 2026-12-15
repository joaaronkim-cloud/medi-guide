import test from "node:test";
import assert from "node:assert/strict";
import { FACTS } from "../data/facts";
import { COUNTIES } from "../data/counties";
import { decodePlan, encodePlan, planUrl, readPlanHash, type Answers } from "../lib/answers";

const sample: Answers = {
  county: "san-luis-obispo", age: "60-64", household: 3, income: 1850,
  haves: ["medi-cal", "wic"], situations: ["kids-under-5", "veteran"], immigration: true,
};

test("all 58 counties are present, unique, and have a phone and agency", () => {
  assert.equal(COUNTIES.length, 58);
  assert.equal(new Set(COUNTIES.map((c) => c.slug)).size, 58);
  for (const c of COUNTIES) {
    assert.match(c.phone, /^(1-)?\d{3}-\d{3}-\d{4}$/, c.name);
    assert.ok(c.agency.length > 8);
    if (c.website) assert.match(c.website, /^https:\/\//);
  }
});

test("only Los Angeles uses the DPSS name", () => {
  assert.deepEqual(COUNTIES.filter((c) => c.agency.includes("DPSS")).map((c) => c.name), ["Los Angeles"]);
});

test("every fact has an official https source and a check date", () => {
  const ok = /(\.gov|\.gov\/|coveredca\.com|988lifeline\.org|thehotline\.org)/;
  for (const [key, f] of Object.entries(FACTS)) {
    assert.match(f.sourceUrl, /^https:\/\//, key);
    assert.match(new URL(f.sourceUrl).hostname, ok, key);
    assert.match(f.lastVerified, /^\d{4}-\d{2}-\d{2}$/, key);
  }
});

test("a plan survives the round trip, except the immigration answer", () => {
  const back = readPlanHash(new URL(planUrl("https://x.test", sample, "es")).hash)!;
  assert.equal(back.lang, "es");
  assert.deepEqual(back.answers, { ...sample, immigration: null });
});

test("the immigration answer is not in the link", () => {
  assert.equal(encodePlan(sample), encodePlan({ ...sample, immigration: false }));
});

test("broken or hostile links are ignored", () => {
  for (const bad of ["", "1", "1.nowhere.1.1.0.0.0", "1.yolo.9.1.0.0.0", "1.yolo.1.99.0.0.0", "1.yolo.1.1.-5.0.0",
    "1.yolo.1.1.0.999.0", "2.yolo.1.1.0.0.0", "1.yolo.1.1.<script>.0.0", "x".repeat(500), "1.__proto__.1.1.0.0.0"])
    assert.equal(decodePlan(bad), null, bad);
  assert.equal(readPlanHash("#calfresh"), null);
});
