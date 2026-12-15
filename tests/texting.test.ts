import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { test } from "node:test";
import { COUNTIES, getCounty } from "@/data/counties";
import { PRINT_DOCS } from "@/data/printDocs";
import { cleanAnalyticsUrl } from "@/lib/analytics";
import { planUrl, type Answers } from "@/lib/answers";
import { buildPlan } from "@/lib/eligibility";
import { emailBody, smsBody } from "@/lib/planText";
import { advance, QUESTIONS, type ScreenerState } from "@/lib/screener";
import { normalizePhone, openState, sealState, smsReady, validTwilioSignature } from "@/lib/sms";
import { POST as sendPlan } from "@/app/api/send-plan/route";
import { POST as smsHook } from "@/app/api/sms/route";

const run = (replies: string[]) => {
  let state: ScreenerState = { step: 0 };
  let last = advance(state, replies[0], COUNTIES);
  for (const r of replies.slice(1)) { state = last.state; last = advance(state, r, COUNTIES); }
  return last;
};

test("the five text questions end in answers", () => {
  const a = run(["sacramento county", "67", "1", "$1,400", "C F"]).answers!;
  assert.deepEqual([a.county, a.age, a.household, a.income], ["sacramento", "65-plus", 1, 1400]);
  assert.deepEqual([a.haves, a.situations, a.immigration], [["medicare"], ["disability"], null]);
  assert.equal(QUESTIONS.length, 5);
});

test("bad replies ask again and keep the same step", () => {
  const r = advance({ step: 0 }, "Narnia", COUNTIES);
  assert.ok(r.error && r.state.step === 0);
  assert.ok(advance({ step: 1 }, "old", COUNTIES).error);
  assert.equal(run(["Yolo", "30", "2", "?", "none"]).answers!.income, null);
});

test("phone numbers are checked, US only", () => {
  assert.equal(normalizePhone("(916) 555-0123"), "+19165550123");
  assert.equal(normalizePhone("1-916-555-0123"), "+19165550123");
  for (const bad of ["123", "+44 20 7946 0958", "", null]) assert.equal(normalizePhone(bad), null);
});

test("Twilio signatures and the state cookie cannot be forged", () => {
  const url = "https://example.test/api/sms", params = { Body: "hi", From: "+1" };
  const good = createHmac("sha1", "k").update(`${url}BodyhiFrom+1`).digest("base64");
  assert.ok(validTwilioSignature("k", url, params, good));
  assert.ok(!validTwilioSignature("k", url, { ...params, Body: "x" }, good));
  assert.ok(!validTwilioSignature("k", url, params, null));
  const sealed = sealState("k", { step: 2 });
  assert.deepEqual(openState("k", sealed), { step: 2 });
  assert.equal(openState("other", sealed), null);
  assert.equal(openState("k", `x${sealed}`), null);
});

test("both text routes are off without Twilio settings", async () => {
  assert.equal(smsReady(), false);
  const req = () => new Request("https://example.test/api", { method: "POST", body: "{}" });
  assert.equal((await sendPlan(req())).status, 404);
  assert.equal((await smsHook(req())).status, 404);
});

test("a texted plan never mentions immigration answers or income", () => {
  const a: Answers = { county: "yolo", age: "19-59", household: 2, income: 1234, haves: [], situations: ["no-housing"], immigration: null };
  const text = smsBody(buildPlan(a), getCounty("yolo")!, "en", "URL");
  assert.ok(!text.includes("1234") && text.split("\n").length === 5);
  assert.equal(planUrl("https://x", { ...a, immigration: true }, "en"), planUrl("https://x", a, "en"));
});

test("text, email and links never give away the immigration answer", () => {
  const a: Answers = { county: "yolo", age: "19-59", household: 2, income: 900, haves: [], situations: [], immigration: true };
  const plan = buildPlan(a), county = getCounty("yolo")!;
  assert.ok(plan.results.some((r) => r.id === "immigration"));
  for (const lang of ["en", "es"] as const) {
    const url = planUrl("https://x", a, lang);
    assert.doesNotMatch(smsBody(plan, county, lang, url) + emailBody(plan, county, lang, url), /immigra|inmigra|migrator/i);
  }
});

test("saved plans are cut off before a visit is counted", () => {
  assert.equal(cleanAnalyticsUrl("https://m.test/find-my-benefits?lang=es#en.1.yolo.1.2.1200.0.0", []), "https://m.test/find-my-benefits");
  assert.equal(cleanAnalyticsUrl("https://m.test/start?site=willow#x", ["willow"]), "https://m.test/start/willow");
  assert.equal(cleanAnalyticsUrl("https://m.test/start?site=nope", ["willow"]), "https://m.test/start");
});

test("every Spanish handout has an English twin", () => {
  for (const k of Object.keys(PRINT_DOCS)) if (k.endsWith("-es")) assert.ok(PRINT_DOCS[k.slice(0, -3)]);
});

test("with Twilio on: the whole text conversation works, and a plan can be sent", async () => {
  Object.assign(process.env, { TWILIO_ACCOUNT_SID: "ACtest", TWILIO_AUTH_TOKEN: "test-token", TWILIO_FROM_NUMBER: "+15005550006", ENABLE_SMS_SCREENER: "true" });
  const realFetch = globalThis.fetch;
  const sent: string[] = [];
  globalThis.fetch = (async (_u: unknown, init: RequestInit) => { sent.push(String(init.body)); return new Response("{}", { status: 201 }); }) as typeof fetch;
  try {
    const url = "https://m.test/api/sms";
    let cookie = "";
    const say = async (Body: string) => {
      const signature = createHmac("sha1", "test-token").update(`${url}Body${Body}From+19165550123`).digest("base64");
      const res = await smsHook(new Request(url, { method: "POST", body: new URLSearchParams({ Body, From: "+19165550123" }), headers: { "x-twilio-signature": signature, cookie } }));
      cookie = res.headers.get("set-cookie")!.split(";")[0];
      return res.text();
    };
    assert.match(await say("hi"), /1 of 5/);
    assert.match(await say("Sacramento"), /2 of 5/);
    assert.match(await say("30"), /3 of 5/);
    assert.match(await say("1"), /4 of 5/);
    assert.match(await say("0"), /5 of 5/);
    assert.match(await say("N"), /\$306 a month[\s\S]*https:\/\/m\.test\/find-my-benefits/);
    assert.doesNotMatch(await say("STOP"), /<Message>/);
    const forged = await smsHook(new Request(url, { method: "POST", body: new URLSearchParams({ Body: "hi" }) }));
    assert.equal(forged.status, 403);

    const post = (origin: string, phone = "916-555-0123") => sendPlan(new Request("https://m.test/api/send-plan", { method: "POST", headers: { origin }, body: JSON.stringify({ phone, plan: "1.yolo.1.1.0.0.0", lang: "es" }) }));
    assert.equal((await post("https://evil.test")).status, 403);
    assert.equal((await post("https://m.test", "12")).status, 400);
    assert.equal((await post("https://m.test")).status, 204);
    assert.equal(sent.length, 1);
    assert.match(decodeURIComponent(sent[0]), /Mi\+plan/);
    for (let i = 0; i < 5; i++) await post("https://m.test");
    assert.equal((await post("https://m.test")).status, 429);
  } finally {
    globalThis.fetch = realFetch;
    for (const k of ["TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN", "TWILIO_FROM_NUMBER", "ENABLE_SMS_SCREENER"]) delete process.env[k];
  }
});
