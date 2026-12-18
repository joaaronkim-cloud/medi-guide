/**
 * Checks a design change against .baseline/ (made by scripts/design-baseline.mjs).
 *
 *   BASE=http://127.0.0.1:3000 node scripts/design-verify.mjs
 *   SKIP_SHOTS=1 …   # text, links, checker and axe only (for a deployed preview)
 *
 * 1. Text parity: <main> text per route matches, except the lines listed in ALLOWED.
 * 2. Link parity: every baseline link (href) is still on the same route.
 * 3. Checker parity: the four checker runs and two 2027 runs match byte for byte.
 * 4. axe on every route at 375px and 1280px: no serious or critical problems.
 * 5. Keyboard on / and /find-my-benefits: skip link first, visible focus, menu opens and closes.
 * Writes .baseline/report.json, and design-review.html (before and after screenshots).
 * Exits 1 if any check fails.
 */
import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { BASE, CHECKER_RUNS, QUIZ_RUNS, ROUTES, SIZES, launch, record, runChecker, runQuiz, slug } from "./design-baseline.mjs";

const B = ".baseline", RUN = path.join(B, "after-run");
const skipShots = !!process.env.SKIP_SHOTS;

/** Text the redesign is allowed to add. Each repeats words the site already shows. */
const ALLOWED = [
  { route: "/", line: "MediGuide.health is a free guide built by a student in California." }, // footer sentence, repeated under the button
  ...["/contact", "/partners", "/by-age"].map((route) => ({ route, re: /^Facts last checked: .+\. Where our facts come from$/ })), // the footer's date line
];

const section = (txt, name) => (txt.split(`=== ${name}\n`)[1] || "").split("\n\n=== ")[0].split("\n").filter(Boolean);

function textParity() {
  const problems = [];
  for (const r of ROUTES) {
    const before = section(fs.readFileSync(path.join(B, "text", `${slug(r)}.txt`), "utf8"), "main");
    const after = section(fs.readFileSync(path.join(RUN, "text", `${slug(r)}.txt`), "utf8"), "main")
      .filter((l) => !ALLOWED.some((a) => (a.route === r) && (a.line ? l === a.line : a.re.test(l))));
    if (before.join("\n") !== after.join("\n")) {
      const i = before.findIndex((l, k) => l !== after[k]);
      problems.push({ route: r, firstDifference: { line: i, before: before[i], after: after[i] } });
    }
  }
  return problems;
}

function linkParity() {
  const problems = [];
  const hrefs = (f) => new Set(fs.readFileSync(f, "utf8").split("\n").filter(Boolean).map((l) => l.split("\t")[0]));
  for (const r of ROUTES) {
    const before = hrefs(path.join(B, "links", `${slug(r)}.txt`)), after = hrefs(path.join(RUN, "links", `${slug(r)}.txt`));
    const missing = [...before].filter((h) => !after.has(h));
    if (missing.length) problems.push({ route: r, missing });
  }
  return problems;
}

function checkerParity() {
  return fs.readdirSync(path.join(B, "checker")).filter((f) =>
    !fs.readFileSync(path.join(B, "checker", f)).equals(fs.readFileSync(path.join(RUN, "checker", f))));
}

async function axe(browser) {
  const out = [];
  for (const w of [375, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      await page.goto(BASE + r); await page.waitForLoadState("load"); await page.waitForTimeout(300);
      const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      for (const v of res.violations.filter((v) => ["serious", "critical"].includes(v.impact)))
        out.push({ route: r, width: w, id: v.id, impact: v.impact, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) });
    }
    await ctx.close();
  }
  return out;
}

async function keyboard(browser) {
  const problems = [];
  // Is there a visible outline (or a card outline around it) on whatever has focus?
  const focusShown = (page) => page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return { ok: false, what: "nothing focused" };
    const shown = (e) => { const s = getComputedStyle(e); return s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2; };
    const card = el.closest(".card");
    return { ok: shown(el) || (card && shown(card)), what: `${el.tagName} ${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40)}` };
  });
  for (const [w, route] of [[1280, "/"], [375, "/"], [1280, "/find-my-benefits"], [375, "/find-my-benefits"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + route); await page.waitForLoadState("load"); await page.waitForTimeout(300);
    await page.keyboard.press("Tab");
    const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
    if (first !== "Skip to the page") problems.push({ route, w, problem: `first Tab lands on "${first}"` });
    for (let i = 0; i < 40; i++) {
      const f = await focusShown(page);
      if (!f.ok) problems.push({ route, w, problem: `no visible focus on ${f.what}` });
      await page.keyboard.press("Tab");
      if (await page.evaluate(() => document.activeElement?.closest("footer"))) break;
    }
    if (w === 375) {
      const menu = page.getByRole("button", { name: "Menu" });
      await menu.focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(150);
      const inMenu = await page.evaluate(() => !!document.activeElement?.closest("#mobile-nav"));
      const expanded = await page.locator("button[aria-controls=mobile-nav]").getAttribute("aria-expanded");
      await page.keyboard.press("Escape"); await page.waitForTimeout(150);
      const closed = !(await page.locator("#mobile-nav").count());
      const back = await page.evaluate(() => document.activeElement?.getAttribute("aria-controls") === "mobile-nav");
      if (!inMenu || expanded !== "true" || !closed || !back) problems.push({ route, w, problem: "mobile menu keyboard", inMenu, expanded, closed, back });
    }
    await ctx.close();
  }
  return problems;
}

function reviewPage() {
  const rows = ROUTES.map((r) => `<h2>${r}</h2>` + SIZES.map(([w]) => `<div class="pair"><figure><figcaption>before ${w}</figcaption><img loading="lazy" src=".baseline/shots/${slug(r)}-${w}.png"></figure><figure><figcaption>after ${w}</figcaption><img loading="lazy" src=".baseline/after/${slug(r)}-${w}.png"></figure></div>`).join("")).join("\n");
  fs.writeFileSync("design-review.html", `<!doctype html><meta charset="utf-8"><title>Design review</title><style>body{font:16px system-ui;margin:20px;background:#eee}.pair{display:flex;gap:16px;align-items:flex-start;margin:8px 0 24px}figure{margin:0;flex:1}img{width:100%;border:1px solid #999;background:#fff}</style><h1>Before and after</h1>${rows}`);
}

await record(RUN, { shotsDir: skipShots ? path.join(RUN, "shots-unused") : path.join(B, "after") });
const browser = await launch();
const report = { base: BASE, text: textParity(), links: linkParity(), checker: checkerParity(), axe: await axe(browser), keyboard: await keyboard(browser) };
await browser.close();
fs.writeFileSync(path.join(B, "report.json"), JSON.stringify(report, null, 2));
if (!skipShots) reviewPage();
for (const k of ["text", "links", "checker", "axe", "keyboard"]) console.log(`${k}: ${report[k].length ? `FAIL (${report[k].length})` : "pass"}`);
if (Object.values(report).some((v) => Array.isArray(v) && v.length)) { console.log(JSON.stringify(report, null, 2)); process.exit(1); }
