/**
 * Texts a saved plan to one phone. Off (404) until Twilio is set up.
 * The message is built here from the plan code, so this can never be used to
 * send someone else's words. The phone number is not logged or kept.
 */
import { getCounty } from "@/data/counties";
import { getPartner } from "@/data/partners";
import { decodePlan, planUrl } from "@/lib/answers";
import { buildPlan } from "@/lib/eligibility";
import { smsBody } from "@/lib/planText";
import { normalizePhone, sendSms, smsReady } from "@/lib/sms";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_VISITOR = 5;
const MAX_TOTAL = 200;
/** In memory only, and cleared every hour. Holds connection counts, not phone numbers. */
const seen = new Map<string, number>();
let resetAt = 0;
let total = 0;

function allowed(key: string): boolean {
  const now = Date.now();
  if (now > resetAt) { seen.clear(); total = 0; resetAt = now + WINDOW_MS; }
  const n = (seen.get(key) ?? 0) + 1;
  seen.set(key, n);
  total += 1;
  return n <= MAX_PER_VISITOR && total <= MAX_TOTAL;
}

const reply = (status: number) => new Response(null, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  if (!smsReady()) return reply(404);
  const origin = new URL(req.url).origin;
  if (req.headers.get("origin") !== origin) return reply(403);
  if (!allowed(req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown")) return reply(429);

  const data = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const phone = normalizePhone(data?.phone);
  const answers = typeof data?.plan === "string" ? decodePlan(data.plan) : null;
  if (!phone || !answers) return reply(400);
  const lang = data?.lang === "es" ? "es" : "en";
  const site = typeof data?.site === "string" ? getPartner(data.site) : undefined;
  const body = smsBody(buildPlan(answers), getCounty(answers.county)!, lang, planUrl(origin, answers, lang, site?.slug));
  try {
    return reply((await sendSms(phone, body)) ? 204 : 502);
  } catch {
    return reply(502);
  }
}
