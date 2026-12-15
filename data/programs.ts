/**
 * data/programs.ts
 *
 * One record per program, in plain English. The cards AND the short tables on
 * the Hidden Benefits, By Age and By Situation pages are both drawn from these
 * records, so they can never disagree. Numbers come from data/facts.ts.
 */
import { FACTS as F, formatDate, money, type FactKey } from "./facts";

export type Program = {
  name: string;
  who: string;
  gives: string;
  next: string;
  phone?: string;
  phoneLabel?: string;
  web?: [label: string, href: string];
  facts: FactKey[];
};

const $ = money;
const one = (t: readonly number[]) => $(t[0]);
const four = (t: readonly number[]) => $(t[3]);
const CALFRESH_LINE = { phone: F.cfPhone.value, phoneLabel: "CalFresh and BenefitsCal line. It connects you to your county" };
const BENEFITSCAL: [string, string] = ["BenefitsCal.com", "https://benefitscal.com/"];
const HICAP = { phone: F.hicapPhone.value, phoneLabel: "HICAP, free Medicare counseling" };
const MEDI_CAL_LINE = { phone: F.mcHelpline.value, phoneLabel: "Medi-Cal help line" };

export const PROGRAMS = {
  "medi-cal": {
    name: "Medi-Cal for adults",
    who: `Adults 19 to 64. One person can make up to ${one(F.mcAdultMonthly.value)} a month before taxes. A family of four can make up to ${four(F.mcAdultMonthly.value)}.`,
    gives: "Doctor visits, the hospital, medicine and talk therapy. It also covers your teeth and glasses. Most of it is free.",
    next: "Apply at BenefitsCal.com or call your county. You can apply any day of the year.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["mcAdultMonthly"],
  },
  "medi-cal-65": {
    name: "Medi-Cal at 65 or older, or with a disability",
    who: `People 65 or older, and people with a disability. The county looks at income and at savings. The savings limit is ${$(F.mcAssets.value)} for one person. Your home and one car usually do not count.`,
    gives: "Medi-Cal can work next to Medicare. It can pay for things Medicare does not, like help at home.",
    next: "Call your county and ask them to check every Medi-Cal program you could fit. There is more than one.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["mcAssets"],
  },
  "medi-cal-kids": {
    name: "Medi-Cal for children",
    who: `Anyone under 19, with any immigration status. A family of four can make up to ${four(F.mcKidMonthly.value)} a month.`,
    gives: "Checkups, shots, dental care, glasses, hearing and mental health care.",
    next: "Apply at BenefitsCal.com. Children can qualify even when their parents make too much for Medi-Cal.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["mcKidMonthly"],
  },
  "medi-cal-pregnancy": {
    name: "Medi-Cal for pregnancy",
    who: `Pregnant people with any immigration status. Count your baby as a family member. A family of two can make up to ${$(F.mcPregMonthly.value[1])} a month.`,
    gives: "Care while you are pregnant, the birth, and care for a full year after the pregnancy ends.",
    next: "Ask a clinic for \"presumptive eligibility.\" That means short-term Medi-Cal that can start the same day. Then send in the full application.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["mcPregMonthly", "mcPostpartum"],
  },
  newborn: {
    name: "Medi-Cal for your new baby",
    who: "Babies whose mother had Medi-Cal on the day they were born.",
    gives: "Coverage for the first year, with no new application.",
    next: "Call your county to report the birth. Ask when the baby's card will come.",
    ...CALFRESH_LINE, facts: ["mcNewborn"],
  },
  "foster-youth": {
    name: "Medi-Cal for former foster youth",
    who: `People who were in foster care at 18 or older. It lasts until you turn ${F.mcFosterAge.value}. Your income does not matter.`,
    gives: "Full Medi-Cal, with no income limit.",
    next: "Call your county and say, \"I was in foster care when I turned 18.\" Use those words.",
    ...CALFRESH_LINE, facts: ["mcFosterAge"],
  },
  dental: {
    name: "Dental care with Medi-Cal",
    who: "Children and adults who have full Medi-Cal.",
    gives: "Cleanings, fillings, root canals, pulled teeth and dentures.",
    next: "Call the Medi-Cal Dental line. Ask for a dentist near you who takes new patients.",
    phone: F.mcRideHelp.value, phoneLabel: "Medi-Cal Dental", facts: ["mcRideHelp", "uisDental"],
  },
  vision: {
    name: "Eye exams and glasses with Medi-Cal",
    who: "Children and adults who have full Medi-Cal.",
    gives: `A regular eye exam and a pair of glasses every ${F.mcVision.value} months. You may get them sooner if you have a medical need.`,
    next: "Call the member number on your health plan card. Ask for an eye doctor in the plan.",
    facts: ["mcVision"],
  },
  rides: {
    name: "Free rides to the doctor",
    who: "People with Medi-Cal who have no other way to get to care.",
    gives: "A ride to and from visits that Medi-Cal covers. It can be a bus pass, a car or a wheelchair van.",
    next: "Call the member number on your plan card and ask for a ride. Call as soon as you book the visit. If you need a wheelchair van, your doctor has to sign a form.",
    phone: F.mcRideHelp.value, phoneLabel: "If your plan does not help", facts: ["mcRides", "mcRideHelp"],
  },
  ihss: {
    name: "IHSS, paid help at home",
    who: "People with Medi-Cal who are 65 or older, blind or disabled, and need help to stay safe at home.",
    gives: "Paid hours for someone to help you bathe, cook, clean and shop. You choose the person. It can be a family member.",
    next: "Call your county and ask to apply for IHSS. Before the home visit, write down each task that is hard for you.",
    web: ["Find your county", "/county"], facts: ["ihss"],
  },
  calfresh: {
    name: "CalFresh, money for food",
    who: `One person can make up to ${one(F.cfGross.value)} a month before taxes. A family of four can make up to ${four(F.cfGross.value)}.`,
    gives: `Up to ${one(F.cfMax.value)} a month for one person and ${four(F.cfMax.value)} for four. It comes on a card that works at the grocery store.`,
    next: "Apply at BenefitsCal.com or call. You can get CalFresh and Social Security or SSI at the same time.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["cfGross", "cfMax"],
  },
  wic: {
    name: "WIC, food for mothers and young children",
    who: `People who are pregnant or just had a baby, and children under 5. A family of four can make up to ${four(F.wicMonthly.value)} a month.`,
    gives: "Healthy food each month, help with breastfeeding, and advice on feeding your child.",
    next: "Call WIC for the closest office. Dads, grandparents and foster parents can apply for a child too.",
    phone: F.wicPhone.value, phoneLabel: "California WIC", web: ["MyFamily.WIC.ca.gov", "https://myfamily.wic.ca.gov/"], facts: ["wicMonthly", "wicPhone"],
  },
  "covered-ca": {
    name: "Covered California",
    who: `People who make too much for Medi-Cal and have no plan from a job. Help with the price ends at ${one(F.ccCliffAnnual.value)} a year for one person and ${four(F.ccCliffAnnual.value)} for four.`,
    gives: "A private health plan with a lower monthly price. Plans cannot turn you down for a health problem.",
    next: `Sign up by ${formatDate(F.ccEnd.value)}. Call and ask for a free enrollment helper near you.`,
    phone: F.ccPhone.value, phoneLabel: "Covered California", web: ["CoveredCA.com", "https://www.coveredca.com/"], facts: ["ccCliffAnnual", "ccEnd", "ccPhone"],
  },
  "lost-coverage": {
    name: "Covered California after a job ends",
    who: "People who lost health coverage they had from a job.",
    gives: `You get ${F.ccSepDays.value} days to sign up for a plan, at any time of year.`,
    next: "Find the letter that shows the day your coverage ended. Then call Covered California.",
    phone: F.ccPhone.value, phoneLabel: "Covered California", web: ["CoveredCA.com", "https://www.coveredca.com/"], facts: ["ccSepDays", "ccPhone"],
  },
  cobra: {
    name: "COBRA",
    who: "People whose old job offers to let them keep the same health plan.",
    gives: "The same plan and the same doctors. You pay for it yourself, and it can cost a lot.",
    next: "Before you pay, ask Covered California and your county what you would pay with them.",
    phone: F.ccPhone.value, phoneLabel: "Covered California", facts: ["cobra"],
  },
  "parents-plan": {
    name: "Staying on a parent's plan",
    who: `Young adults under ${F.parentPlanAge.value}. You can be married, working or living on your own.`,
    gives: "Coverage through your parent's job or health plan.",
    next: "Ask your parent to call the benefits office at their job and add you.",
    web: ["HealthCare.gov", F.parentPlanAge.sourceUrl], facts: ["parentPlanAge"],
  },
  medicare: {
    name: "Medicare",
    who: "People turning 65. Some younger people with a disability can get it too.",
    gives: `Federal health coverage. Part B costs ${$(F.partB2027.value)} a month in 2027 for most people, unless the state pays it for you.`,
    next: `Your first window to sign up is ${F.iepMonths.value} months long. It starts 3 months before the month you turn 65. If you missed it, you can sign up from January 1 to March 31. Signing up late can add a fee for life.`,
    ...HICAP, facts: ["partB2027", "iepMonths", "gepEnd", "hicapPhone"],
  },
  "medicare-savings": {
    name: "Medicare Savings Programs",
    who: `People with Medicare. One person can make up to ${$(F.mspSingle.value[2])} a month. A married couple can make up to ${$(F.mspCouple.value[2])}.`,
    gives: `The state pays your Part B premium. That is ${$(F.partB2026.value)} a month in 2026 and ${$(F.partB2027.value)} in 2027. At lower incomes it can also pay your Medicare copays.`,
    next: "Call your county and say, \"I want to apply for a Medicare Savings Program.\" HICAP can help you fill it out.",
    ...HICAP, web: ["Find your county", "/county"], facts: ["mspSingle", "mspCouple", "partB2026", "partB2027"],
  },
  "extra-help": {
    name: "Extra Help with medicine costs",
    who: `People with Medicare. One person can make up to ${$(F.ehSingle.value)} a year. A married couple can make up to ${$(F.ehCouple.value)}. There is a limit on savings too.`,
    gives: `In 2027 you pay no more than ${$(F.ehGeneric.value)} for a generic drug and ${$(F.ehBrand.value)} for a brand-name drug.`,
    next: "Call HICAP for help with the form. If you have Medi-Cal, SSI or a Medicare Savings Program, you get Extra Help without the form.",
    ...HICAP, facts: ["ehSingle", "ehCouple", "ehGeneric", "ehBrand"],
  },
  hicap: {
    name: "HICAP, free Medicare help",
    who: "Anyone with Medicare or about to get it, and their family.",
    gives: "A trained counselor who does not sell insurance. They can compare plans and read confusing letters with you.",
    next: "Call and ask for a visit. Have your Medicare card and a list of your medicines ready.",
    ...HICAP, facts: ["hicapPhone"],
  },
  ssi: {
    name: "SSI, monthly cash",
    who: "People 65 or older, blind or disabled, who have very little income and savings.",
    gives: `Up to ${$(F.ssiSingle.value)} a month in federal money for one person in 2027. California adds more. SSI also brings Medi-Cal.`,
    next: "Call Social Security and say you want to apply for SSI. Write down the date and who you talked to.",
    phone: "1-800-772-1213", phoneLabel: "Social Security", web: ["SSA.gov/ssi", "https://www.ssa.gov/ssi"], facts: ["ssiSingle"],
  },
  calworks: {
    name: "CalWORKs, cash for families",
    who: "Families with children and very low income. Pregnant people can apply too.",
    gives: "Monthly cash, help finding work, and child care. There is extra help if you are leaving abuse or have no place to stay.",
    next: "Apply at BenefitsCal.com or call your county. If today is an emergency, ask about an \"immediate need\" payment.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["cwNeed"],
  },
  "general-assistance": {
    name: "General Assistance",
    who: "Adults with no children at home and almost no income. Some counties call it General Relief.",
    gives: "A small amount of county cash. Each county sets its own amount and its own rules.",
    next: "Call your county. Ask how much it pays, how long it lasts, and if you have to pay it back.",
    web: ["Find your county", "/county"], facts: ["gaSac"],
  },
  "mental-health": {
    name: "Mental health care",
    who: "Anyone with Medi-Cal or a Covered California plan. The crisis line is for everyone.",
    gives: "Talk therapy, medicine, and care for serious mental illness.",
    next: "Call the member number on your plan card and ask for a therapist who takes new patients. In a crisis, call or text 9-8-8 at any hour.",
    phone: "9-8-8", phoneLabel: "Crisis line, day or night", facts: ["l988"],
  },
  prescription: {
    name: "Medicine with Medi-Cal",
    who: "Anyone with Medi-Cal.",
    gives: "Medi-Cal pays for prescription medicine. It also pays for some items you can buy off the shelf, if your doctor writes a prescription.",
    next: "Show your Medi-Cal card at the pharmacy. If they say no, ask why, and call the Medi-Cal help line before you pay.",
    ...MEDI_CAL_LINE, facts: ["mcHelpline"],
  },
  presumptive: {
    name: "Medi-Cal while you wait",
    who: "People who need care now and do not have Medi-Cal yet.",
    gives: `Some hospitals can give you short-term Medi-Cal the same day, for up to ${F.mcHpeDays.value} days. It is called "presumptive eligibility."`,
    next: "Ask the hospital's billing or admitting desk for it by name. Send in the full application before it runs out.",
    facts: ["mcHpeDays"],
  },
  treatment: {
    name: "Drug and alcohol treatment",
    who: "People with Medi-Cal. If you do not have it yet, you can apply while you look for treatment.",
    gives: "Detox, live-in treatment, counseling, and medicine that helps with cravings.",
    next: "Call the treatment line and tell them your county. They will connect you with a place near you.",
    phone: F.sudPhone.value, phoneLabel: "Medi-Cal treatment line", facts: ["sudPhone"],
  },
  "regional-center": {
    name: "Regional centers",
    who: "Children and adults with a developmental disability, such as autism, cerebral palsy or Down syndrome.",
    gives: "One person who helps you plan. They can set up therapy, help at home and breaks for your family.",
    next: "Look up the regional center for your county. Call and ask for an \"intake\" visit. That is the first meeting.",
    web: ["Find your regional center", F.regionalCenters.sourceUrl], facts: ["regionalCenters"],
  },
  va: {
    name: "VA health care",
    who: "Many people who served in the military. You have to apply. It does not start by itself.",
    gives: "Doctor visits, mental health care, medicine and specialists. You can have VA care and Medi-Cal at the same time.",
    next: "Call the VA or apply online. Have your discharge papers ready if you can find them.",
    phone: F.vaPhone.value, phoneLabel: "VA health benefits", web: ["VA.gov", "https://www.va.gov/health-care/how-to-apply/"], facts: ["vaPhone"],
  },
  calvet: {
    name: "CalVet",
    who: "California veterans and their families.",
    gives: "Help with VA claims, lost papers, school, homes and jobs.",
    next: "Call and ask for the veterans service office in your county. The help is free.",
    phone: F.calvetPhone.value, phoneLabel: "CalVet", web: ["CalVet.ca.gov", "https://www.calvet.ca.gov/"], facts: ["calvetPhone"],
  },
  "no-address": {
    name: "Getting benefits without an address",
    who: "People staying outside, in a shelter, in a car, or with friends.",
    gives: "You can apply for CalFresh and Medi-Cal with no home address. You can apply for CalFresh with no photo ID.",
    next: "Tell the county you have no stable address. Ask about a shelter address, a P.O. box, \"General Delivery\" at the post office, or pickup at the county office.",
    ...CALFRESH_LINE, facts: ["noAddress"],
  },
  "care-manager": {
    name: "A care manager through Medi-Cal",
    who: "People with Medi-Cal who have serious health needs, such as having no housing or going to the emergency room often.",
    gives: "One person who helps with doctors, medicine, housing and food.",
    next: "Call the member number on your plan card. Ask for \"Enhanced Care Management.\" That is the name of the program.",
    ...MEDI_CAL_LINE, facts: ["mcHelpline"],
  },
  "two-one-one": {
    name: "2-1-1",
    who: "Anyone.",
    gives: "A person who can tell you about shelter, food, showers, rent help and clinics near you.",
    next: "Dial 2-1-1. Tell them where you are and what you need tonight.",
    phone: "2-1-1", phoneLabel: "Local help line", facts: ["countyOffices"],
  },
  "kids-any-status": {
    name: "Medi-Cal for children and pregnancy, any status",
    who: "Children under 19, and people who are pregnant or had a baby in the last year. Immigration status does not matter.",
    gives: "Full Medi-Cal if your family's income fits.",
    next: "Apply for the person who needs care. You do not have to share the status of someone who is not applying.",
    ...CALFRESH_LINE, web: BENEFITSCAL, facts: ["uisFreeze", "mcPregMonthly"],
  },
  "undocumented-adults": {
    name: "Medi-Cal for undocumented adults",
    who: "Adults 19 or older who already have full Medi-Cal can keep it if they renew on time. Since January 1, 2026, new adult applicants get emergency and pregnancy care only.",
    gives: `If you already have it, you keep your doctor visits and medicine. On July 1, 2027, some adults ages 19 to 59 will start to pay ${$(F.uisPremium.value)} a month, and dental care will change.`,
    next: "Open every letter. Send your renewal back by the date on it. If you lose coverage, call the county right away, because you have a short time to fix it.",
    ...MEDI_CAL_LINE, facts: ["uisFreeze", "uisPremium", "uisDental"],
  },
  "public-charge": {
    name: "The \"public charge\" rule changed",
    who: "People who plan to ask for a green card through family or a job, or for some visas. It does not apply to people asking for asylum, refugees, people with U or T visas, or people applying for citizenship.",
    gives: `Public charge means the government can look at whether you may need public help. Since ${formatDate(F.publicCharge.value)}, officers can look at Medi-Cal, CalFresh and Covered California help you get on or after that date. It does not change who can get benefits.`,
    next: "Talk to a free or low-cost immigration lawyer before you apply for a benefit or stop one. Many families are not affected and give up help they could keep.",
    phone: F.hcaPhone.value, phoneLabel: "Health Consumer Alliance, free legal help", web: ["State list of legal help", F.legalHelp.sourceUrl], facts: ["publicCharge", "legalHelp", "hcaPhone"],
  },
  "immigrant-covered-ca": {
    name: "Covered California and immigration status",
    who: "In 2027, green card holders can get help with the price. So can Cuban and Haitian entrants and people from Micronesia, the Marshall Islands and Palau.",
    gives: "People with other lawful statuses can still buy a plan, but at full price.",
    next: "Call before you cancel a plan. Ask what you would pay in 2027 with your status.",
    phone: F.ccPhone.value, phoneLabel: "Covered California", facts: ["ccImmigrants"],
  },
  "dv-hotline": {
    name: "National Domestic Violence Hotline",
    who: "Anyone who feels unsafe with a partner or family member.",
    gives: "A person to talk to, day or night. They can help you make a plan and find a shelter.",
    next: `Call, or text START to ${F.dvText.value}. If someone checks your phone, use a friend's phone or one at a library.`,
    phone: F.dvPhone.value, phoneLabel: "Hotline, day or night", facts: ["dvPhone", "dvText"],
  },
  "safe-home": {
    name: "Safe at Home",
    who: "People hiding from abuse, stalking or trafficking.",
    gives: "A safe mailing address to use in place of your real one. State and county offices have to accept it.",
    next: "Call the program. They will tell you where to sign up near you.",
    phone: F.safeHome.value, phoneLabel: "Safe at Home", web: ["California Secretary of State", F.safeHome.sourceUrl], facts: ["safeHome"],
  },
  "tribal-health": {
    name: "Tribal and Indian Health Service clinics",
    who: "American Indian and Alaska Native people, and often their families.",
    gives: "Doctor visits, dental and mental health care at tribal and urban Indian clinics.",
    next: "Call the closest tribal clinic. Ask if they can also sign you up for Medi-Cal. You can have both.",
    web: ["Find a clinic at IHS.gov", "https://www.ihs.gov/findhealthcare/"], facts: ["ccTribal"],
  },
  "tribal-covered-ca": {
    name: "Covered California for tribal members",
    who: "Members of federally recognized tribes.",
    gives: "You can sign up in any month. You can change plans once a month. The Medi-Cal work rule in 2027 does not apply to you.",
    next: "Have proof of tribal membership ready. Then call Covered California.",
    phone: F.ccPhone.value, phoneLabel: "Covered California", web: ["CoveredCA.com", F.ccTribal.sourceUrl], facts: ["ccTribal", "wrExempt"],
  },
} satisfies Record<string, Program>;

export type ProgramKey = keyof typeof PROGRAMS;
export const program = (k: ProgramKey): Program => PROGRAMS[k];
