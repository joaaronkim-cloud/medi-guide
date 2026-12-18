/** The one-page paper version of a plan. Only shows when printing. */
import type { County } from "@/data/counties";
import { formatDate } from "@/data/facts";
import { LOCAL_HELP } from "@/data/localHelp";
import type { PartnerSite } from "@/data/partners";
import { bringBasics, cardText, deadlineText } from "@/data/programText";
import { QUIZ_TEXT } from "@/data/quizText";
import type { Lang } from "@/lib/answers";
import type { Plan } from "@/lib/eligibility";
import { headline, shareable } from "@/lib/planText";
import { Qr } from "./Qr";

const MAX_ITEMS = 6;

export function PrintPlan({ plan: full, county, lang, url, site }: { plan: Plan; county: County; lang: Lang; url: string; site?: PartnerSite }) {
  // Paper gets left on tables. See shareable() for what is left out and why.
  const plan = { ...full, results: shareable(full) };
  const t = QUIZ_TEXT[lang].r;
  const office = LOCAL_HELP[county.slug]?.offices[0];
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
  const extra = plan.results.length - MAX_ITEMS;
  return (
    <div data-print-sheet="" className="hidden text-[12pt] leading-snug text-black print:block">
      <div className="flex items-start justify-between gap-6 border-b-2 border-black pb-2">
        <div>
          <p className="font-serif text-[20pt] font-semibold leading-tight">{t.printTitle}</p>
          <p className="mt-1 font-semibold">{headline(plan, lang)}</p>
          <p className="mt-1">{t.printed} {formatDate(today, lang)}. {t.checkOff}</p>
        </div>
        <Qr value={url} label="QR" className="h-[1.15in] w-[1.15in] shrink-0" />
      </div>
      {site ? <p className="mt-2 border border-black p-2"><strong>{t.atSite(site.name)}:</strong> {(lang === "es" && site.helpTextEs) || site.helpText} {site.phone}</p> : null}
      <ul className="mt-2">
        {plan.results.slice(0, MAX_ITEMS).map((r) => {
          const c = cardText(r, county, lang);
          const due = deadlineText(r, lang);
          return (
            <li key={r.id} className="flex max-w-none break-inside-avoid gap-3 border-b border-black/40 py-1.5">
              <span aria-hidden className="mt-0.5 h-[14pt] w-[14pt] shrink-0 border-[1.5pt] border-black" />
              <span>
                <strong>{c.name}</strong>{due ? <strong> ({due})</strong> : null}<br />
                {c.next}{c.phone ? <> <strong className="whitespace-nowrap">{c.phone}</strong></> : null}
              </span>
            </li>
          );
        })}
      </ul>
      {extra > 0 ? <p className="mt-2">{t.printMore(extra)}</p> : null}
      <div className="mt-3 grid break-inside-avoid grid-cols-2 gap-6">
        <div>
          <p className="font-semibold">{t.bring}</p>
          <ul className="list-disc pl-5">{bringBasics[lang].map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <div>
          <p className="font-semibold">{t.officeAt}</p>
          <p>{county.agency}<br />{office ? <>{office.address}<br />{lang === "en" ? <>{office.hours}<br /></> : null}</> : null}<strong>{county.phone}</strong></p>
        </div>
      </div>
      <p className="mt-2">{t.renew} {t.crisis}</p>
      <p className="mt-2 border-t border-black pt-1 text-[9pt]">{t.disclaimer} MediGuide.health</p>
    </div>
  );
}
