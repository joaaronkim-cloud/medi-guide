/**
 * lib/analytics.ts
 *
 * One typed entry point for quiz funnel events. Vercel Web Analytics only:
 * no cookies, no ads, no third-party scripts.
 *
 * PRIVACY, the main rule of this module: only the person's POSITION in the
 * quiz is ever sent (which step, which language). Never an answer. The types
 * below make an answer value impossible to pass, not just discouraged.
 */
import { track } from "@vercel/analytics";

export type QuizStep = "1-county" | "2-age" | "3-household" | "4-income" | "5-have" | "6-situation" | "7-immigration";
export type QuizLanguage = "en" | "es";

type EventProperties = {
  quiz_started: undefined;
  quiz_step_completed: { step: QuizStep };
  quiz_back: { step: QuizStep };
  quiz_completed: undefined;
  quiz_language_switched: { language: QuizLanguage };
  plan_saved: undefined;
  plan_texted: undefined;
  plan_printed: undefined;
  plan_emailed: undefined;
};

export type QuizEvent = keyof EventProperties;

export function trackQuizEvent<E extends QuizEvent>(
  ...args: EventProperties[E] extends undefined ? [event: E] : [event: E, properties: EventProperties[E]]
): void {
  try {
    const [event, properties] = args as [E, Record<string, string> | undefined];
    track(event, properties);
  } catch {
    // A broken analytics call must never take the quiz down.
  }
}

/**
 * Cleans a page address before it is counted. The hash can hold a saved plan,
 * so it is always removed. A clinic visit is counted as /start/<site>.
 */
export function cleanAnalyticsUrl(raw: string, knownSites: readonly string[]): string {
  try {
    const url = new URL(raw);
    const site = url.searchParams.get("site");
    if (url.pathname === "/start" && site && knownSites.includes(site)) url.pathname = `/start/${site}`;
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return raw.split(/[?#]/)[0];
  }
}
