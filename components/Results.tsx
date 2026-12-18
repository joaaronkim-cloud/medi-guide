"use client";

import Link from "next/link";
import { useLayoutEffect, type ReactNode, type RefObject } from "react";
import { getCounty, type County } from "@/data/counties";
import { FACTS, money } from "@/data/facts";
import { LOCAL_HELP } from "@/data/localHelp";
import type { PartnerSite } from "@/data/partners";
import { cardText, deadlineText, reasonText } from "@/data/programText";
import { QUIZ_TEXT } from "@/data/quizText";
import { planUrl, type Answers, type Lang } from "@/lib/answers";
import { buildPlan, type Result } from "@/lib/eligibility";
import { telHref } from "@/lib/phone";
import { headline } from "@/lib/planText";
import { ActionBar } from "./ActionBar";
import { PrintPlan } from "./PrintPlan";
import { TelText } from "./TelText";

type Props = {
  answers: Answers; reopened: boolean; lang: Lang; site?: PartnerSite; smsEnabled: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>; langButton: ReactNode; onChange: () => void; onRestart: () => void;
};

function Card({ r, n, county, size, lang }: { r: Result; n: number; county: County; size: number; lang: Lang }) {
  const t = QUIZ_TEXT[lang].r;
  const c = cardText(r, county, lang);
  const due = deadlineText(r, lang);
  const office = c.countyOffice ? LOCAL_HELP[county.slug]?.offices[0] : undefined;
  const fact = FACTS[c.source];
  return (
    <li className="sheet max-w-none">
      <article aria-labelledby={`r-${r.id}`}>
        {due ? <p className="mb-3"><span className="due">{due}</span></p> : null}
        <h2 id={`r-${r.id}`} className="text-2xl"><span className="text-muted">{n}.</span> {c.name}</h2>
        <p className="mt-2">{c.gives}</p>
        {r.estimate ? (
          <p className="num mt-3 text-xl font-semibold text-teal">{t.estimate} {r.estimate.upTo ? t.upTo : t.about} {money(r.estimate.monthly)} {t.month}</p>
        ) : c.valueLabel ? <p className="num mt-3 text-lg font-semibold text-teal">{c.valueLabel}</p> : null}
        {r.reasons.length ? (
          <>
            <h3 className="mt-4 font-sans text-lg">{t.why}</h3>
            <ul className="list mt-1">{r.reasons.map((x) => <li key={x}>{reasonText(x, r, size, lang)}</li>)}</ul>
          </>
        ) : null}
        {c.notes?.map((x) => <p key={x} className="mt-3">{x}</p>)}
        <p className="mt-4 text-base text-muted">{t.sourceLine} <a className="link" href={fact.sourceUrl} rel="noopener">{fact.sourceName}</a></p>
        <div className="slip">
          <h3 className="font-sans text-lg font-semibold">{t.doNext}</h3>
          <p className="mt-1 text-xl font-medium leading-snug">{c.next}</p>
          {c.phone ? (
            <p className="mt-4">
              <a href={telHref(c.phone)} className="btn-primary w-full sm:w-auto">{t.call} {c.phone}</a>
              <span className="mt-1.5 block text-base">{c.phoneLabel}</span>
            </p>
          ) : null}
          {c.web ? <p className="mt-3">{t.website} <a className="link" href={c.web.href} rel="noopener">{c.web.label}</a></p> : null}
          {c.countyOffice ? (
            <p className="mt-3">
              {office ? <><strong>{t.office}:</strong> {office.address}{lang === "en" && office.hours ? `. ${office.hours}` : ""}<br /></> : null}
              <Link className="link" href={`/county/${county.slug}`}>{t.officeMore} {t.county(county.name)}</Link>
            </p>
          ) : null}
          {c.more ? <p className="mt-3"><Link className="link" href={c.more.href}>{c.more.label}</Link></p> : null}
          {c.bring ? (
            <details className="mt-3">
              <summary className="focus-ring min-h-11 py-2 font-semibold text-teal">{t.bring}</summary>
              <ul className="list mt-1">{c.bring.map((b) => <li key={b}>{b}</li>)}</ul>
            </details>
          ) : null}
        </div>
      </article>
    </li>
  );
}

export function Results({ answers, reopened, lang, site, smsEnabled, headingRef, langButton, onChange, onRestart }: Props) {
  const t = QUIZ_TEXT[lang].r;
  // Show the page that was held back while a saved plan loaded. See HoldForPlan.
  useLayoutEffect(() => { delete document.documentElement.dataset.plan; }, []);
  const county = getCounty(answers.county)!;
  const plan = buildPlan(answers);
  const url = planUrl(window.location.origin, answers, lang, site?.slug);
  const immigration = answers.immigration === true;

  return (
    <>
      <main id="main" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-6 print:hidden sm:px-8 sm:pt-10">
        {site ? (
          <section className="mb-6 border-l-4 border-teal bg-teal-soft px-4 py-3">
            <p className="text-xl font-semibold">{t.atSite(site.name)}</p>
            <h2 className="mt-1 font-sans text-lg">{t.siteFirst}</h2>
            <p>{(lang === "es" && site.helpTextEs) || site.helpText}{site.hours ? ` ${site.hours}.` : ""}</p>
            {site.phone ? <p className="mt-2"><a className="btn-primary" href={telHref(site.phone)}>{t.call} {site.phone}</a></p> : null}
          </section>
        ) : null}
        <div className="flex justify-end">{langButton}</div>
        {reopened ? <p className="mt-4 text-base text-muted">{t.reopened}</p> : null}
        <h1 ref={headingRef} tabIndex={-1} className="num mt-4 text-[2rem] leading-[1.15] outline-none sm:text-[2.75rem]">{headline(plan, lang)}</h1>
        <p className="mt-3 text-xl">{t.count(plan.results.length)} {t.county(county.name)}.</p>
        {plan.total > 0 ? (
          <details className="mt-3">
            <summary className="focus-ring min-h-11 py-2 font-semibold text-teal">{t.estimateHow}</summary>
            <p>{t.estimateBody}</p>
            <p className="mt-2">{t.notCounted}</p>
            <p className="mt-2 text-base">{t.estimateSource}{" "}
              <a className="link" href={FACTS.cfMax.sourceUrl} rel="noopener">{FACTS.cfMax.sourceName}</a>,{" "}
              <a className="link" href={FACTS.partB2027.sourceUrl} rel="noopener">{FACTS.partB2027.sourceName}</a></p>
          </details>
        ) : <p className="mt-3">{t.noDollars}</p>}
        {reopened ? <p className="mt-3">{t.immigrationNote} <Link className="link" href="/by-situation#immigration">{t.immigrationLink}</Link></p> : null}

        <ActionBar plan={plan} answers={answers} county={county} lang={lang} url={url} siteSlug={site?.slug} smsEnabled={smsEnabled} showImmigrationNote={immigration} />

        <ol className="mt-8 space-y-7">
          {plan.results.map((r, i) => <Card key={r.id} r={r} n={i + 1} county={county} size={answers.household} lang={lang} />)}
        </ol>

        <div className="mt-10 space-y-4">
          <p className="font-semibold">{t.renew}</p>
          <p><TelText text={t.crisis} /></p>
          <p className="text-base text-muted">{t.disclaimer}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" className="btn-quiet" onClick={onChange}>{t.change}</button>
            <button type="button" className="btn-quiet" onClick={onRestart}>{t.again}</button>
          </div>
        </div>
      </main>
      <PrintPlan plan={plan} county={county} lang={lang} url={url} site={site} />
    </>
  );
}
