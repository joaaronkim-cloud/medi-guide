import { ImageResponse } from "next/og";
import { ShareCard } from "@/components/ShareCard";

export const alt =
  "MediGuide.health: 7 short questions to find benefits you may be missing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function QuizOpengraphImage() {
  return new ImageResponse(
    (
      <ShareCard
        headline="7 short questions. See what you may be missing."
        subline="Free. No name, no account. English and Spanish."
      />
    ),
    size,
  );
}
