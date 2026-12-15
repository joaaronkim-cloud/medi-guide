import type { Metadata } from "next";
import { HoldForPlan } from "@/components/HoldForPlan";
import { Quiz } from "@/components/Quiz";
import { getPartner } from "@/data/partners";
import { smsReady } from "@/lib/sms";

export const metadata: Metadata = {
  title: "Start your benefits check",
  description: "The MediGuide benefits check, set up for clinics and community sites.",
  robots: { index: false },
};

/** /start?site=<slug>. A site we do not know just gets the normal quiz. */
export default async function StartPage({ searchParams }: { searchParams: Promise<{ site?: string | string[] }> }) {
  const { site } = await searchParams;
  const slug = Array.isArray(site) ? site[0] : site;
  return (
    <>
      <HoldForPlan />
      <Quiz site={getPartner(slug)} smsEnabled={smsReady()} />
    </>
  );
}
