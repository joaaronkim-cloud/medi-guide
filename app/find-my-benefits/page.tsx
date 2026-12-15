import type { Metadata } from "next";
import { HoldForPlan } from "@/components/HoldForPlan";
import { Quiz } from "@/components/Quiz";
import { smsReady } from "@/lib/sms";

export const metadata: Metadata = {
  title: "Check which California benefits you may be missing",
  description: "Seven short questions in English or Spanish. See Medi-Cal, CalFresh, WIC, Medicare and cash programs you may qualify for, and the number to call in your county.",
};

export default function FindMyBenefitsPage() {
  return (
    <>
      <HoldForPlan />
      <Quiz smsEnabled={smsReady()} />
    </>
  );
}
