/**
 * Renders a string and turns every phone number in it into a tap-to-call link.
 * Handles 1-800-000-0000, 916-000-0000, 2-1-1 and 9-8-8.
 */
import type { ReactNode } from "react";
import { telHref } from "@/lib/phone";

const SPLIT = /((?:1-)?\d{3}-\d{3}-\d{4}|\b(?:2-1-1|9-8-8|9-1-1)\b)/g;
const IS_PHONE = /^(?:(?:1-)?\d{3}-\d{3}-\d{4}|2-1-1|9-8-8|9-1-1)$/;

export function TelText({ text }: { text: string }): ReactNode {
  const parts = text.split(SPLIT);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    IS_PHONE.test(part) ? <a key={i} href={telHref(part)} className="link whitespace-nowrap">{part}</a> : part,
  );
}
