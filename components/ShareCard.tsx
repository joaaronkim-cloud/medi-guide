/**
 * Shared layout for the social share cards rendered by `next/og`.
 *
 * Rendered by satori, not a browser: flexbox only (no CSS grid), inline
 * style objects only (no Tailwind), and the default font stack (fetching a
 * custom font here would make the build a network dependency).
 *
 * That default font ships a Regular face only — satori does not synthesize
 * bold, so `fontWeight` is silently ignored here. Hierarchy has to come from
 * size and color instead. Type is sized so the headline stays legible at the
 * ~300px width an iMessage bubble gives the card.
 */
import { LOGOMARK_PATH } from "@/components/Logomark";

export function ShareCard({
  headline,
  subline,
}: {
  headline: string;
  subline: string;
}) {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#FAF6EE",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <svg width="96" height="96" viewBox="0 0 32 32">
          <path fill="#0B5351" d={LOGOMARK_PATH} />
        </svg>
        <div
          style={{
            marginLeft: 26,
            fontSize: 46,
            color: "#0B5351",
          }}
        >
          MediGuide.health
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            width: 180,
            height: 10,
            borderRadius: 5,
            background: "#A8400D",
            marginBottom: 34,
          }}
        />
        <div
          style={{
            fontSize: 88,
            color: "#1B2829",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
          }}
        >
          {headline}
        </div>
        <div style={{ marginTop: 28, fontSize: 38, color: "#0B5351" }}>
          {subline}
        </div>
      </div>
    </div>
  );
}
