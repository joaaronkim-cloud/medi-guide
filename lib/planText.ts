/** Plain-text versions of a plan, for texting and email. No names, no income. */
import { cardText, deadlineText } from "@/data/programText";
import { money } from "@/data/facts";
import type { County } from "@/data/counties";
import type { Lang } from "./answers";
import type { Plan } from "./eligibility";

export function headline(plan: Plan, lang: Lang): string {
  const es = lang === "es";
  if (plan.total > 0) {
    const amount = money(plan.total);
    if (plan.upTo) return es ? `Podría recibir hasta unos ${amount} al mes en beneficios que todavía no tiene.` : `You may be eligible for up to about ${amount} a month in benefits you're not getting yet.`;
    return es ? `Podría recibir unos ${amount} al mes en beneficios que todavía no tiene.` : `You may be eligible for about ${amount} a month in benefits you're not getting yet.`;
  }
  const n = plan.results.length;
  return es ? `Encontramos ${n} ${n === 1 ? "cosa" : "cosas"} que vale la pena revisar.` : `We found ${n} ${n === 1 ? "thing" : "things"} worth checking.`;
}

/**
 * The cards that may go in a text, an email or on paper. The immigration card
 * only shows when someone answered that question, so it would give the answer away.
 */
export const shareable = (plan: Plan) => plan.results.filter((r) => r.id !== "immigration");

export function smsBody(plan: Plan, county: County, lang: Lang, url: string): string {
  const es = lang === "es";
  const steps = shareable(plan).slice(0, 3).map((r, i) => `${i + 1}. ${cardText(r, county, lang).short}`);
  return [es ? "Mi plan de MediGuide:" : "My MediGuide plan:", ...steps, es ? `Plan completo: ${url}` : `Full plan: ${url}`].join("\n");
}

export function emailBody(plan: Plan, county: County, lang: Lang, url: string): string {
  const es = lang === "es";
  const parts = [headline({ ...plan, results: shareable(plan) }, lang), ""];
  shareable(plan).forEach((r, i) => {
    const c = cardText(r, county, lang);
    const d = deadlineText(r, lang);
    parts.push(`${i + 1}. ${c.name}${d ? ` (${d})` : ""}`, `   ${c.next}`);
    if (c.phone) parts.push(`   ${es ? "Teléfono" : "Phone"}: ${c.phone}`);
    parts.push("");
  });
  parts.push(es ? `Abra su plan otra vez: ${url}` : `Open your plan again: ${url}`,
    es ? "Son estimaciones, no una decisión. MediGuide.health no es una agencia del gobierno." : "These are estimates, not a decision. MediGuide.health is not a government agency.");
  return parts.join("\n");
}

/** iOS and Android both accept "sms:?&body=". */
export const smsHref = (body: string) => `sms:?&body=${encodeURIComponent(body)}`;
export const mailHref = (subject: string, body: string) => `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
