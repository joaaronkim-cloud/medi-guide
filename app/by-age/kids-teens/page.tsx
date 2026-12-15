import type { Metadata } from "next";
import { AgePage } from "@/components/AgePage";

export const metadata: Metadata = {
  title: "Benefits for children and teens",
  description: "Medi-Cal, WIC and food help for Californians under 19, with the income limits and who to call.",
};

export default function KidsTeensPage() {
  return (
    <AgePage
      title="Benefits for children and teens"
      intro="Health coverage for anyone under 19 in California is easier to get than for adults. The income limit is higher, and immigration status does not matter."
      here="/by-age/kids-teens"
      keys={["medi-cal-kids", "newborn", "wic", "calfresh", "dental", "vision", "mental-health", "regional-center", "calworks"]}
    ></AgePage>
  );
}
