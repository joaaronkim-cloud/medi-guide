import type { Metadata } from "next";
import Link from "next/link";
import { ContactLine } from "@/components/ContactLine";
import { Bullets, Out, Page, PageHead, Section } from "@/components/ui";
import { formatDate, lastChecked } from "@/data/facts";
import { PHOTOS } from "@/data/photos";

export const metadata: Metadata = {
  title: "About MediGuide and how I check the facts",
  description: "MediGuide.health is a free, independent benefits guide built by a UC Davis student. Who it is for, how the facts are checked, and what happens to your answers.",
};

export default function AboutPage() {
  const photos = Object.values(PHOTOS);
  return (
    <Page>
      <PageHead title="I'm Aaron. I built this so you know where to start.">
        <p>I&apos;m an undergraduate at UC Davis. Millions of Californians can get health coverage and never do. Often it is not because they don&apos;t qualify. It is because no one explained what they qualify for in plain words.</p>
        <p>The programs exist. The money exists. The gap is in knowing where to start.</p>
      </PageHead>

      <Section id="who" title="Who this is for">
        <p>It is for you if a government website has ever made you want to close the page. It is for parents, workers, students and people on Medicare. It is for people staying in a shelter or a car. It is also for the clinic worker or grandchild sitting next to them.</p>
        <p>It is not written for insurance experts. If you find a word here that needs a dictionary, that is my mistake. Please <Link href="/contact" className="link">tell me</Link>.</p>
      </Section>

      <Section id="facts" title="How we check our facts">
        <ol className="steps">
          <li>Every dollar amount, income limit, date and phone number starts on an official page. That means a state, county or federal site, or the program&apos;s own site.</li>
          <li>Each one goes into one file with a link to that page and the date it was checked. The quiz and the pages read from that file. So a number cannot be right in one place and wrong in another.</li>
          <li>If we cannot confirm a number, it stays blank. You will see words in place of a number.</li>
          <li>The plan is to check every fact again every three months, and after any big state or federal news.</li>
        </ol>
        <p>The last check was {formatDate(lastChecked())}. You can <Link href="/sources" className="link">see every source</Link>. Some state websites block automatic checks, and the list shows which facts that affects.</p>
      </Section>

      <Section id="privacy" title="What happens to your answers">
        <Bullets items={[
          "Your quiz answers stay on your phone or computer. They are not sent to me.",
          "If you save your plan, your answers are packed inside the link. Anyone with the link can open it, so share it with care. Your name is never in it.",
          "The immigration question is never put in a saved link.",
          "I count visits with Vercel Web Analytics. It uses no cookies and gives me totals only. I can see how many people finish the quiz, but not what anyone answered.",
        ]} />
      </Section>

      <Section id="not" title="What this is not">
        <Bullets items={[
          "It is not legal or medical advice.",
          "It is not part of any government agency. It is not part of Covered California, Medicare or MediGuide International.",
          "It is not an insurance company or a broker. I do not sell plans or earn a commission.",
          "It cannot tell you for sure that you qualify. Only the county or the program can do that.",
        ]} />
      </Section>

      <Section id="contact" title="Get in touch">
        <p>Found a mistake? Want to use this at a clinic or community site? <Link href="/partners" className="link">See how it works</Link>, or write to me.</p>
        <ContactLine />
      </Section>

      {photos.length ? (
        <Section id="photos" title="Photo credits">
          <p>The people in these photos have no link to MediGuide. The photos say nothing about their lives or their benefits.</p>
          <ul className="space-y-2 text-base">
            {photos.map((p) => <li key={p.sourceUrl}>{p.alt} <Out href={p.sourceUrl}>Photo by {p.author}</Out>, <Out href={p.licenseUrl}>{p.license}</Out>. Resized.</li>)}
          </ul>
        </Section>
      ) : null}
    </Page>
  );
}
