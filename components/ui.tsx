/** Small shared pieces used on every page. */
import Link from "next/link";
import type { ReactNode } from "react";
import { FACTS, formatDate, lastChecked, type FactKey } from "@/data/facts";
import { telHref } from "@/lib/phone";

export function Page({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <main id="main" className={`mx-auto w-full px-5 pb-20 pt-8 sm:px-8 sm:pt-12 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>{children}</main>;
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-10">
      <h1 className="text-[2rem] sm:text-[2.6rem]">{title}</h1>
      {children ? <div className="mt-4 space-y-3 text-lg sm:text-xl">{children}</div> : null}
    </header>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-24 border-t border-line pt-8">
      <h2 className="text-2xl sm:text-[1.75rem]">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function Phone({ n, lead }: { n: string; lead?: string }) {
  return <a href={telHref(n)} className="link whitespace-nowrap">{lead ? `${lead} ${n}` : n}</a>;
}

export function Out({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="link" rel="noopener">{children}</a>;
}

export function Source({ k }: { k: FactKey }) {
  return <a href={FACTS[k].sourceUrl} className="link" rel="noopener">{FACTS[k].sourceName}</a>;
}

/** One checked date per page. Pass the facts the page uses. */
export function FactsChecked({ keys, date }: { keys?: FactKey[]; date?: string }) {
  return (
    <p className="mt-14 border-t border-line pt-5 text-base text-muted">
      Facts on this page last checked: {formatDate(date ?? lastChecked(keys))}.{" "}
      <Link href="/sources" className="link">See every source</Link>
    </p>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return <ul className="list">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}
