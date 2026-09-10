import { ImageResponse } from "next/og";
import { ShareCard } from "@/components/ShareCard";

export const alt =
  "MediGuide.health Benefits Quiz — answer four questions to see what you qualify for";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function QuizOpengraphImage() {
  return new ImageResponse(
    (
      <ShareCard
        headline="Answer 4 questions. See what you qualify for."
        subline="Free · No account · Nothing saved · English and Spanish"
      />
    ),
    size,
  );
}
