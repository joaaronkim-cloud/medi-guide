import type { Metadata } from "next";
import Link from "next/link";
import { ContactLine } from "@/components/ContactLine";
import { Bullets, Page, PageHead, Section, PageReviewed } from "@/components/ui";

export const metadata: Metadata = {
  title: "For clinics, volunteers and anyone helping someone",
  description: "Use MediGuide at your clinic, shelter or food bank: printable flyers in English and Spanish, a volunteer guide, a link for your site, and an impact log.",
};

const DOCS: [title: string, about: string, en: string, es?: string][] = [
  ["Waiting room flyer", "A big QR code people can scan from a chair.", "flyer", "flyer-es"],
  ["Medi-Cal in 2027, one page", "The dates, who is excused, and what to do now.", "medi-cal-2027", "medi-cal-2027-es"],
  ["Pocket card: what to bring", "Four cards on a page. Cut on the dashed lines.", "what-to-bring", "what-to-bring-es"],
  ["Volunteer guide", "What to say, how to run a check, and what not to do.", "volunteer-guide"],
];

export default function PartnersPage() {
  return (
    <Page>
      <PageHead title="Helping someone else? Start here">
        <p>You might be a clinic volunteer, a case worker, or someone filling this out for a parent. The check works the same way. Answer for the person you are helping.</p>
        <p><Link href="/find-my-benefits" className="btn-primary">Start a check</Link></p>
      </PageHead>

      <Section id="one-person" title="Helping one person">
        <ol className="steps">
          <li>Sit next to them and read the questions out loud. It takes about 3 minutes.</li>
          <li>Go over the first card together. It has the number to call and what to say.</li>
          <li>Text it, print it or save the link before you part. Let them choose.</li>
          <li>On a shared computer, tap &quot;Start over&quot; when you are done.</li>
        </ol>
      </Section>

      <Section id="print" title="Print these">
        <ul>
          {DOCS.map(([t, d, en, es]) => (
            <li key={en} className="max-w-none border-b border-line py-4">
              <h3 className="font-sans text-xl font-semibold">{t}</h3>
              <p>{d}</p>
              <p className="flex gap-6">
                <Link className="link inline-flex min-h-11 items-center" href={`/partners/print/${en}`} aria-label={`English: ${t}`}>English</Link>
                {es ? <Link className="link inline-flex min-h-11 items-center" href={`/partners/print/${es}`} lang="es" aria-label={`Español: ${t}`}>Español</Link> : null}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="your-site" title="Use MediGuide at your site">
        <p>I can set up a link with your site&apos;s name on it. People who open it see &quot;You&apos;re at&quot; and your name. Your own help desk shows up first in their plan, with your hours and phone.</p>
        <p>To set one up, send me:</p>
        <Bullets items={["The name of your site and its county", "One sentence on who can help there, and when", "A phone number you want people to call", "If it is OK to list your name on this website"]} />
        <p>It is free, and there is no contract. I do not get data about your patients, because the site does not collect it.</p>
      </Section>

      <Section id="track" title="Track your impact">
        <p>This is a spreadsheet you keep yourself. It has columns for the date, how many checks you did, how many people likely fit a program, and how many started to apply. Please leave names out of it.</p>
        <p><a className="btn-quiet" href="/mediguide-impact-log.csv" download>Download the log (CSV)</a></p>
      </Section>

      <Section id="contact" title="Talk to me">
        <p>I&apos;m Aaron Kim, a student at UC Davis. Tell me about your site and what would make this more useful there.</p>
        <ContactLine />
      </Section>
      <PageReviewed />
    </Page>
  );
}
