/**
 * Optional text-message screener for phones without internet. Five questions,
 * one reply each. Off (404) unless Twilio is set up AND ENABLE_SMS_SCREENER=true.
 * Progress is kept in a signed cookie Twilio returns to us, for four hours at
 * most. Nothing is logged or stored.
 */
import { COUNTIES } from "@/data/counties";
import { getCounty } from "@/data/counties";
import { planUrl, type Answers } from "@/lib/answers";
import { buildPlan } from "@/lib/eligibility";
import { headline, smsBody } from "@/lib/planText";
import { advance, QUESTIONS, type ScreenerState } from "@/lib/screener";
import { openState, screenerReady, sealState, validTwilioSignature } from "@/lib/sms";

const COOKIE = "mg_sms";
const xml = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

function twiml(message: string | null, cookie?: string) {
  const headers = new Headers({ "content-type": "text/xml; charset=utf-8", "cache-control": "no-store" });
  headers.set("set-cookie", cookie ? `${COOKIE}=${cookie}; Path=/api/sms; HttpOnly; Secure` : `${COOKIE}=; Path=/api/sms; Max-Age=0`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><Response>${message ? `<Message>${xml(message)}</Message>` : ""}</Response>`, { headers });
}

export async function POST(req: Request) {
  if (!screenerReady()) return new Response(null, { status: 404 });
  const key = process.env.TWILIO_AUTH_TOKEN!;
  const params = Object.fromEntries([...(await req.formData()).entries()].map(([k, v]) => [k, String(v)]));
  const self = new URL(req.url);
  const publicUrl = process.env.SMS_WEBHOOK_URL ?? `${self.origin}/api/sms`;
  if (!validTwilioSignature(key, publicUrl, params, req.headers.get("x-twilio-signature"))) return new Response(null, { status: 403 });

  const text = (params.Body ?? "").trim();
  // Twilio handles STOP itself. Stay quiet.
  if (/^(stop|stopall|unsubscribe|cancel|end|quit)$/i.test(text)) return twiml(null);
  if (/^(help|info|ayuda)$/i.test(text)) return twiml("MediGuide: free California benefits check. Text START to begin, STOP to end. For help from a person call 2-1-1.");

  const raw = req.headers.get("cookie")?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const state = openState<ScreenerState>(key, raw);
  if (!state || /^(start|begin|hi|hello)$/i.test(text)) {
    return twiml(`MediGuide: 5 quick questions to find benefits. No names. We keep nothing. Reply STOP any time.\n\n${QUESTIONS[0]}`, sealState(key, { step: 0 }));
  }
  const next = advance(state, text, COUNTIES);
  if (next.error) return twiml(next.error, sealState(key, state));
  if (!next.answers) return twiml(QUESTIONS[next.state.step], sealState(key, next.state));
  const answers: Answers = next.answers;
  const plan = buildPlan(answers);
  return twiml(`${headline(plan, "en")} This is an estimate.\n\n${smsBody(plan, getCounty(answers.county)!, "en", planUrl(new URL(publicUrl).origin, answers, "en"))}`);
}
