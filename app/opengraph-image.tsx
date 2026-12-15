import { ImageResponse } from "next/og";
import { ShareCard } from "@/components/ShareCard";

export const alt =
  "MediGuide.health: find California benefits you may be missing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <ShareCard
        headline="Find California benefits you may be missing"
        subline="About 3 minutes. Free and private. English and Spanish."
      />
    ),
    size,
  );
}
