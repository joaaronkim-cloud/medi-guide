import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { Qr } from "@/components/Qr";
import { PRINT_DOCS, type DocBlock, type PrintDoc } from "@/data/printDocs";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PRINT_DOCS).map((doc) => ({ doc }));
type Props = { params: Promise<{ doc: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = PRINT_DOCS[(await params).doc];
  return d ? { title: `${d.title} (${d.lang === "es" ? "para imprimir" : "to print"})`, description: d.lead } : {};
}

function Block({ b }: { b: DocBlock }) {
  return (
    <section className="mt-4 break-inside-avoid">
      {b.h ? <h2 className="text-[1.3em]">{b.h}</h2> : null}
      {b.p ? <p className="mt-1">{b.p}</p> : null}
      {b.list ? (
        <ul className={b.check ? "mt-1 space-y-1.5" : "mt-1 list-disc space-y-1 pl-6"}>
          {b.list.map((x) => (
            <li key={x} className={b.check ? "flex gap-3" : ""}>
              {b.check ? <span aria-hidden className="mt-[0.15em] h-[1.1em] w-[1.1em] shrink-0 border-2 border-black" /> : null}
              <span>{x}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function Card({ d }: { d: PrintDoc }) {
  return (
    <div className="break-inside-avoid border border-dashed border-black p-4 text-[10.5pt] leading-snug">
      <div className="flex justify-between gap-3">
        <div><h2 className="text-[14pt]">{d.title}</h2><p className="font-semibold">{d.lead}</p></div>
        <Qr value={SITE + d.qr} label={d.qrText} className="h-[0.85in] w-[0.85in] shrink-0" />
      </div>
      {d.blocks.map((b, i) => <Block key={i} b={b} />)}
      <p className="mt-3 font-semibold">{d.foot}</p>
      <p>{d.qrText}</p>
    </div>
  );
}

export default async function PrintDocPage({ params }: Props) {
  const { doc } = await params;
  const d = PRINT_DOCS[doc];
  if (!d) notFound();
  const other = doc.endsWith("-es") ? doc.slice(0, -3) : `${doc}-es`;
  return (
    <main id="main" data-print-sheet="" lang={d.lang} className="mx-auto max-w-[8.5in] px-5 py-8 print:p-0">
      <div className="mb-6 flex flex-wrap items-center gap-4 print:hidden">
        <PrintButton label={d.lang === "es" ? "Imprimir" : "Print"} />
        {PRINT_DOCS[other] ? <Link className="link" href={`/partners/print/${other}`} lang={PRINT_DOCS[other].lang}>{PRINT_DOCS[other].lang === "es" ? "Versión en español" : "English version"}</Link> : null}
        <Link className="link" href="/partners">{d.lang === "es" ? "Todas las hojas (en inglés)" : "All handouts"}</Link>
      </div>
      {d.cards ? (
        <>
          <h1 className="sr-only">{d.title}</h1>
          <div className="grid gap-4 sm:grid-cols-2 print:grid-cols-2">{[0, 1, 2, 3].map((i) => <Card key={i} d={d} />)}</div>
        </>
      ) : d.big ? (
        <article className="border border-line bg-white p-8 text-center text-[18pt] leading-snug text-black print:border-0 print:p-0">
          <h1 className="text-[34pt] sm:text-[38pt]">{d.title}</h1>
          <p className="mx-auto mt-3 text-[24pt] font-semibold">{d.lead}</p>
          <Qr value={SITE + d.qr} label={d.qrText} className="mx-auto mt-4 w-full max-w-[3.1in]" />
          <p className="mx-auto mt-2 font-semibold">{d.qrText}</p>
          <div className="mx-auto mt-3 inline-block text-left">{d.blocks.map((b, i) => <Block key={i} b={b} />)}</div>
          <p className="mx-auto mt-5 text-[10pt]">{d.foot}</p>
        </article>
      ) : (
        <article className="border border-line bg-white p-8 text-[13pt] leading-snug text-black print:border-0 print:p-0">
          <div className="flex items-start justify-between gap-6 border-b-4 border-black pb-3">
            <div><h1 className="text-[26pt]">{d.title}</h1><p className="mt-2 text-[15pt]">{d.lead}</p></div>
            <div className="w-[1.4in] shrink-0 text-center text-[9.5pt]"><Qr value={SITE + d.qr} label={d.qrText} className="w-full" />{d.qrText}</div>
          </div>
          {d.blocks.map((b, i) => <Block key={i} b={b} />)}
          <p className="mt-5 border-t border-black pt-2 text-[10pt]">{d.foot}</p>
        </article>
      )}
    </main>
  );
}
