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

const SHARE_TITLE = "Find the California health benefits you qualify for";
const SHARE_DESCRIPTION =
  "A free, plain-English guide to Medi-Cal, Covered California, Medicare, and more. Four questions, about two minutes. No account, nothing saved.";

export const metadata: Metadata = {
  // Required: without this Next emits relative OG image URLs and scrapers fail.
  metadataBase: new URL("https://mediguide.health"),
  title: "MediGuide.health",
  description: "A simple California healthcare benefits guide for Medi-Cal, Medicare, and related options.",
  openGraph: {
    type: "website",
    siteName: "MediGuide.health",
    locale: "en_US",
    alternateLocale: "es_US",
    url: "/",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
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
