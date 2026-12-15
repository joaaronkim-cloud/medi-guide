"use client";

import { Analytics } from "@vercel/analytics/react";
import { cleanAnalyticsUrl } from "@/lib/analytics";

/** Vercel Web Analytics: no cookies, totals only. The plan link is cut off first. */
export function SiteAnalytics({ sites }: { sites: string[] }) {
  return <Analytics beforeSend={(event) => ({ ...event, url: cleanAnalyticsUrl(event.url, sites) })} />;
}
