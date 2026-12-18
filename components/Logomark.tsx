/**
 * The MediGuide mark: a two-way signpost. The site helps people see where to
 * start, so the mark is a sign that points both ways. It is drawn from plain
 * shapes, and its arms are offset so it never reads as a medical cross.
 * Also used by app/icon.svg, the share cards and scripts/make-icons.mjs.
 */
export const LOGOMARK_PATH =
  "M5.5 2.5h17.4l5.6 5.5-5.6 5.5H5.5A1.5 1.5 0 0 1 4 12V4a1.5 1.5 0 0 1 1.5-1.5ZM9.1 15.5h17.4a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9.1L4 20ZM13.5 13.5h4V30a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5Z";

export function Logomark({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 32 32" className={className} data-logomark="">
      <path fill="currentColor" d={LOGOMARK_PATH} />
    </svg>
  );
}
