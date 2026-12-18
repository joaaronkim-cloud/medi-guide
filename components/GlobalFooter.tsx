import Link from "next/link";
import { formatDate, lastChecked } from "@/data/facts";

/** Three groups, in the same order as before: getting help, reading by topic, and about the site. */
const GROUPS = [
  [["Check my benefits", "/find-my-benefits"], ["Medi-Cal in 2027", "/medi-cal-2027"], ["How to apply", "/help"], ["Help in your county", "/county"]],
  [["By age", "/by-age"], ["By situation", "/by-situation"], ["What people miss", "/hidden-benefits"]],
  [["For clinics and helpers", "/partners"], ["Where our facts come from", "/sources"], ["About", "/about"], ["Contact", "/contact"]],
] as const;

export function GlobalFooter() {
  return (
    <footer className="border-t border-line bg-sand print:border-0 print:bg-white">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <p className="print:hidden">
          {/* A full page load, so the quiz reads ?lang=es even when it is already open. */}
          <a href="/find-my-benefits?lang=es" lang="es" className="btn-quiet">Español: revise sus beneficios</a>
        </p>
        <nav aria-label="Footer" className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-3 print:hidden">
          {GROUPS.map((links, i) => (
            <ul key={i} className={i ? "border-t border-line pt-4 sm:border-0 sm:pt-0" : ""}>
              {links.map(([label, href]) => (
                <li key={href}><Link href={href} className="link inline-flex min-h-11 items-center">{label}</Link></li>
              ))}
            </ul>
          ))}
        </nav>
        <div className="divider mt-8 space-y-3 pt-6 text-base text-muted print:mt-0 print:border-0 print:pt-0">
          <p>
            MediGuide.health is a free guide built by a student in California. It is independent. It is not part of any
            government agency, insurance company, or MediGuide International. Nothing here is legal or medical advice.
          </p>
          <p className="num">Facts last checked: {formatDate(lastChecked())}.</p>
        </div>
      </div>
    </footer>
  );
}
