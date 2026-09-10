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
        background: "linear-gradient(135deg, #15477d 0%, #12304f 100%)",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <svg width="104" height="104" viewBox="0 0 100 100">
          <path
            fill="#5BA99A"
            d="M 18,91 Q 10,91 10,83 L 10,29 A 20,20 0 0 1 30,9 L 34,9 L 50,50 L 66,9 L 70,9 A 20,20 0 0 1 90,29 L 90,83 Q 90,91 82,91 Z"
          />
          <rect x="39" y="56" width="22" height="8" rx="2" fill="white" />
          <rect x="46" y="50" width="8" height="20" rx="2" fill="white" />
          <path
            fill="white"
            d="M 44,73 C 52,78 22,84 20,91 L 65,91 C 66,85 68,79 56,73 Z"
          />
        </svg>
        <div
          style={{
            marginLeft: 26,
            fontSize: 46,
            color: "#dbeafe",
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
            background: "#5BA99A",
            marginBottom: 34,
          }}
        />
        <div
          style={{
            fontSize: 88,
            color: "#ffffff",
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
          }}
        >
          {headline}
        </div>
        <div style={{ marginTop: 28, fontSize: 38, color: "#93c5fd" }}>
          {subline}
        </div>
      </div>
    </div>
  );
}
