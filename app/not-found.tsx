import type { Metadata } from "next";
import Link from "next/link";
import { TelText } from "@/components/TelText";

export const metadata: Metadata = {
  title: "Page Not Found | MediGuide.health",
  description:
    "That page could not be found. Use these links to find California health benefits information.",
  robots: { index: false, follow: true },
};

const destinations = [
  {
    href: "/find-my-benefits",
    label: "Find My Benefits",
    blurb: "Four quick questions. See the programs most likely to help you.",
  },
  {
    href: "/by-age",
    label: "By Age",
    blurb: "Coverage options for kids, young adults, adults, and seniors.",
  },
  {
    href: "/by-situation",
    label: "By Situation",
    blurb: "Pregnancy, job loss, disability, immigration status, and more.",
  },
  {
    href: "/hidden-benefits",
    label: "Hidden Benefits",
    blurb: "Dental, vision, free rides, food help, and other missed benefits.",
  },
  {
    href: "/help",
    label: "Help and How to Apply",
    blurb: "Step-by-step guides and free places to get real help.",
  },
  {
    href: "/contact",
    label: "Contact",
    blurb: "Report an error or tell us what you could not find.",
  },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(214,236,255,0.55),_transparent_34%),linear-gradient(180deg,_#f9fcff_0%,_#f7fbf8_52%,_#fffaf2_100%)]">
      <main className="mx-auto max-w-5xl px-6 py-8 sm:px-8 sm:py-12">
        <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-card sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
            Page not found
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            We can&apos;t find that page
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
            The page may have been moved or renamed, or the link you followed may be out of
            date. Nothing is wrong on your end, and none of your information was affected.
          </p>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-slate-700">
            Here is where most people go next.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/find-my-benefits"
              className="focus-ring inline-flex rounded-full bg-brand-700 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-900"
            >
              Find My Benefits &rarr;
            </Link>
            <Link
              href="/"
              className="focus-ring inline-flex rounded-full border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Homepage
            </Link>
          </div>
        </div>

        <nav aria-label="Other pages on this site" className="mt-6 grid gap-4 sm:grid-cols-2">
          {destinations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring block rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-card transition hover:border-brand-500"
            >
              <p className="text-lg font-semibold text-ink">{item.label}</p>
              <p className="mt-2 text-base leading-7 text-slate-600">{item.blurb}</p>
            </Link>
          ))}
        </nav>

        <div className="mt-6 rounded-[1.5rem] border border-brand-100 bg-brand-50 p-5 sm:p-6">
          <p className="text-base font-semibold text-ink">Would you rather talk to someone?</p>
          <p className="mt-2 text-base leading-7 text-slate-700">
            <TelText text="Call Covered California at 1-800-300-1506 or BenefitsCal at 1-877-847-3663 — both offer free enrollment help in English and Spanish." />
          </p>
        </div>
      </main>
    </div>
  );
}
