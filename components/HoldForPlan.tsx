/**
 * A saved plan lives after the # in the link, which the server never sees. So
 * the server sends question 1. This runs before the first paint and hides that
 * question when the link holds a plan, so it does not flash and jump.
 */
const CODE = `if(/^#(en|es)\\.1\\./.test(location.hash))document.documentElement.dataset.plan="1"`;

export function HoldForPlan() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
