import { ImageResponse } from "next/og";
import { ShareCard } from "@/components/ShareCard";

export const alt =
  "MediGuide.health — Find the California health benefits you qualify for";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <ShareCard
        headline="Find the California health benefits you qualify for"
        subline="Free · 4 questions · 2 minutes · English and Spanish"
      />
    ),
    size,
  );
}
