import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { factKeys, ProgramCard, ProgramTable } from "@/components/Programs";
import { FactsChecked, Page, PageHead, Section } from "@/components/ui";
import type { ProgramKey } from "@/data/programs";

export const metadata: Metadata = {
  title: "Benefits people miss in California",
  description: "Medicare premiums the state can pay, free rides to the doctor, dental, glasses, paid help at home, food money and more. Who can get each one and who to call.",
};

/** The anchor names are linked from other sites. Keep them. */
const LIST: [anchor: string, key: ProgramKey][] = [
  ["medicare-savings", "medicare-savings"],
  ["calfresh", "calfresh"],
  ["ihss", "ihss"],
  ["extra-help", "extra-help"],
  ["dental-vision", "dental"],
  ["medi-cal-vision", "vision"],
  ["nemt", "rides"],
  ["wic", "wic"],
  ["mental-health", "mental-health"],
  ["prescription", "prescription"],
];
const KEYS = LIST.map(([, k]) => k);

export default function HiddenBenefitsPage() {
  return (
    <Page>
      <PageHead title="What people usually miss">
        <p>Some of these come with coverage you may already have. No one calls to tell you about them. You have to ask, so each one ends with who to ask.</p>
        <p className="print:hidden"><Link href="/find-my-benefits" className="btn-primary">Check which ones fit me</Link></p>
      </PageHead>
      <div className="space-y-7">{LIST.map(([id, k]) => <ProgramCard key={id} id={id} k={k} level={2} />)}</div>
      <Section title="The short list">
        <ProgramTable keys={KEYS} />
        <PrintButton />
      </Section>
      <FactsChecked keys={factKeys(KEYS)} />
    </Page>
  );
}
