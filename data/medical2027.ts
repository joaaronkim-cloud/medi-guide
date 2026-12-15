/** Words for the Medi-Cal 2027 page, its checker and its paper one-pager. */
import { FACTS as F, money } from "./facts";

/** Source: FACTS.wrExempt. Any one of these means the work rule does not apply. */
export const EXEMPT: string[] = [
  "I am pregnant, or was in the last 12 months",
  "I take care of a child 13 or younger",
  "I take care of someone with a disability or serious health problem",
  "I have a disability, or a serious physical or mental health condition",
  "I am in drug or alcohol treatment",
  "I have Medicare",
  "I am American Indian or Alaska Native",
  "I was in foster care and am under 26",
  "I am a veteran with a 100% disability rating",
  "I got out of jail or prison in the last 90 days",
  "I already meet the CalFresh or CalWORKs work rules",
  "I only have emergency Medi-Cal",
];

export const WAYS: string[] = [
  `Earn at least ${money(F.wrIncome.value)} a month before taxes`,
  `Work, volunteer or do job training for ${F.wrHours.value} hours a month. You can mix them`,
  "Go to school at least half-time",
  "Meet the CalFresh work rule",
];

export const PROOF: string[] = ["Pay stubs", "A work schedule", "A log of volunteer hours, signed by the site", "A school schedule", "A note from your doctor"];
