import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { factKeys, ProgramCard, ProgramTable } from "@/components/Programs";
import { FactsChecked, Page, PageHead } from "@/components/ui";
import type { ProgramKey } from "@/data/programs";

export const metadata: Metadata = {
  title: "California benefits by situation",
  description: "Help for pregnancy, job loss, disability, immigrant families, veterans, people without housing, recovery, safety and tribal members in California.",
};

const SITUATIONS: { id: string; title: string; start: string; keys: ProgramKey[] }[] = [
  { id: "pregnant", title: "Pregnant or just had a baby", start: "Get care started first. Paperwork can catch up later.", keys: ["medi-cal-pregnancy", "wic", "newborn", "calworks"] },
  { id: "job-loss", title: "Lost a job or health coverage", start: "Check Medi-Cal first, since your income is lower now. If you make too much, you have a short window to sign up with Covered California.", keys: ["medi-cal", "lost-coverage", "calfresh", "cobra"] },
  { id: "disability", title: "Living with a disability", start: "If daily tasks are hard, ask about IHSS the same day you ask about Medi-Cal.", keys: ["medi-cal-65", "ihss", "ssi", "regional-center", "rides"] },
  { id: "immigration", title: "Immigrant and mixed-status families", start: "Rules changed in 2026 and change again in 2027. Read this part before you apply for or drop anything.", keys: ["public-charge", "kids-any-status", "undocumented-adults", "immigrant-covered-ca"] },
  { id: "veteran", title: "Veterans", start: "VA care and Medi-Cal can work side by side.", keys: ["va", "calvet", "medi-cal"] },
  { id: "homelessness", title: "No stable place to live", start: "You do not need an address to get help. If you need a bed tonight, call 2-1-1 first.", keys: ["two-one-one", "no-address", "calfresh", "general-assistance", "care-manager"] },
  { id: "recovery", title: "In recovery, or looking for treatment", start: "You can call the treatment line today, even if you are not sure you are ready.", keys: ["treatment", "medi-cal", "mental-health"] },
  { id: "domestic-violence", title: "Leaving an unsafe home", start: "If you are in danger right now, call 9-1-1. If someone may check this phone, close this page when you are done.", keys: ["dv-hotline", "safe-home", "calworks", "no-address"] },
  { id: "tribal", title: "California tribal members", start: "Your tribal clinic is a good first call. Many of them can help with the other programs too.", keys: ["tribal-health", "tribal-covered-ca", "medi-cal"] },
];

const ALL = [...new Set(SITUATIONS.flatMap((s) => s.keys))];

export default function BySituationPage() {
  return (
    <Page>
      <PageHead title="Start from what is going on">
        <p>Pick the one closest to your life right now. Each list starts with what I would do first.</p>
      </PageHead>
      <nav aria-label="Situations on this page" className="print:hidden">
        <ul className="grid sm:grid-cols-2">
          {SITUATIONS.map((s) => <li key={s.id}><a href={`#${s.id}`} className="link inline-flex min-h-11 items-center">{s.title}</a></li>)}
        </ul>
      </nav>
      {SITUATIONS.map((s) => (
        <section key={s.id} id={s.id} className="mt-12 scroll-mt-20 border-t border-line pt-8">
          <h2 className="text-[1.75rem]">{s.title}</h2>
          <p className="mt-3 text-xl">{s.start}</p>
          <div className="mt-5 space-y-6">{s.keys.map((k) => <ProgramCard key={k} k={k} />)}</div>
          {s.id === "homelessness" ? <p className="mt-5">Offices and free clinics are listed for <Link href="/county/sacramento" className="link">Sacramento</Link> and <Link href="/county/yolo" className="link">Yolo</Link> counties.</p> : null}
        </section>
      ))}
      <section className="mt-14 border-t border-line pt-8">
        <h2 className="text-[1.75rem]">The short list</h2>
        <div className="mt-4 space-y-5"><ProgramTable keys={ALL} /><PrintButton /></div>
      </section>
      <FactsChecked keys={factKeys(ALL)} />
    </Page>
  );
}
