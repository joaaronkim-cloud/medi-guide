import type { Metadata } from "next";
import Link from "next/link";
import { ContactLine } from "@/components/ContactLine";
import { Page, PageHead, Phone, Section, PageReviewed } from "@/components/ui";
import { FACTS as F } from "@/data/facts";

export const metadata: Metadata = {
  title: "Contact MediGuide",
  description: "Report a wrong fact, suggest a page, or ask about using MediGuide at your site. For applications and renewals, here is who to call.",
};

export default function ContactPage() {
  return (
    <Page>
      <PageHead title="Contact">
        <p>Found something wrong? Want a page that is not here? Please tell me.</p>
        <ContactLine />
        <p>Leave out private details like your Social Security number or health history.</p>
      </PageHead>
      <Section title="If you need help with your own benefits">
        <p>I cannot see your case, send in a form, or fix a denial. These people can:</p>
        <table className="plain">
          <thead><tr><th scope="col">What you need</th><th scope="col">Call</th></tr></thead>
          <tbody>
            <tr><th scope="row">Apply for Medi-Cal or CalFresh</th><td><Phone n={F.cfPhone.value} /></td></tr>
            <tr><th scope="row">A Covered California plan</th><td><Phone n={F.ccPhone.value} /></td></tr>
            <tr><th scope="row">Medicare questions</th><td><Phone n={F.hicapPhone.value} /></td></tr>
            <tr><th scope="row">A problem with Medi-Cal you have now</th><td><Phone n={F.mcHelpline.value} /></td></tr>
            <tr><th scope="row">You were turned down</th><td><Phone n={F.hcaPhone.value} /></td></tr>
          </tbody>
        </table>
        <p>Or <Link href="/county" className="link">find your county office</Link>.</p>
      </Section>
      <PageReviewed />
    </Page>
  );
}
