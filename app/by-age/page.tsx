import type { Metadata } from "next";
import Link from "next/link";
import { Page, PageHead, PageReviewed } from "@/components/ui";

export const metadata: Metadata = {
  title: "California benefits by age",
  description: "Pick your age group to see the health, food and cash programs that fit, and who to call.",
};

const AGES = [
  ["Children and teens, under 19", "/by-age/kids-teens", "Children can get Medi-Cal with any immigration status."],
  ["Young adults, 19 to 25", "/by-age/young-adults", "Parent plans, Medi-Cal, and coverage for former foster youth."],
  ["Adults, 26 to 64", "/by-age/adults", "Medi-Cal, Covered California, and food and cash help."],
  ["65 and older", "/by-age/seniors", "Help to pay for Medicare, medicine and care at home."],
] as const;

export default function ByAgePage() {
  return (
    <Page>
      <PageHead title="Benefits by age"><p>Rules change at 19, 26 and 65. Pick the group that fits the person who needs help.</p></PageHead>
      <ul className="border-t border-line">
        {AGES.map(([t, h, d]) => (
          <li key={h} className="max-w-none border-b border-line py-5">
            <h2 className="text-2xl"><Link href={h} className="link">{t}</Link></h2>
            <p className="mt-1">{d}</p>
          </li>
        ))}
      </ul>
      <PageReviewed />
    </Page>
  );
}
