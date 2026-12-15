import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/PrintButton";
import { Bullets, FactsChecked, Out, Page, PageHead, Phone, Section, Source } from "@/components/ui";
import { FACTS as F, formatDate, type FactKey } from "@/data/facts";
import { bringBasics } from "@/data/programText";

export const metadata: Metadata = {
  title: "How to apply for Medi-Cal, CalFresh, Covered California and Medicare",
  description: "Step by step: where to apply, what to bring, how long it takes, what to do if you are turned down, and who can help you for free.",
};

const FAQ: [q: string, a: string][] = [
  ["Does it cost money to apply?", "No. Applying for Medi-Cal, CalFresh, WIC, CalWORKs and the Medicare Savings Program is free. If someone asks you to pay for the form, stop and call your county."],
  ["How long does Medi-Cal take?", `The county has up to ${F.mcDecisionDays.value} days to decide. It can take up to 90 days if the county has to decide if you have a disability.`],
  ["What if I need care before I hear back?", "Ask a hospital or clinic for \"presumptive eligibility.\" That means short-term Medi-Cal that covers you while your full application is checked."],
  ["I was turned down. Is that final?", `No. The notice tells you how to ask for a hearing. You have ${F.mcHearingDays.value} days from the date on it. Free legal help is at ${F.hcaPhone.value}.`],
  ["Can I apply if I have no address or ID?", "Yes. You can apply for CalFresh with no address and no photo ID. Tell the county how you want to get your mail."],
  ["Can I get CalFresh if I get SSI or Social Security?", "Yes. You can have them at the same time in California."],
  ["Do you save my quiz answers?", "No. They stay on your phone or computer. If you save your plan, your answers are inside the link itself. We do not keep a copy."],
];

const USED: FactKey[] = ["mcDecisionDays", "mcHearingDays", "hcaPhone", "ccEnd", "ccPhone", "ccSpanishPhone", "cfPhone", "mcHelpline", "hicapPhone", "iepMonths", "noAddress"];

export default function HelpPage() {
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHead title="How to apply">
        <p>You can do this alone, but you do not have to. The people on this page who help with forms do not charge.</p>
      </PageHead>

      <Section id="how-to-apply" title="Before you start">
        <p>Get these together if you can. Apply even if something is missing. You can send it later.</p>
        <Bullets items={bringBasics.en} />
        <p>The day you apply matters. Your benefits are often counted from that date, so send the form first and fix the details after.</p>
        <PrintButton />
      </Section>

      <Section id="medi-cal" title="Medi-Cal and CalFresh">
        <ol className="steps">
          <li>Go to <Out href="https://benefitscal.com/">BenefitsCal.com</Out>, or call <Phone n={F.cfPhone.value} />. You can also walk in to <Link href="/county" className="link">your county office</Link>.</li>
          <li>Ask for Medi-Cal and CalFresh on the same form. One application can cover both.</li>
          <li>Write down the date and the name of the person you talked to.</li>
          <li>Pick up calls from numbers you do not know for the next two weeks. CalFresh needs a short interview, and the county may call you for it.</li>
          <li>Open every letter. It may ask for one more paper, with a date to send it by.</li>
        </ol>
        <p>Already have Medi-Cal? <Link href="/medi-cal-2027" className="link">See what changes in 2027</Link>.</p>
      </Section>

      <Section id="covered-california" title="Covered California">
        <p>This is for people who make too much for Medi-Cal and have no plan from a job. To be covered in 2027, sign up by <strong>{formatDate(F.ccEnd.value)}</strong>. After that, you need a big life change, like losing a job or having a baby.</p>
        <p>Call <Phone n={F.ccPhone.value} /> and ask for a free enrollment helper. For Spanish, call <Phone n={F.ccSpanishPhone.value} />.</p>
      </Section>

      <Section id="medicare" title="Medicare">
        <p>Your first sign-up window lasts {F.iepMonths.value} months. It starts 3 months before the month you turn 65. You sign up with Social Security, at <Out href="https://www.ssa.gov/medicare/sign-up">SSA.gov</Out> or <Phone n="1-800-772-1213" />.</p>
        <p>Before you pick a plan, call HICAP at <Phone n={F.hicapPhone.value} />. They are free and they do not sell insurance. Ask them to check if the state can <Link href="/hidden-benefits#medicare-savings" className="link">pay your Part B premium</Link>.</p>
      </Section>

      <Section id="free-help-resources" title="People who help for free">
        <table className="plain">
          <thead><tr><th scope="col">Who</th><th scope="col">Call</th></tr></thead>
          <tbody>
            <tr><th scope="row">Local shelter, food and clinics</th><td><Phone n="2-1-1" /></td></tr>
            <tr><th scope="row">Medi-Cal help line</th><td><Phone n={F.mcHelpline.value} /></td></tr>
            <tr><th scope="row">Medicare questions (HICAP)</th><td><Phone n={F.hicapPhone.value} /></td></tr>
            <tr><th scope="row">Legal help when you are turned down</th><td><Phone n={F.hcaPhone.value} /></td></tr>
            <tr><th scope="row">Crisis line, call or text</th><td><Phone n="9-8-8" /></td></tr>
          </tbody>
        </table>
        <p>Want to sit down with someone? <Link href="/county" className="link">Find your county</Link>.</p>
      </Section>

      <Section id="common-questions" title="Questions people ask">
        <dl className="space-y-6">
          {FAQ.map(([q, a]) => <div key={q}><dt className="font-semibold">{q}</dt><dd className="mt-1 max-w-[68ch]">{a}</dd></div>)}
        </dl>
      </Section>

      <Section id="your-rights" title="Your rights">
        <Bullets items={[
          "You can apply the same day you ask. No one can tell you to come back later to get a form.",
          "You can have an interpreter for free. Ask for one in your language.",
          "You get a written notice when the county says yes, says no, or changes your benefits.",
          <>If you do not agree, you can ask for a hearing. You have {F.mcHearingDays.value} days from the date on a Medi-Cal notice. If your health plan said no to care, you ask the plan first. Source: <Source k="mcHearingDays" />.</>,
        ]} />
      </Section>
      <FactsChecked keys={USED} />
    </Page>
  );
}
