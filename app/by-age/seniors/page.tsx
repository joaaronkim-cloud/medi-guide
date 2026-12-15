import type { Metadata } from "next";
import { AgePage } from "@/components/AgePage";

export const metadata: Metadata = {
  title: "Benefits at 65 and older",
  description: "Help paying for Medicare, medicine, food and care at home for Californians 65 and older.",
};

export default function SeniorsPage() {
  return (
    <AgePage
      title="Benefits at 65 and older"
      intro="Medicare leaves gaps. These programs fill many of them. The Medicare Savings Program is a good one to ask about first."
      here="/by-age/seniors"
      keys={["medicare", "medicare-savings", "extra-help", "medi-cal-65", "hicap", "ihss", "calfresh", "ssi", "rides"]}
    ></AgePage>
  );
}
