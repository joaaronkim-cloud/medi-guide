/**
 * Reading level of the live pages. Start the site, then:
 *   node scripts/readability.mjs http://localhost:3000
 * Prints the Flesch-Kincaid grade per page and the hardest passages (grade 9+).
 * Strict: program names like "California" count at full length.
 */
const base = process.argv[2] ?? "http://localhost:3000";
const paths = ["/", "/find-my-benefits", "/medi-cal-2027", "/hidden-benefits", "/by-situation", "/by-age", "/by-age/kids-teens", "/by-age/young-adults", "/by-age/adults", "/by-age/seniors", "/help", "/county", "/county/sacramento", "/county/yolo", "/partners", "/about", "/contact", "/partners/print/volunteer-guide", "/partners/print/medi-cal-2027"];

const syllables = (w) => {
  w = w.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return 1;
  return (w.replace(/(?:[^laeiouy]es|[^aeiouydt]ed|[^laeiouy]e)$/, "").replace(/^y/, "").match(/[aeiouy]+/g) ?? [1]).length;
};
const grade = (text) => {
  const s = text.split(/[.!?]+["')]*(?:\s|$)/).filter((x) => /[a-z]/i.test(x)).length || 1;
  const words = text.match(/[A-Za-z][A-Za-z'-]*/g) ?? [];
  if (!words.length) return 0;
  return 0.39 * (words.length / s) + 11.8 * (words.reduce((n, w) => n + syllables(w), 0) / words.length) - 15.59;
};

let worst = 0;
for (const p of paths) {
  const html = (await (await fetch(base + p)).text()).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const blocks = [...html.matchAll(/<(p|li|dd|dt|h1|h2|h3)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((m) => m[2].replace(/<[^>]+>/g, " ").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ").trim())
    .filter((t) => t.split(" ").length > 7 && !/\d{3}-\d{4}|, CA/.test(t));
  const g = grade(blocks.map((b) => (/[.!?]$/.test(b) ? b : `${b}.`)).join(" "));
  worst = Math.max(worst, g);
  console.log(`${g.toFixed(1).padStart(5)}  ${p}`);
  for (const b of blocks) { const x = grade(b); if (x > 9 && b.split(" ").length > 12) console.log(`         ${x.toFixed(1)}: ${b.slice(0, 170)}`); }
}
console.log(`Hardest page: grade ${worst.toFixed(1)}`);
process.exitCode = worst > 8 ? 1 : 0;
