import type { Metadata } from "next";
import { AgePage } from "@/components/AgePage";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Benefits for adults, 26 to 64",
  description: "Medi-Cal, Covered California, CalFresh and cash help for working-age Californians, with 2027 dates.",
};

export default function AdultsPage() {
  return (
    <AgePage
      title="Benefits for adults, 26 to 64"
      intro="Lost a job, had hours cut, or never had coverage? Start with Medi-Cal, then look at food and cash help."
      here="/by-age/adults"
      keys={["medi-cal", "covered-ca", "lost-coverage", "calfresh", "calworks", "general-assistance", "dental", "vision", "rides"]}
    >
      <p className="notice mb-8">
        Already have Medi-Cal? New rules start in 2027 for some adults. <Link href="/medi-cal-2027" className="link">See if they affect you</Link>.
      </p>
    </AgePage>
  );
}
