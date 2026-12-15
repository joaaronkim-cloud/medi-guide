/**
 * lib/sms.ts
 *
 * Optional texting through Twilio. Everything here does nothing until the
 * environment variables exist. Nothing in this file logs or stores anything.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export const smsReady = () =>
  Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_FROM_NUMBER);

export const screenerReady = () => smsReady() && process.env.ENABLE_SMS_SCREENER === "true";

/** US numbers only. Returns +1XXXXXXXXXX or null. */
export function normalizePhone(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 25) return null;
  const d = raw.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(d) ? `+1${d}` : null;
}

export async function sendSms(to: string, body: string): Promise<boolean> {
  const sid = process.env.TWILIO_ACCOUNT_SID!;
  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`, {
    method: "POST",
    headers: {
      authorization: `Basic ${Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64")}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ To: to, From: process.env.TWILIO_FROM_NUMBER!, Body: body }),
  });
  return res.ok;
}

const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/** Twilio signs the public address plus every field, sorted by name. */
export function validTwilioSignature(token: string, url: string, params: Record<string, string>, signature: string | null): boolean {
  if (!signature) return false;
  const data = Object.keys(params).sort().reduce((s, k) => s + k + params[k], url);
  return same(createHmac("sha1", token).update(data).digest("base64"), signature);
}

const sign = (key: string, text: string) => createHmac("sha256", `${key}:screener`).update(text).digest("base64url");

/** Screener progress lives in a signed cookie that Twilio sends back. We keep nothing. */
export const sealState = (key: string, state: unknown) => {
  const body = Buffer.from(JSON.stringify(state)).toString("base64url");
  return `${body}.${sign(key, body)}`;
};
export function openState<T>(key: string, token: string | undefined): T | null {
  const [body, sig] = (token ?? "").split(".");
  if (!body || !sig || !same(sign(key, body), sig)) return null;
  try { return JSON.parse(Buffer.from(body, "base64url").toString()) as T; } catch { return null; }
}
