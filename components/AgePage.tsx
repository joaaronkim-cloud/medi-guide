import Link from "next/link";
import type { ProgramKey } from "@/data/programs";
import { PrintButton } from "./PrintButton";
import { factKeys, ProgramCard, ProgramTable } from "./Programs";
import { FactsChecked, Page, PageHead, Section } from "./ui";

const AGES = [
  ["Children and teens", "/by-age/kids-teens"],
  ["Young adults", "/by-age/young-adults"],
  ["Adults", "/by-age/adults"],
  ["65 and older", "/by-age/seniors"],
] as const;

export function AgePage({ title, intro, keys, here, children }: { title: string; intro: string; keys: ProgramKey[]; here: string; children?: React.ReactNode }) {
  return (
    <Page>
      <PageHead title={title}>
        <p>{intro}</p>
        <p className="print:hidden"><Link href="/find-my-benefits" className="btn-primary">Check my benefits</Link></p>
      </PageHead>
      {children}
      <div className="space-y-7">{keys.map((k) => <ProgramCard key={k} k={k} level={2} />)}</div>
      <Section title="The short list">
        <ProgramTable keys={keys} />
        <PrintButton />
      </Section>
      <nav aria-label="Other ages" className="mt-10 print:hidden">
        <h2 className="text-xl">Other ages</h2>
        <ul className="mt-2">
          {AGES.filter(([, h]) => h !== here).map(([l, h]) => <li key={h}><Link href={h} className="link inline-flex min-h-11 items-center">{l}</Link></li>)}
        </ul>
      </nav>
      <FactsChecked keys={factKeys(keys)} />
    </Page>
  );
}
