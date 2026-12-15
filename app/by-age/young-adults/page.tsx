import type { Metadata } from "next";
import { AgePage } from "@/components/AgePage";

export const metadata: Metadata = {
  title: "Benefits for young adults, 19 to 25",
  description: "Health coverage and food help for Californians ages 19 to 25: parent plans, Medi-Cal, Covered California and foster youth coverage.",
};

export default function YoungAdultsPage() {
  return (
    <AgePage
      title="Benefits for young adults, 19 to 25"
      intro="At 19 you leave children's Medi-Cal and the rules change. Here is what can cover you next."
      here="/by-age/young-adults"
      keys={["parents-plan", "medi-cal", "foster-youth", "covered-ca", "calfresh", "mental-health", "general-assistance"]}
    ></AgePage>
  );
}
