/**
 * data/facts.ts
 *
 * THE ONLY PLACE program numbers live. Pages, the quiz, the print sheets and
 * the /sources page all read from here.
 *
 * Rules:
 *  - Every fact names the official page it came from and the date it was checked.
 *  - `checked: "page"`   means the official page itself was opened and read.
 *  - `checked: "search"` means the agency's site blocks automated reading, so
 *    the value was confirmed from that agency's own text in a search index.
 *    A person should open the link and double-check these. See TODO-FOR-AARON.md.
 *  - If a number cannot be confirmed, `value` is null and the UI must use
 *    wording without a number. Never guess.
 */

export type Checked = "page" | "search";

export type Fact<T = number | string | null> = {
  label: string;
  value: T;
  unit: string;
  group: FactGroup;
  sourceUrl: string;
  sourceName: string;
  lastVerified: string;
  checked: Checked;
  note?: string;
};

export type FactGroup =
  | "Poverty guidelines"
  | "Medi-Cal"
  | "Medi-Cal changes in 2027"
  | "CalFresh"
  | "Covered California"
  | "Medicare"
  | "WIC"
  | "Cash help"
  | "In-home care"
  | "Immigration and public charge"
  | "Housing and mail"
  | "Crisis lines and legal help"
  | "Veterans";

const V = "2026-12-15";

const S = {
  aspe: ["https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines", "U.S. Health and Human Services (ASPE)"],
  fplChart: ["https://www.coveredca.com/pdfs/FPL-chart.pdf", "Covered California income chart"],
  cola: ["https://www.cdss.ca.gov/Portals/9/Additional-Resources/Letters-and-Notices/ACINs/2026/I-40_26.pdf", "California Department of Social Services, ACIN I-40-26"],
  snap: ["https://www.fna.usda.gov/snap/recipient/eligibility", "USDA Food and Nutrition Administration"],
  abawd: ["https://cdss.ca.gov/inforesources/cdss-programs/calfresh/able-bodied-adults-without-dependents", "California Department of Social Services"],
  calfreshFaq: ["https://www.cdss.ca.gov/benefits-services/food-nutrition-services/calfresh/frequently-asked-questions", "California Department of Social Services"],
  pub479: ["https://www.cdss.ca.gov/calfreshoutreach/res/pdf/PUB479Homeless.pdf", "California Department of Social Services, PUB 479"],
  cms: ["https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles", "Centers for Medicare & Medicaid Services"],
  msp: ["https://www.medicare.gov/basics/costs/help/medicare-savings-programs", "Medicare.gov"],
  mspCa: ["https://www.dhcs.ca.gov/individuals/medicare-savings-programs-in-california/", "California Department of Health Care Services"],
  extra: ["https://www.medicare.gov/basics/costs/help/drug-costs", "Medicare.gov"],
  medStart: ["https://www.medicare.gov/basics/get-started-with-medicare/sign-up/when-does-medicare-coverage-start", "Medicare.gov"],
  ccaPress: ["https://www.coveredca.com/press-releases/covered-california-s-open-enrollment-2027-amid-federal-changes-covered-california-continues-to", "Covered California"],
  ccaLpi: ["https://hbex.coveredca.com/toolkit/PDFs/LPI-Consumer-Fact-Sheet-(ENG).pdf", "Covered California"],
  ccaHelp: ["https://www.coveredca.com/costs/financial-help", "Covered California"],
  irs: ["https://www.irs.gov/pub/irs-drop/rp-26-26.pdf", "IRS, Rev. Proc. 2026-26"],
  kwm: ["https://keepwhatmatters.ca.gov/work-requirements/", "State of California, Keep What Matters"],
  kwmHome: ["https://keepwhatmatters.ca.gov/", "State of California, Keep What Matters"],
  workRules: ["https://www.dhcs.ca.gov/medi-cal/updates/work-rules/", "California Department of Health Care Services"],
  tracking: ["https://www.dhcs.ca.gov/tracking-federal-impact-medi-cal-eligibility/", "California Department of Health Care Services"],
  changes: ["https://www.dhcs.ca.gov/medi-cal/updates/medi-cal-changes/", "California Department of Health Care Services"],
  retro: ["https://www.dhcs.ca.gov/wp-content/uploads/2026/04/ACWDL-26-07.pdf", "California Department of Health Care Services, ACWDL 26-07"],
  premium: ["https://www.dhcs.ca.gov/wp-content/uploads/2026/04/25-33.pdf", "California Department of Health Care Services, ACWDL 25-33"],
  assets: ["https://www.dhcs.ca.gov/medi-cal/help/asset-limit-frequently-asked-questions/", "California Department of Health Care Services"],
  vision: ["https://www.dhcs.ca.gov/providers-partners/pharmacy-benefits-division-and-vision-care-program/medi-cal-vision-benefits/", "California Department of Health Care Services"],
  rides: ["https://www.dhcs.ca.gov/services/medi-cal-resources/transportation-services/", "California Department of Health Care Services"],
  dental: ["https://www.dhcs.ca.gov/services/medi-cal-dental-benefit-changes/", "California Department of Health Care Services"],
  hpe: ["https://www.dhcs.ca.gov/services/medi-cal-resources/medi-cal-eligibility-division/hospital-presumptive-eligibility-program/", "California Department of Health Care Services"],
  hearing: ["https://www.dhcs.ca.gov/wp-content/uploads/2025/10/Your_Hearing_Rights.pdf", "California Department of Health Care Services"],
  immStatus: ["https://www.dhcs.ca.gov/immigration-status-and-changes-to-medi-cal-eligibility/", "California Department of Health Care Services"],
  charge: ["https://www.chhs.ca.gov/public-charge/", "California Health and Human Services Agency"],
  legal: ["https://www.cdss.ca.gov/inforesources/immigration/contractor-contact-information", "California Department of Social Services"],
  ssi: ["https://www.ssa.gov/oact/cola/SSI.html", "Social Security Administration"],
  sacCw: ["https://ha.saccounty.gov/content/dam/ha/docs/calworks/CalWORKs%20Fact%20Sheet%20July%202026.pdf", "Sacramento County Department of Human Assistance"],
  sacGa: ["https://ha.saccounty.gov/us/en/benefits/general_assistance.html", "Sacramento County Department of Human Assistance"],
  wic: ["https://myfamily.wic.ca.gov/Home/AmIEligible", "California WIC"],
  wicHow: ["https://myfamily.wic.ca.gov/Home/HowCanIGetWIC", "California WIC"],
  ihss: ["https://www.cdss.ca.gov/in-home-supportive-services", "California Department of Social Services"],
  hicap: ["https://aging.ca.gov/Programs_and_Services/Medicare_Counseling/", "California Department of Aging"],
  l988: ["https://988lifeline.org/", "988 Suicide & Crisis Lifeline"],
  dv: ["https://www.thehotline.org/", "National Domestic Violence Hotline"],
  safe: ["https://www.sos.ca.gov/registries/safe-home", "California Secretary of State"],
  va: ["https://www.va.gov/health-care/how-to-apply/", "U.S. Department of Veterans Affairs"],
  calvet: ["https://www.calvet.ca.gov/", "California Department of Veterans Affairs"],
  ccTribal: ["https://www.coveredca.com/enrollment/eligibility/american-indians-alaska-natives", "Covered California"],
  ffy: ["https://www.dhcs.ca.gov/wp-content/uploads/2025/10/c14-41E.pdf", "California Department of Health Care Services"],
  newborn: ["https://www.dhcs.ca.gov/wp-content/uploads/2025/10/c11-33.pdf", "California Department of Health Care Services"],
  myMediCal: ["https://www.dhcs.ca.gov/wp-content/uploads/2026/09/myMediCal-4.pdf", "California Department of Health Care Services, My Medi-Cal guide"],
  under26: ["https://www.healthcare.gov/young-adults/children-under-26/", "HealthCare.gov"],
  cobra: ["https://www.healthcare.gov/unemployed/cobra-coverage/", "HealthCare.gov"],
  regional: ["https://www.dds.ca.gov/rc/", "California Department of Developmental Services"],
  counties: ["https://www.cdss.ca.gov/county-offices", "California Department of Social Services"],
} as const;

type Src = keyof typeof S;

function fact<T>(
  group: FactGroup, label: string, value: T, unit: string, src: Src,
  checked: Checked = "page", note?: string,
): Fact<T> {
  const [sourceUrl, sourceName] = S[src];
  return { group, label, value, unit, sourceUrl, sourceName, lastVerified: V, checked, note };
}

/** Tables are indexed by household size: [1 person, 2 people, ... 8 people]. */
export const FACTS = {
  // Poverty guidelines ------------------------------------------------------
  fplAnnual: fact("Poverty guidelines", "2026 federal poverty level, 1 to 8 people", [15960, 21640, 27320, 33000, 38680, 44360, 50040, 55720], "dollars a year", "aspe"),
  fplAnnualExtra: fact("Poverty guidelines", "Added for each person after 8", 5680, "dollars a year", "aspe"),

  // Medi-Cal ------------------------------------------------------------------
  mcAdultMonthly: fact("Medi-Cal", "Medi-Cal income limit for adults 19 to 64 (138% of poverty level), 1 to 8 people", [1836, 2490, 3143, 3795, 4450, 5102, 5755, 6409], "dollars a month", "fplChart"),
  mcAdultExtra: fact("Medi-Cal", "Added for each person after 8", 655, "dollars a month", "fplChart"),
  mcAdultAnnual: fact("Medi-Cal", "Same limit by year, 1 to 8 people", [22025, 29864, 37702, 45540, 53379, 61217, 69056, 76894], "dollars a year", "fplChart"),
  mcPregMonthly: fact("Medi-Cal", "Pregnancy limit (213% of poverty level), 1 to 8 people", [2833, 3843, 4851, 5858, 6868, 7875, 8883, 9892], "dollars a month", "fplChart"),
  mcPregExtra: fact("Medi-Cal", "Added for each person after 8 (pregnancy)", 1010, "dollars a month", "fplChart"),
  mcKidMonthly: fact("Medi-Cal", "Limit for children under 19 (266% of poverty level), 1 to 8 people", [3538, 4799, 6057, 7315, 8576, 9835, 11093, 12354], "dollars a month", "fplChart"),
  mcKidExtra: fact("Medi-Cal", "Added for each person after 8 (children)", 1261, "dollars a month", "fplChart"),
  mcAssets: fact("Medi-Cal", "Asset limit for people 65 or older, or with a disability", 130000, "dollars for one person, plus $65,000 for each added person", "assets", "search"),
  mcDecisionDays: fact("Medi-Cal", "Time limit for a Medi-Cal decision", 45, "days (90 if based on disability)", "hearing", "search"),
  mcHearingDays: fact("Medi-Cal", "Time to ask for a state hearing after a denial notice", 90, "days", "hearing", "search"),
  mcVision: fact("Medi-Cal", "Eye exam and glasses", 24, "months between routine exams and glasses", "vision", "search"),
  mcRides: fact("Medi-Cal", "Rides to care: call your health plan's member services", null, "", "rides", "search"),
  mcRideHelp: fact("Medi-Cal", "Phone help if you have trouble getting a ride, and for Medi-Cal Dental", "1-800-322-6384", "phone", "rides", "search"),
  mcHpeDays: fact("Medi-Cal", "Temporary Medi-Cal from a hospital (presumptive eligibility)", 60, "days at most", "hpe", "search"),
  mcHelpline: fact("Medi-Cal", "Medi-Cal help line", "1-800-541-5555", "phone", "kwm"),

  mcPostpartum: fact("Medi-Cal", "Medi-Cal after a pregnancy ends", 12, "months", "myMediCal", "search"),
  mcNewborn: fact("Medi-Cal", "Newborn coverage when the mother has Medi-Cal at birth", 12, "months, no new application", "newborn", "search"),
  mcFosterAge: fact("Medi-Cal", "Former foster youth can keep Medi-Cal until this age, at any income", 26, "years old", "ffy", "search"),
  sudPhone: fact("Medi-Cal", "Medi-Cal drug and alcohol treatment line", "1-800-879-2772", "phone", "myMediCal", "search"),
  regionalCenters: fact("In-home care", "Regional centers for people with developmental disabilities", null, "", "regional"),

  // Medi-Cal 2027 ---------------------------------------------------------------
  wrIncome: fact("Medi-Cal changes in 2027", "Monthly earnings that meet the work rule", 580, "dollars a month before taxes", "kwm"),
  wrHours: fact("Medi-Cal changes in 2027", "Monthly hours that meet the work rule", 80, "hours a month", "kwm"),
  wrStartNew: fact("Medi-Cal changes in 2027", "Work rule start, people who newly apply", "2027-01-01", "date", "kwm"),
  wrStartMember: fact("Medi-Cal changes in 2027", "Work rule start, people who already have Medi-Cal", "2027-03-01", "date", "kwm"),
  wrExempt: fact("Medi-Cal changes in 2027", "List of who does not have to meet the work rule", null, "", "workRules", "search"),
  wrDelay: fact("Medi-Cal changes in 2027", "California's request to delay the work rule", "2027-07-01", "date asked for; no federal decision found as of our check date", "tracking", "search"),
  wrHoldHarmless: fact("Medi-Cal changes in 2027", "Planned hold harmless period: no one loses Medi-Cal only for missing the work rule", "2027-06-30", "end date, if the federal government approves", "tracking", "search"),
  sixMonthStart: fact("Medi-Cal changes in 2027", "Six-month renewals start, according to DHCS", "2027-03-01", "renewals due in March 2027 or later", "tracking", "search"),
  sixMonthCalendar: fact("Medi-Cal changes in 2027", "Six-month renewals on the state's key dates calendar", "June 2027", "month listed", "kwmHome"),
  retro: fact("Medi-Cal changes in 2027", "Past bills Medi-Cal may cover if you apply on or after January 1, 2027", null, "1 month for the adult expansion group, 2 months for others (was 3)", "retro", "search"),
  uisPremium: fact("Medi-Cal changes in 2027", "Monthly premium for some immigrant adults ages 19 to 59, starting July 1, 2027", 30, "dollars a month", "premium", "search"),
  uisDental: fact("Medi-Cal changes in 2027", "Dental change for some immigrant adults", "2027-07-01", "date", "dental", "search"),
  uisFreeze: fact("Medi-Cal changes in 2027", "Medi-Cal rules by immigration status", null, "", "immStatus", "search"),
  mcChanges: fact("Medi-Cal changes in 2027", "DHCS list of Medi-Cal changes", null, "", "changes", "search"),

  // CalFresh ------------------------------------------------------------------
  cfMax: fact("CalFresh", "Most CalFresh a household can get, 1 to 8 people (October 2026 to September 2027)", [306, 562, 808, 1023, 1217, 1463, 1616, 1841], "dollars a month", "cola"),
  cfMaxExtra: fact("CalFresh", "Added for each person from 9 to 17", 225, "dollars a month", "cola"),
  cfMin: fact("CalFresh", "Least CalFresh for an eligible household of 1 or 2", 25, "dollars a month", "cola"),
  cfGross: fact("CalFresh", "CalFresh income limit before deductions (200% of poverty level), 1 to 8 people", [2660, 3608, 4554, 5500, 6448, 7394, 8340, 9288], "dollars a month", "cola"),
  cfGrossExtra: fact("CalFresh", "Added for each person after 8", 948, "dollars a month", "cola"),
  cfStdDeduction: fact("CalFresh", "Standard deduction, 1 to 8 people", [217, 217, 217, 229, 268, 308, 308, 308], "dollars a month", "cola"),
  cfShelterCap: fact("CalFresh", "Most that high rent can lower counted income", 769, "dollars a month", "cola"),
  cfHomelessShelter: fact("CalFresh", "Shelter deduction for people without housing", 205.66, "dollars a month", "snap"),
  cfNetShare: fact("CalFresh", "Share of counted income subtracted from the maximum", 0.3, "of net income", "snap"),
  cfWorkRule: fact("CalFresh", "CalFresh work rule for some adults 18 to 64", 80, "hours a month", "abawd"),
  cfWorkWaived: fact("CalFresh", "Counties where the CalFresh work rule is paused through October 31, 2027", ["Colusa", "Imperial", "Kings", "Merced", "Monterey", "Plumas", "Tulare"], "counties", "abawd"),
  cfImmigrants: fact("CalFresh", "Who can get CalFresh by immigration status", null, "", "calfreshFaq"),
  cfPhone: fact("CalFresh", "CalFresh line. It connects you to your county", "1-877-847-3663", "phone", "kwm"),

  // Covered California --------------------------------------------------------
  ccStart: fact("Covered California", "2027 sign-up opened", "2026-11-01", "date", "ccaPress"),
  ccEnd: fact("Covered California", "Last day to sign up for 2027", "2027-01-31", "date", "ccaPress"),
  ccCliffAnnual: fact("Covered California", "Income limit for federal help (400% of poverty level), 1 to 8 people", [63840, 86560, 109280, 132000, 154720, 177440, 200160, 222880], "dollars a year", "fplChart"),
  ccCliffExtra: fact("Covered California", "Added for each person after 8", 22720, "dollars a year", "fplChart"),
  ccStateHelpPct: fact("Covered California", "California adds its own help up to this share of the poverty level", 200, "percent ($31,920 for one person, $66,000 for four)", "ccaPress"),
  ccSilver: fact("Covered California", "Lower copays and deductibles on Silver plans, up to this share of the poverty level", 250, "percent", "ccaHelp"),
  ccContribution: fact("Covered California", "Share of income you pay for the benchmark Silver plan in 2027",
    [[133, 2.15, 2.15], [150, 3.23, 4.3], [200, 4.3, 6.78], [250, 6.78, 8.66], [300, 8.66, 10.22], [400, 10.22, 10.22]] as const,
    "percent of income: [up to this % of poverty level, share at start of band, share at end of band]", "irs"),
  ccHundred: fact("Covered California", "Enrollees who pay $100 a month or less", 725000, "people", "ccaPress"),
  ccImmigrants: fact("Covered California", "Who can still get financial help in 2027 by immigration status", null, "", "ccaLpi"),
  ccPhone: fact("Covered California", "Covered California phone", "1-800-300-1506", "phone", "ccaLpi"),
  ccSpanishPhone: fact("Covered California", "Covered California phone in Spanish", "1-800-300-0213", "phone", "ccaLpi"),
  ccSepDays: fact("Covered California", "Time to sign up after you lose other coverage", 60, "days", "ccaHelp", "search"),

  ccTribal: fact("Covered California", "Members of federally recognized tribes can enroll any time of year", null, "", "ccTribal", "search"),
  parentPlanAge: fact("Covered California", "You can usually stay on a parent's plan until this age", 26, "years old", "under26"),
  cobra: fact("Covered California", "COBRA compared with a marketplace plan", null, "", "cobra"),

  // Medicare --------------------------------------------------------------------
  partB2026: fact("Medicare", "Part B monthly premium in 2026", 202.9, "dollars a month", "cms"),
  partB2027: fact("Medicare", "Part B monthly premium in 2027", 209.4, "dollars a month", "cms"),
  mspSingle: fact("Medicare", "Medicare Savings Program income limits in 2026, one person (QMB, SLMB, QI)", [1350, 1616, 1816], "dollars a month", "msp"),
  mspCouple: fact("Medicare", "Medicare Savings Program income limits in 2026, married couple (QMB, SLMB, QI)", [1824, 2184, 2455], "dollars a month", "msp"),
  mspAssetsCa: fact("Medicare", "California asset limit for Medicare Savings Programs", 130000, "dollars for one person", "mspCa", "search"),
  ehSingle: fact("Medicare", "Extra Help income limit in 2026, one person", 23940, "dollars a year", "extra"),
  ehCouple: fact("Medicare", "Extra Help income limit in 2026, married couple", 32460, "dollars a year", "extra"),
  ehAssetsSingle: fact("Medicare", "Extra Help savings limit in 2026, one person", 18090, "dollars", "extra"),
  ehAssetsCouple: fact("Medicare", "Extra Help savings limit in 2026, married couple", 36100, "dollars", "extra"),
  ehGeneric: fact("Medicare", "Most you pay for a generic drug with Extra Help in 2027", 5.8, "dollars", "extra"),
  ehBrand: fact("Medicare", "Most you pay for a brand-name drug with Extra Help in 2027", 14.4, "dollars", "extra"),
  ehCap: fact("Medicare", "Yearly drug cost cap in 2027", 2400, "dollars", "extra"),
  iepMonths: fact("Medicare", "First Medicare sign-up window", 7, "months (3 before the month you turn 65, that month, and 3 after)", "medStart"),
  gepEnd: fact("Medicare", "General Enrollment Period, January 1 to March 31 each year", "2027-03-31", "date", "medStart"),
  hicapPhone: fact("Medicare", "HICAP free Medicare counseling", "1-800-434-0222", "phone", "hicap"),
  extraHelpValue: fact("Medicare", "Average yearly value of Extra Help", null, "", "extra", "page", "Social Security pages disagree, so we show no dollar value."),

  // WIC ---------------------------------------------------------------------------
  wicMonthly: fact("WIC", "WIC income limit, 1 to 6 people (185% of poverty level, through June 2027)", [2461, 3337, 4212, 5088, 5964, 6839], "dollars a month", "wic"),
  wicPct: fact("WIC", "WIC income limit as a share of the poverty level, used for households over 6", 185, "percent", "wic"),
  wicFood: fact<number | null>("WIC", "Monthly WIC fruit and vegetable money", null, "dollars", "wic", "page", "The USDA memo with the 2027 amounts could not be opened, so we show no dollar value."),
  wicPhone: fact("WIC", "California WIC phone", "1-800-852-5770", "phone", "wicHow"),

  // Cash help ---------------------------------------------------------------------
  ssiSingle: fact("Cash help", "Most federal SSI in 2027, one person. California adds more", 1029, "dollars a month", "ssi", "search"),
  ssiCouple: fact("Cash help", "Most federal SSI in 2027, couple. California adds more", 1544, "dollars a month", "ssi", "search"),
  cwSac: fact("Cash help", "Most CalWORKs cash aid in Sacramento County, 1 to 8 people (adults who can work)", [695, 884, 1115, 1346, 1578, 1808, 2039, 2271], "dollars a month", "sacCw"),
  cwNeed: fact("Cash help", "CalWORKs income test for new applicants, 1 to 8 people, after $450 of each worker's pay is taken off", [914, 1501, 1859, 2211, 2529, 2839, 3110, 3397], "dollars a month", "sacCw"),
  gaSac: fact("Cash help", "General Assistance in Sacramento County: how to apply", null, "", "sacGa"),

  ihss: fact("In-home care", "How IHSS works and how to apply", null, "", "ihss"),

  // Immigration -------------------------------------------------------------------
  publicCharge: fact("Immigration and public charge", "New federal public charge rule", "2026-09-18", "date it started", "charge"),
  legalHelp: fact("Immigration and public charge", "State list of trusted immigration legal help", null, "", "legal"),
  hcaPhone: fact("Immigration and public charge", "Health Consumer Alliance, free legal help with health coverage", "1-888-804-3536", "phone", "ccaLpi"),

  // Housing and mail ----------------------------------------------------------------
  noAddress: fact("Housing and mail", "You do not need an address or a photo ID to apply for CalFresh", null, "", "pub479"),
  countyOffices: fact("Housing and mail", "County social services offices", null, "", "counties"),

  // Crisis and safety ---------------------------------------------------------------
  l988: fact("Crisis lines and legal help", "Suicide and crisis line, call or text", "988", "phone", "l988"),
  dvPhone: fact("Crisis lines and legal help", "National Domestic Violence Hotline", "1-800-799-7233", "phone", "dv"),
  dvText: fact("Crisis lines and legal help", "Domestic violence text line: text START to", "88788", "text", "dv"),
  safeHome: fact("Crisis lines and legal help", "Safe at Home address program", "1-877-322-5227", "phone", "safe"),

  vaPhone: fact("Veterans", "VA health care application help", "1-877-222-8387", "phone", "va"),
  calvetPhone: fact("Veterans", "CalVet", "1-800-952-5626", "phone", "calvet"),
} as const;

export type FactKey = keyof typeof FACTS;

export const money = (n: number) =>
  "$" + n.toLocaleString("en-US", Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Look up a household-size table, adding the per-person amount past 8. */
export function bySize(table: readonly number[], size: number, extra = 0): number {
  const n = Math.max(1, Math.floor(size));
  return n <= table.length ? table[n - 1] : table[table.length - 1] + extra * (n - table.length);
}

/** Oldest check date among the given facts (or all of them). */
export function lastChecked(keys?: readonly FactKey[]): string {
  const list = (keys?.length ? keys : (Object.keys(FACTS) as FactKey[])).map((k) => FACTS[k].lastVerified);
  return list.sort()[0];
}

export function formatDate(iso: string, locale: "en" | "es" = "en"): string {
  return new Date(iso + "T12:00:00Z").toLocaleDateString(locale === "es" ? "es-US" : "en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
