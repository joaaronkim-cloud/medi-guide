import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { PrintButton } from "@/components/PrintButton";
import { Bullets, FactsChecked, Out, Page, PageHead, Phone, Section } from "@/components/ui";
import { COUNTIES, getCounty } from "@/data/counties";
import { FACTS as F, formatDate } from "@/data/facts";
import { LOCAL_HELP, type Place } from "@/data/localHelp";
import { bringBasics } from "@/data/programText";

export const dynamicParams = false;
export const generateStaticParams = () => COUNTIES.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCounty((await params).slug);
  if (!c) return {};
  const deep = c.slug in LOCAL_HELP;
  return {
    title: `${c.name} County: Medi-Cal, CalFresh and local help`,
    description: deep
      ? `${c.name} County benefits offices with hours, free and low-cost clinics, Medicare counseling, and help if you have no address.`
      : `Who to call in ${c.name} County for Medi-Cal, CalFresh and cash aid, plus free Medicare and Covered California help.`,
  };
}

function Places({ list }: { list: Place[] }) {
  return (
    <ul className="space-y-5">
      {list.map((p) => (
        <li key={p.name} className="max-w-none break-inside-avoid border-b border-line pb-5 last:border-0">
          <h3 className="font-sans text-xl font-semibold">{p.name}</h3>
          <p><a className="link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`} rel="noopener" aria-label={`Map: ${p.address}`}>{p.address}</a></p>
          {p.hours ? <p>{p.hours}</p> : null}
          {p.phone ? <p><Phone n={p.phone} /></p> : null}
          {p.note ? <p>{p.note}</p> : null}
          <p className="text-base text-muted"><a className="underline" href={p.sourceUrl} rel="noopener" aria-label={`Source for ${p.name}`}>Source</a></p>
        </li>
      ))}
    </ul>
  );
}

export default async function CountyPage({ params }: Props) {
  const c = getCounty((await params).slug);
  if (!c) notFound();
  const local = LOCAL_HELP[c.slug];
  return (
    <Page>
      <PageHead title={`Help in ${c.name} County`}>
        <p>{c.agency} handles Medi-Cal, CalFresh and cash aid here. Call to apply, renew, or fix a problem.</p>
      </PageHead>
      <div className="sheet">
        <p className="font-semibold">{c.agency}</p>
        <p className="mt-3"><Phone n={c.phone} lead="Call" /></p>
        <p className="mt-3">
          {c.website ? <Out href={c.website}>County website</Out> : <Out href="https://benefitscal.com/">Apply at BenefitsCal.com</Out>}
        </p>
        <p className="mt-3 print:hidden"><Link href="/find-my-benefits" className="btn-primary">Check my benefits first</Link></p>
      </div>
      {c.slug === "sacramento" ? <Photo id="sacramento" className="mt-8 aspect-[16/9] print:hidden" sizes="(max-width: 768px) 100vw, 700px" /> : null}

      {local ? (
        <>
          <Section id="offices" title="County offices you can walk in to"><Places list={local.offices} /></Section>
          <Section id="clinics" title="Free and low-cost clinics">
            <p>Hours change. Call before you go, above all near holidays. Several of these are run by UC Davis students with doctors.</p>
            <Places list={local.clinics} />
          </Section>
        </>
      ) : null}

      <Section id="no-address" title="If you don't have a stable address">
        <Bullets items={[
          "You can apply for CalFresh and Medi-Cal without a home address. For CalFresh, you can apply without a photo ID.",
          "Tell the county how you want to get mail. It can be a shelter, a P.O. box, a friend's place, \"General Delivery\" at the post office, or pickup at the county office. Ask which ones your office allows.",
          <>For a bed, a meal or a shower, dial <Phone n="2-1-1" />.</>,
          <>In a crisis, call or text <Phone n="9-8-8" /> at any hour.</>,
          "With Medi-Cal, you can ask your health plan for a free ride to the doctor.",
        ]} />
        {local ? <p><strong>General Assistance:</strong> {local.generalAssistance.text} <Out href={local.generalAssistance.sourceUrl}>Source</Out></p>
          : <p>Adults with no children and no income can ask the county about General Assistance, also called General Relief. Each county sets its own amount.</p>}
      </Section>

      <Section id="other-help" title="Other free help">
        <Bullets items={[
          <>Covered California helpers: call <Phone n={F.ccPhone.value} /> or <Out href="https://www.coveredca.com/support/contact-us/find-help-near-you/">search for one near you</Out>.</>,
          local
            ? <>Medicare questions: {local.hicap.name}, {local.hicap.address}. <Phone n={local.hicap.phone!} />. {local.hicap.note}</>
            : <>Medicare questions: call HICAP at <Phone n={F.hicapPhone.value} />. They connect you to the office for your county.</>,
          local ? <>Help at home (IHSS): <Phone n={local.ihssPhone} />. <Out href={local.ihssSourceUrl}>Source</Out></> : <>Help at home: call the county number above and ask for IHSS.</>,
          <>Turned down for coverage? Free legal help: <Phone n={F.hcaPhone.value} />.</>,
        ]} />
      </Section>

      <Section id="bring" title="What to bring">
        <Bullets items={bringBasics.en} />
        <p>Missing something? Go anyway and start the application.</p>
        <PrintButton />
      </Section>
      <FactsChecked date={local && local.lastVerified < c.lastVerified ? local.lastVerified : c.lastVerified} />
      <p className="mt-3 text-base text-muted">County phone number from the <Out href={c.sourceUrl}>state list of county offices</Out>, {formatDate(c.lastVerified)}. See something wrong? <Link href="/contact" className="link">Tell us</Link>.</p>
    </Page>
  );
}
