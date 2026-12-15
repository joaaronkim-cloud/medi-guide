import type { Metadata } from "next";
import Link from "next/link";
import { FactsChecked, Page, PageHead, Phone } from "@/components/ui";
import { COUNTIES } from "@/data/counties";

export const metadata: Metadata = {
  title: "Find your county benefits office in California",
  description: "Phone numbers and websites for all 58 California county offices that take Medi-Cal, CalFresh and CalWORKs applications.",
};

export default function CountiesPage() {
  return (
    <Page wide>
      <PageHead title="Find help in your county">
        <p>Your county runs Medi-Cal, CalFresh and cash aid. This is the office to call to apply, renew, or fix a problem.</p>
        <p>We have office hours and free clinics for <Link href="/county/sacramento" className="link">Sacramento</Link> and <Link href="/county/yolo" className="link">Yolo</Link>.</p>
      </PageHead>
      <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
        {COUNTIES.map((c) => (
          <li key={c.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-line py-3">
            <Link href={`/county/${c.slug}`} className="link font-semibold">{c.name}</Link>
            <Phone n={c.phone} />
          </li>
        ))}
      </ul>
      <FactsChecked date={COUNTIES[0].lastVerified} />
    </Page>
  );
}
