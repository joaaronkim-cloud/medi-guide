import { CONTACT, FEEDBACK_FORM } from "@/lib/site";

/** Email button when CONTACT_EMAIL is set, plus the feedback form. */
export function ContactLine() {
  return (
    <p className="flex flex-wrap gap-3">
      {CONTACT ? <a className="btn-primary" href={`mailto:${CONTACT}`}>Email {CONTACT}</a> : null}
      <a className={CONTACT ? "btn-quiet" : "btn-primary"} href={FEEDBACK_FORM} rel="noopener">Open the feedback form</a>
    </p>
  );
}
