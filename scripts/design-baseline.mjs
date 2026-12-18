/**
 * Records what the site says and links to, so a design change can be checked
 * against it. Run against a production build (next build && next start).
 *
 *   node scripts/design-baseline.mjs                 # writes .baseline/
 *   BASE=https://… node scripts/design-baseline.mjs  # another server
 *
 * Saves, for every route: the text of <main>, <header> and <footer>, the
 * sorted links, and screenshots at three sizes. Also saves the full results
 * text of four checker runs and two runs of the Medi-Cal 2027 check.
 * scripts/design-verify.mjs runs the same steps and compares.
 *
 * Needs Chrome. Set CHROME_PATH if it is not in the usual macOS place.
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

export const BASE = (process.env.BASE || "http://127.0.0.1:3000").replace(/\/$/, "");
export const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const SIZES = [[375, 812], [768, 1024], [1280, 800]];

export const ROUTES = [
  "/", "/find-my-benefits", "/find-my-benefits?lang=es", "/medi-cal-2027", "/county", "/county/sacramento",
  "/county/yolo", "/county/los-angeles", "/county/fresno", "/by-situation", "/by-age", "/by-age/seniors",
  "/by-age/adults", "/by-age/young-adults", "/by-age/kids-teens", "/hidden-benefits", "/help", "/partners",
  "/about", "/sources", "/contact", "/start", "/partners/print/flyer", "/partners/print/flyer-es",
];

export const slug = (r) => (r === "/" ? "home" : r.slice(1).replace(/[/?=]/g, "_"));
const norm = (s) => s.replace(/[ \t ]+/g, " ").replace(/ *\n[\s]*/g, "\n").trim();

export async function launch() {
  return chromium.launch({ executablePath: CHROME });
}

async function settle(page) {
  await page.waitForLoadState("load");
  await page.waitForTimeout(500);
}

export async function snapshotText(page) {
  const out = {};
  for (const sel of ["header", "main", "footer"]) {
    // The first of each, so the "Do this next" slip headers inside cards do not count as the site header.
    const el = page.locator(sel === "header" ? "body > div > header, body header.sticky" : sel).first();
    out[sel] = (await el.count()) ? norm(await el.innerText()) : "";
  }
  return `=== header\n${out.header}\n\n=== main\n${out.main}\n\n=== footer\n${out.footer}\n`;
}

export async function snapshotLinks(page) {
  const links = await page.$$eval("a[href]", (as) => as.map((a) => `${a.getAttribute("href")}\t${(a.innerText || a.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim()}`));
  return [...new Set(links)].sort().join("\n") + "\n";
}

/** The four checker runs. Labels come from data/quizText.ts. */
export const CHECKER_RUNS = {
  "senior-medicare-low-income": { county: "sacramento", age: "65 or older", household: 1, income: "1100", haves: ["Medicare (red, white and blue card)"], situations: [], immigration: "No" },
  "single-adult-lost-job": { county: "los-angeles", age: "19 to 59", household: 1, income: null, haves: [], situations: ["Lost a job or health coverage in the last 60 days"], immigration: "No" },
  "pregnant-person": { county: "yolo", age: "19 to 59", household: 2, income: "1800", haves: [], situations: ["Pregnant, or had a baby in the last year"], immigration: "Skip this" },
  "family-of-four-mixed-status": { county: "fresno", age: "19 to 59", household: 4, income: "2600", haves: [], situations: ["A child under 5 lives with me", "A child age 5 to 13 lives with me"], immigration: "Yes" },
};

export async function runChecker(page, a) {
  await page.goto(`${BASE}/find-my-benefits`);
  await settle(page);
  // Wait until React has taken over the form, or a fast click submits it as a plain page load.
  await page.waitForFunction(() => { const el = document.querySelector("#county"); return el && Object.keys(el).some((k) => k.startsWith("__react")); });
  const next = () => page.locator("form button[type=submit]").click();
  await page.selectOption("#county", a.county); await next();
  await page.getByLabel(a.age, { exact: true }).check(); await next();
  for (let n = 1; n < a.household; n++) await page.getByRole("button", { name: "One more person" }).click();
  await next();
  if (a.income) await page.locator("input[inputmode=decimal]").fill(a.income);
  else await page.getByLabel("No income right now").check();
  await next();
  for (const h of a.haves) await page.getByLabel(h, { exact: true }).check();
  await next();
  for (const s of a.situations) await page.getByLabel(s, { exact: true }).check();
  await next();
  await page.getByLabel(a.immigration, { exact: true }).check(); await next();
  await page.getByRole("heading", { level: 1 }).filter({ hasText: /found|eligible|could not/i }).waitFor();
  await page.waitForTimeout(300);
  return norm(await page.locator("main").innerText()) + "\n";
}

/** Two runs of "Am I likely affected?" on /medi-cal-2027. Labels come from components/WorkRuleCheck.tsx. */
export const QUIZ_RUNS = {
  "adult-no-reason-not-meeting": async (page) => {
    await page.getByLabel("19 to 64", { exact: true }).check();
    await page.getByLabel("No", { exact: true }).check();
  },
  "outside-age-range": async (page) => {
    await page.getByLabel("Under 19, or 65 and older", { exact: true }).check();
  },
};

export async function runQuiz(page, fill) {
  await page.goto(`${BASE}/medi-cal-2027`);
  await settle(page);
  await fill(page);
  await page.getByRole("button", { name: "See my answer" }).click();
  await page.waitForTimeout(300);
  const form = page.locator("form").filter({ has: page.getByRole("button", { name: "See my answer" }) });
  return norm(await form.locator("xpath=..").innerText()) + "\n";
}

/** Everything one pass records. dir: .baseline or .baseline/after-run */
export async function record(dir, { shotsDir = path.join(dir, "shots") } = {}) {
  for (const d of ["text", "links", "checker"]) fs.mkdirSync(path.join(dir, d), { recursive: true });
  fs.mkdirSync(shotsDir, { recursive: true });
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      await page.goto(BASE + r);
      await settle(page);
      fs.writeFileSync(path.join(dir, "text", `${slug(r)}.txt`), await snapshotText(page));
      fs.writeFileSync(path.join(dir, "links", `${slug(r)}.txt`), await snapshotLinks(page));
    }
    for (const [w, h] of SIZES) {
      const c = await browser.newContext({ viewport: { width: w, height: h } });
      const p = await c.newPage();
      for (const r of ROUTES) {
        await p.goto(BASE + r);
        await settle(p);
        await p.screenshot({ path: path.join(shotsDir, `${slug(r)}-${w}.png`), fullPage: true });
      }
      await c.close();
    }
    for (const [name, a] of Object.entries(CHECKER_RUNS)) {
      const c = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      fs.writeFileSync(path.join(dir, "checker", `${name}.txt`), await runChecker(await c.newPage(), a));
      await c.close();
    }
    for (const [name, fill] of Object.entries(QUIZ_RUNS)) {
      const c = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      fs.writeFileSync(path.join(dir, "checker", `medi-cal-2027-${name}.txt`), await runQuiz(await c.newPage(), fill));
      await c.close();
    }
  } finally {
    await browser.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await record(".baseline");
  console.log(`Saved .baseline/ for ${ROUTES.length} routes from ${BASE}`);
}
