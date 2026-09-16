/**
 * lib/analytics.ts
 *
 * One typed entry point for quiz funnel events, fanning out to both sinks.
 *
 * PRIVACY — this is the load-bearing rule of this module:
 * only the user's POSITION in the quiz is ever sent (which step, which
 * language). Never an answer value. The quiz answers include "immigration",
 * "homelessness", "disability", and income bands, and the quiz screen itself
 * promises "nothing is saved, stored, or shared". Sending an answer value to
 * a third-party endpoint would break that promise and create a record about
 * the exact people this site exists to protect. The types below make an
 * answer value unrepresentable rather than merely discouraged.
 *
 * Both sinks are best-effort. Analytics must never throw into the quiz.
 */

import { track } from "@vercel/analytics";
import { sendGAEvent } from "@next/third-parties/google";

/** Vercel rejects nested objects; only these primitives are allowed. */
type PropertyValue = string | number | boolean | null;

/** Stable, human-readable step names so the dashboard reads clearly later. */
export type QuizStep = "1-age" | "2-situation" | "3-need" | "4-income";

export type QuizLanguage = "en" | "es";

/**
 * The event contract. `undefined` means the event carries no properties.
 *
 * Vercel's Pro plan allows at most TWO custom properties per event (Hobby
 * allows none at all), so every entry here stays within two. That ceiling is
 * enforced at build time by the assertion below.
 */
type EventProperties = {
  quiz_started: undefined;
  quiz_step_completed: { step: QuizStep };
  quiz_back: { step: QuizStep };
  quiz_completed: undefined;
  quiz_language_switched: { language: QuizLanguage };
};

export type QuizEvent = keyof EventProperties;

// ── Build-time property-budget guard ─────────────────────────────────────────
// Every property name an event may use has to be listed here. The list holds
// exactly two names, so an event whose keys are drawn from it can never carry
// more than two properties — that is the Vercel Pro ceiling, enforced by the
// compiler instead of by memory. Widening this union past two names is a
// deliberate act that has to happen here, in front of this comment.
type PropertyName = "step" | "language";

// Fails to compile if any event above uses a property name not listed in
// PropertyName, so the cap is caught by `npm run build`.
type AssertAll<T extends Record<QuizEvent, true>> = T;
type _AssertPropertyBudget = AssertAll<{
  [E in QuizEvent]: EventProperties[E] extends undefined
    ? true
    : keyof EventProperties[E] extends PropertyName
      ? true
      : "Unknown property name — see PropertyName above";
}>;

// ─────────────────────────────────────────────────────────────────────────────

const MAX_PROPERTY_LENGTH = 255;

function sanitize(properties: Record<string, PropertyValue>): Record<string, PropertyValue> {
  const result: Record<string, PropertyValue> = {};
  for (const [key, value] of Object.entries(properties)) {
    result[key] =
      typeof value === "string" && value.length > MAX_PROPERTY_LENGTH
        ? value.slice(0, MAX_PROPERTY_LENGTH)
        : value;
  }
  return result;
}

/**
 * Record one quiz funnel event.
 *
 * Events with no properties take a single argument; events that declare
 * properties require them, with the exact shape above. Passing an answer
 * value is a type error, not a judgement call.
 */
export function trackQuizEvent<E extends QuizEvent>(
  ...args: EventProperties[E] extends undefined
    ? [event: E]
    : [event: E, properties: EventProperties[E]]
): void {
  try {
    const [event, properties] = args as [E, Record<string, PropertyValue> | undefined];
    const payload = properties ? sanitize(properties) : undefined;

    // Vercel Web Analytics. On the Hobby plan custom events are not supported
    // and this is silently dropped server-side; it starts working on Pro with
    // no code change.
    track(event, payload);

    // GA4 via gtag. Guarded: sendGAEvent console.warns on every call when the
    // GoogleAnalytics component was never mounted, which is the case whenever
    // NEXT_PUBLIC_GA_ID is unset.
    if (process.env.NEXT_PUBLIC_GA_ID) {
      sendGAEvent("event", event, payload ?? {});
    }
  } catch {
    // Swallow. A broken analytics call must never take the quiz down.
  }
}
