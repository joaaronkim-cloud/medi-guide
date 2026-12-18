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
    <section id={id} className="divider mt-14 scroll-mt-24 pt-10">
      <h2 className="text-2xl sm:text-[1.75rem]">{title}</h2>
      <div className="mt-3 space-y-4">{children}</div>
    </section>
  );
}

export function Phone({ n, lead }: { n: string; lead?: string }) {
  return <a href={telHref(n)} className="link whitespace-nowrap">{lead ? `${lead} ${n}` : n}</a>;
}

/** A small arrow that marks a link to another website. */
export function OutIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 12 12" className="out-icon">
      <path d="M4.5 2.5h5v5M9.5 2.5 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const offSite = (href: string) => /^https?:\/\//.test(href);

export function Out({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return <a href={href} className="link" rel="noopener" aria-label={label}>{children}{offSite(href) ? <OutIcon /> : null}</a>;
}

export function Source({ k }: { k: FactKey }) {
  return <a href={FACTS[k].sourceUrl} className="link" rel="noopener">{FACTS[k].sourceName}{offSite(FACTS[k].sourceUrl) ? <OutIcon /> : null}</a>;
}

/** One checked date per page. Pass the facts the page uses. */
export function FactsChecked({ keys, date }: { keys?: FactKey[]; date?: string }) {
  return (
    <p className="divider mt-16 pt-5 text-base text-muted">
      Facts on this page last checked: {formatDate(date ?? lastChecked(keys))}.{" "}
      <Link href="/sources" className="link">See every source</Link>
    </p>
  );
}

/**
 * The "page last reviewed" line, for pages without their own FactsChecked line.
 * Same words and same date as the footer, from the same place.
 */
export function PageReviewed() {
  return (
    <p className="divider mt-16 pt-5 text-base text-muted">
      <span className="num">Facts last checked: {formatDate(lastChecked())}.</span>{" "}
      <Link href="/sources" className="link">Where our facts come from</Link>
    </p>
  );
}

export function Bullets({ items }: { items: ReactNode[] }) {
  return <ul className="list">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
}
