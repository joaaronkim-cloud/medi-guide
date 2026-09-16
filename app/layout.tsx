import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GlobalFooter } from "@/components/GlobalFooter";
import { GlobalNav } from "@/components/GlobalNav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

/**
 * Absolute origin for OG image URLs. Required — without a metadataBase Next
 * emits relative image URLs and every scraper fails.
 *
 * Production always resolves to the real domain. Preview deploys resolve to
 * their own origin instead, because a preview that advertised
 * mediguide.health/opengraph-image would point scrapers at the production
 * image and make the card impossible to check before merging.
 */
const siteOrigin =
  process.env.VERCEL_ENV === "production" || !process.env.VERCEL_URL
    ? "https://mediguide.health"
    : `https://${process.env.VERCEL_URL}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "MediGuide.health",
  description: "A simple California healthcare benefits guide for Medi-Cal, Medicare, and related options.",
  // Deliberately no openGraph/twitter title, description, or url here: those
  // fields are inherited by every route, which would make each page advertise
  // the homepage's copy and point og:url back at the homepage. Left unset,
  // Next falls back to each page's own title and description, and scrapers
  // use the URL they actually fetched.
  openGraph: {
    type: "website",
    siteName: "MediGuide.health",
    locale: "en_US",
    alternateLocale: "es_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: { url: "/favicon.ico", type: "image/x-icon" },
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <GlobalNav />
          <div className="flex-1">{children}</div>
          <GlobalFooter />
        </div>
        {/* Vercel Web Analytics — free, no cookies, auto-enabled on Vercel */}
        <Analytics />
        {/* Google Analytics 4 — add GA_MEASUREMENT_ID to Vercel env vars to activate */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
