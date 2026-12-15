import type { Metadata } from "next";
import Link from "next/link";
import { WorkRuleCheck } from "@/components/WorkRuleCheck";
import { Bullets, FactsChecked, Page, PageHead, Phone, Section, Source } from "@/components/ui";
import { FACTS as F, formatDate, money, type FactKey } from "@/data/facts";
import { EXEMPT, PROOF, WAYS } from "@/data/medical2027";

export const metadata: Metadata = {
  title: "Medi-Cal is changing in 2027. Will it affect you?",
  description: "The 2027 Medi-Cal work rule and six-month renewals: who they affect, who is excused, the dates, and what to do now. Includes a 3-question check.",
};

const USED: FactKey[] = ["wrIncome", "wrHours", "wrStartNew", "wrStartMember", "wrExempt", "wrDelay", "wrHoldHarmless", "sixMonthStart", "sixMonthCalendar", "retro", "mcHelpline"];
const you = (s: string) => s.replace(/^I am /, "You are ").replace(/^I was /, "You were ").replace(/^I /, "You ").replace(" and am ", " and are ").replace(", or was ", ", or were ");

export default function MediCal2027Page() {
  return (
    <Page>
      <PageHead title="Medi-Cal is changing in 2027. Will it affect you?">
        <p>Two new rules are coming for some adults ages 19 to 64. One is about work. One is about how often you renew. Many people are excused from the work rule. If you do only one thing today, make sure your county has your current phone number and address.</p>
      </PageHead>

      <div className="notice">
        <p><strong>{formatDate(F.wrStartNew.value)}:</strong> work rule starts if you are new to Medi-Cal.</p>
        <p><strong>{formatDate(F.wrStartMember.value)}:</strong> work rule starts if you already have Medi-Cal. It is checked when you renew.</p>
        <p className="mt-2 text-base">California has asked to push this back to {formatDate(F.wrDelay.value)}. We have not seen an answer yet. Plan for the dates above.</p>
      </div>

      <Section id="check" title="Am I likely affected? 3 questions">
        <WorkRuleCheck />
      </Section>

      <Section id="work-rule" title="The work rule">
        <p>If the rule applies to you, you need to do <strong>one</strong> of these each month:</p>
        <Bullets items={WAYS.map((w) => `${w}.`)} />
        <p>Keep proof as you go. Good proof is:</p>
        <Bullets items={PROOF} />
        <p className="text-base">Source: <Source k="wrIncome" /></p>
      </Section>

      <Section id="excused" title="Who is excused">
        <p>Children and people 65 and older are not part of this rule. You are also excused if any of these is true:</p>
        <Bullets items={EXEMPT.map(you)} />
        <p>A short-term emergency can count too, like a hospital stay or a disaster where you live. Not sure if you fit? Ask your county. Do not guess and give up your coverage.</p>
        <p className="text-base">Source: <Source k="wrExempt" /></p>
      </Section>

      <Section id="renewals" title="Renewing every six months">
        <p>Today most people renew Medi-Cal once a year. In 2027, adults who have Medi-Cal because of low income will renew every six months. Pregnant people, children, and people who have Medi-Cal because of age or disability are not in this group.</p>
        <p>State pages do not agree on the start. One says renewals due in March 2027 or later. Another lists June 2027. Go by the date in your own letter.</p>
        <h3 className="text-xl">What to do</h3>
        <ol className="steps">
          <li>Call your county. Check your phone number, mailing address and email.</li>
          <li>Open every letter from the county or Medi-Cal, even if it looks like junk.</li>
          <li>Send the form back by the date on it. Ask for proof that they got it.</li>
          <li>If your Medi-Cal stops, call right away. You have 90 days to fix it without starting over.</li>
        </ol>
        <p><Link href="/county" className="btn-primary">Find my county&apos;s number</Link></p>
        <p className="text-base">Source: <Source k="sixMonthStart" /></p>
      </Section>

      <Section id="old-bills" title="Old medical bills">
        <p>Medi-Cal can pay some bills from before you applied. That time gets shorter for people who apply on or after January 1, 2027. It goes from three months to one month for most adults, and to two months for others. If you have a bill now, apply now.</p>
        <p className="text-base">Source: <Source k="retro" /></p>
      </Section>

      <Section id="not-sure-yet" title="What is still not settled">
        <Bullets items={[
          <>On October 28, 2026, California asked the federal government to delay the work rule to {formatDate(F.wrDelay.value)}. Other states asked too. We found no answer as of our check date.</>,
          <>The state has a plan for a soft start. Through {formatDate(F.wrHoldHarmless.value)}, people would not lose Medi-Cal only because of the work rule. They would still have to renew.</>,
          <>A court changed part of the rule about proving a health condition in October 2026. Ask your county what proof they accept.</>,
        ]} />
        <p>The state posts updates here: <Source k="wrDelay" />. You can also call the Medi-Cal help line at <Phone n={F.mcHelpline.value} />.</p>
      </Section>

      <Section id="paper" title="A paper copy">
        <p>Print one page with the dates, the list of who is excused, and what to do. It works well on a clinic wall or by a front desk.</p>
        <p className="flex flex-wrap gap-3">
          <Link href="/partners/print/medi-cal-2027" className="btn-quiet">One page in English</Link>
          <Link href="/partners/print/medi-cal-2027-es" className="btn-quiet" lang="es">Una página en español</Link>
        </p>
        <p>Worth knowing: {money(F.wrIncome.value)} a month is about {F.wrHours.value} hours at the federal minimum wage. At California pay, it can take fewer hours.</p>
      </Section>
      <FactsChecked keys={USED} />
    </Page>
  );
}
