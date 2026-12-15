import type { Metadata } from "next";
import { Out, Page, PageHead, Section } from "@/components/ui";
import { COUNTIES } from "@/data/counties";
import { FACTS, formatDate, money, type Fact, type FactGroup } from "@/data/facts";
import { LOCAL_HELP } from "@/data/localHelp";

export const metadata: Metadata = {
  title: "Where our facts come from",
  description: "Every dollar amount, income limit, date and phone number on MediGuide.health, with the official page it came from and the day we checked it.",
};

function show(f: Fact<unknown>): string {
  const v = f.value;
  const dollars = f.unit.startsWith("dollars");
  const n = (x: number) => (dollars ? money(x) : x.toLocaleString("en-US"));
  if (v === null) return f.unit || f.note || "See the official page";
  if (Array.isArray(v)) {
    if (Array.isArray(v[0])) return (v as number[][]).map(([to, a, b]) => `up to ${to}%: ${a === b ? a : `${a} to ${b}`}%`).join("; ");
    return v.map((x) => (typeof x === "number" ? n(x) : String(x))).join(", ") + (dollars ? ` (${f.unit.replace("dollars ", "")})` : "");
  }
  if (typeof v === "number") return dollars ? `${n(v)} ${f.unit.replace(/^dollars\s?/, "")}` : `${n(v)} ${f.unit}`;
  const s = String(v);
  return /^\d{4}-\d\d-\d\d$/.test(s) ? formatDate(s) : s;
}

export default function SourcesPage() {
  const groups = new Map<FactGroup, Fact<unknown>[]>();
  for (const f of Object.values(FACTS) as Fact<unknown>[]) groups.set(f.group, [...(groups.get(f.group) ?? []), f]);
  return (
    <Page wide>
      <PageHead title="Where our facts come from">
        <p>This list is made from the same file the site reads, so what you see here is what the pages and quiz use.</p>
        <p>Some state websites block automatic checks. For those, we matched the number to the agency&apos;s own words in a search index. They are marked &quot;found by search.&quot; If one matters to you, open the link and read it there.</p>
      </PageHead>
      {[...groups].map(([g, list]) => (
        <Section key={g} title={g}>
          <ul className="space-y-5">
            {list.map((f) => (
              <li key={f.label} className="max-w-none border-b border-line pb-4">
                <p className="font-semibold">{f.label}</p>
                <p>{show(f)}</p>
                <p className="text-base text-muted">
                  <Out href={f.sourceUrl}>{f.sourceName}</Out>. Checked {formatDate(f.lastVerified)}{f.checked === "search" ? ", found by search" : ""}.
                </p>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section title="County offices and local places">
        <p>
          Phone numbers for all {COUNTIES.length} counties come from the <Out href={COUNTIES[0].sourceUrl}>state list of county offices</Out>.
          We also found the same number on the county&apos;s own site for {COUNTIES.filter((c) => c.confirmed).length} of them. Checked {formatDate(COUNTIES[0].lastVerified)}.
        </p>
        <p>Each office and clinic on the Sacramento and Yolo pages links to its own source. Checked {formatDate(LOCAL_HELP.sacramento.lastVerified)}.</p>
      </Section>
    </Page>
  );
}
