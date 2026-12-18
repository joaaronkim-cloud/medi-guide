/** The small arrow after a card title. Moves 2px on hover, unless motion is turned down. */
export function Chevron() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="chev">
      <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
