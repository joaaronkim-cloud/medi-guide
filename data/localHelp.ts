/**
 * data/localHelp.ts
 *
 * In-person help, by county. Only places found on a current official page are
 * listed. Hours come from each place's own website when it has one.
 */
export type Place = {
  name: string;
  address: string;
  hours?: string;
  phone?: string;
  note?: string;
  sourceUrl: string;
};

export type LocalHelp = {
  lastVerified: string;
  offices: Place[];
  clinics: Place[];
  hicap: Place;
  ihssPhone: string;
  ihssSourceUrl: string;
  generalAssistance: { text: string; sourceUrl: string };
};

const SAC = "https://ha.saccounty.gov/us/en/contact-us.html";
const YOLO = "https://www.yolocounty.gov/government/general-government-departments/health-human-services/contact-us";
const UCD = "https://health.ucdavis.edu/mdprogram/studentlife/clinics/";
const OLE = "https://olehealth.org/locations/";
const weekdays = "Monday to Friday, 8 a.m. to 4 p.m.";

const hicap: Place = {
  name: "HICAP Services of Northern California",
  address: "505 12th Street, Sacramento, CA 95814",
  phone: "916-376-8915",
  note: "Free Medicare counseling for Sacramento, Yolo and nearby counties. Call first to set a time.",
  sourceUrl: "https://hicapservices.net/",
};

export const LOCAL_HELP: Record<string, LocalHelp> = {
  sacramento: {
    lastVerified: "2026-12-15",
    offices: [
      { name: "South Area (Florin Road)", address: "2450 Florin Road, Sacramento, CA 95822", hours: weekdays, note: "General Assistance is handled here. That desk opens at 7:45 a.m.", sourceUrl: SAC },
      { name: "Fulton Avenue", address: "2700 Fulton Avenue, Sacramento, CA 95821", hours: weekdays, sourceUrl: SAC },
      { name: "Research Drive", address: "3960 Research Drive, Sacramento, CA 95838", hours: weekdays, sourceUrl: SAC },
      { name: "North Highlands", address: "5747 Watt Avenue, North Highlands, CA 95660", hours: weekdays, sourceUrl: SAC },
      { name: "Galt", address: "210 N. Lincoln Way, Galt, CA 95632", hours: weekdays, sourceUrl: SAC },
    ],
    clinics: [
      { name: "The Willow Clinic", address: "1400 N. A Street, Building A, Sacramento, CA 95811", hours: "Saturdays, 9 to 11:30 a.m.", phone: "916-572-4502", note: "For people who are living outside or without stable housing. First come, first served. No insurance or papers needed.", sourceUrl: "https://www.willowclinic.org/" },
      { name: "Clínica Tepati", address: "1820 J Street, Sacramento, CA", hours: "Saturdays from 8 a.m.", phone: "916-209-0912", note: "Primary care in Spanish and English.", sourceUrl: UCD },
      { name: "Paul Hom Asian Clinic", address: "6341 Folsom Blvd., Sacramento, CA 95819", hours: "Saturdays, 8 a.m. to noon", phone: "916-318-8302", note: "Free care in several Asian languages and English.", sourceUrl: "https://www.paulhomasianclinic.org/" },
      { name: "Imani Clinic", address: "2425 Alhambra Blvd., Sacramento, CA 95817", hours: "Saturdays, 9 a.m. to 1 p.m.", phone: "916-475-9582", note: "Walk-ins until 11 a.m. if there is room.", sourceUrl: "https://www.imaniclinic.org/" },
      { name: "Shifa Clinic", address: "419 V Street, Sacramento, CA 95818", hours: "Sundays, 8 a.m. to noon", phone: "916-441-6008", note: "Free care in many languages.", sourceUrl: "https://shifaclinic.org/" },
      { name: "Joan Viteri Memorial Clinic", address: "3647 40th Street, Sacramento, CA 95817", hours: "Saturdays, 1 to 5 p.m.", phone: "916-456-4849", note: "Welcomes people who use drugs, sex workers and LGBTQ patients.", sourceUrl: UCD },
      { name: "Bayanihan Clinic", address: "3030 Explorer Drive, Rancho Cordova, CA 95670", hours: "Saturdays, 8 a.m. to noon", phone: "916-234-6773", sourceUrl: UCD },
      { name: "RIVER Clinic (children)", address: "3535 65th Street, Building C, Sacramento, CA 95820", hours: "1st and 3rd Saturdays, 9 a.m. to 1 p.m.", phone: "530-564-8439", note: "Walk-ins welcome.", sourceUrl: UCD },
      { name: "One Community Health", address: "1500 21st Street, Sacramento, CA", phone: "916-443-3299", note: "Open on weekdays. A community health center that sees people whether or not they can pay.", sourceUrl: "https://onecommunityhealth.com/" },
    ],
    hicap,
    ihssPhone: "916-874-9471",
    ihssSourceUrl: "https://dcfas.saccounty.gov/content/dam/dcfas/docs/sas/IHSS-Brochure-2026.pdf",
    generalAssistance: {
      text: "General Assistance is county cash aid for adults 18 or older with no other way to support themselves. If the county finds you can work, it can last up to 90 days in a year. If a disability keeps you from working, it can last longer. Apply in person at 2450 Florin Road.",
      sourceUrl: "https://ha.saccounty.gov/us/en/benefits/general_assistance.html",
    },
  },
  yolo: {
    lastVerified: "2026-12-15",
    offices: [
      { name: "Woodland", address: "25 N. Cottonwood Street, Woodland, CA 95695", hours: weekdays, note: "Go in the morning for General Assistance. The county has listed 8 a.m. to noon for those applications.", sourceUrl: YOLO },
      { name: "West Sacramento", address: "500-A Jefferson Blvd., Suite 100, West Sacramento, CA 95605", hours: weekdays, sourceUrl: YOLO },
      { name: "Winters", address: "111 E. Grant Avenue, Winters, CA 95694", hours: "Call first to check the hours.", sourceUrl: YOLO },
    ],
    clinics: [
      { name: "Knights Landing One Health Center", address: "9586 Mill Street, Knights Landing, CA 95645", hours: "1st and 3rd Sundays from 8 a.m.", phone: "530-421-8061", note: "Free UC Davis student-run clinic. Focus on farmworkers, women and teens.", sourceUrl: UCD },
      { name: "CommuniCare+OLE, Davis", address: "2051 John Jones Road, Davis, CA 95616", phone: "1-866-268-4489", note: "Community health center. Call for a visit.", sourceUrl: OLE },
      { name: "CommuniCare+OLE, Woodland", address: "215 W. Beamer Street, Woodland, CA 95695", phone: "1-866-268-4489", sourceUrl: OLE },
      { name: "CommuniCare+OLE, West Sacramento", address: "500 Jefferson Blvd., West Sacramento, CA 95605", phone: "1-866-268-4489", sourceUrl: OLE },
    ],
    hicap,
    ihssPhone: "530-661-2955",
    ihssSourceUrl: "https://www.yolocounty.gov/Home/Components/ServiceDirectory/ServiceDirectory/138/3389",
    generalAssistance: {
      text: "General Assistance is county cash aid for adults with very little income. If you are able to work, it is limited to 3 months in a year. The dollar amounts we found were from 2019, so ask the county for the current ones.",
      sourceUrl: "https://www.yolocounty.gov/government/general-government-departments/health-human-services/welfare/general-assistance",
    },
  },
};
