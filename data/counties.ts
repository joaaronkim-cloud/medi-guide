/**
 * data/counties.ts
 *
 * All 58 California counties: the social services agency that takes Medi-Cal
 * and CalFresh applications, its main phone number, and its website.
 *
 * Phone numbers come from the California Department of Social Services county
 * directory. `confirmed: true` means the same number was also found on the
 * county's own website on the check date. `confirmed: false` means the county
 * site could not be read or did not show it; see TODO-FOR-AARON.md.
 * If `website` is null the UI sends people to BenefitsCal instead.
 */
export type County = {
  slug: string;
  name: string;
  agency: string;
  phone: string;
  website: string | null;
  confirmed: boolean;
  sourceUrl: string;
  lastVerified: string;
};

const DIRECTORY = "https://www.cdss.ca.gov/county-offices";
const CHECKED = "2026-12-15";

const ROWS: [name: string, agency: string, phone: string, website: string, confirmed: 0 | 1][] = [
  ["Alameda", "Alameda County Social Services Agency", "1-888-999-4772", "https://socialservices.alamedacountyca.gov/", 0],
  ["Alpine", "Alpine County Social Services", "530-694-2235", "https://www.alpinecountyca.gov/552/Health-Human-Services", 0],
  ["Amador", "Amador County Social Services", "209-223-6550", "https://www.amadorcounty.gov/services/social-services", 0],
  ["Butte", "Butte County Employment and Social Services", "1-877-410-8803", "https://www.buttecounty.net/", 0],
  ["Calaveras", "Calaveras County Works and Human Services", "209-754-6448", "https://www.calaverascounty.gov/hhsa/HHSA/Human-Services", 1],
  ["Colusa", "Colusa County Health and Human Services", "530-458-0250", "https://www.countyofcolusaca.gov/26/Health-Human-Services", 1],
  ["Contra Costa", "Contra Costa County Employment and Human Services", "1-866-663-3225", "https://ehsd.org/", 1],
  ["Del Norte", "Del Norte County Health and Human Services", "707-464-3191", "https://www.co.del-norte.ca.us/departments/health-human-services", 1],
  ["El Dorado", "El Dorado County Health and Human Services Agency", "530-642-7300", "https://www.eldoradocounty.ca.gov/Health-Well-Being", 0],
  ["Fresno", "Fresno County Department of Social Services", "1-855-832-8082", "https://www.fresnocountyca.gov/Departments/Social-Services", 0],
  ["Glenn", "Glenn County Health and Human Services", "530-934-6514", "https://www.countyofglenn.net/", 0],
  ["Humboldt", "Humboldt County Social Services", "1-877-410-8809", "https://humboldtgov.org/332/Social-Services", 1],
  ["Imperial", "Imperial County Department of Social Services", "760-337-6800", "https://www.imperialcountysocialservices.org/", 1],
  ["Inyo", "Inyo County Health and Human Services", "760-872-1394", "https://www.inyocounty.us/HHS", 0],
  ["Kern", "Kern County Department of Human Services", "661-631-6807", "https://www.kcdhs.org/", 0],
  ["Kings", "Kings County Human Services Agency", "1-877-410-8813", "https://www.countyofkingsca.gov/departments/human-services-agency", 0],
  ["Lake", "Lake County Social Services", "707-995-4200", "https://www.lakecountyca.gov/1697/Employment-Services", 1],
  ["Lassen", "Lassen WORKs", "530-251-8152", "", 0],
  ["Los Angeles", "Los Angeles County Department of Public Social Services (DPSS)", "1-866-613-3777", "https://dpss.lacounty.gov/en.html", 1],
  ["Madera", "Madera County Social Services", "559-675-2300", "https://www.maderacounty.com/government/social-services", 0],
  ["Marin", "Marin County Health and Human Services", "1-877-410-8817", "https://www.marinhhs.org/public-assistance", 1],
  ["Mariposa", "Mariposa County Human Services", "1-800-549-6741", "https://www.mariposacounty.gov/78/Human-Services-Division", 1],
  ["Mendocino", "Mendocino County Social Services", "707-463-7700", "https://www.mendocinocounty.gov/departments/social-services", 0],
  ["Merced", "Merced County Human Services Agency", "209-385-3000", "https://www.countyofmerced.com/", 0],
  ["Modoc", "Modoc County Social Services", "530-233-6501", "https://www.countyofmodoc.gov/615/Social-Services", 0],
  ["Mono", "Mono County Social Services", "760-924-1770", "https://www.monocounty.ca.gov/", 0],
  ["Monterey", "Monterey County Department of Social Services", "831-755-4448", "https://www.countyofmonterey.gov/government/departments-i-z/social-services", 0],
  ["Napa", "Napa County Health and Human Services", "1-800-464-4214", "https://www.napacounty.gov/", 0],
  ["Nevada", "Nevada County Health and Human Services Agency", "1-888-809-1340", "https://www.nevadacountyca.gov/", 0],
  ["Orange", "Orange County Social Services Agency", "1-800-281-9799", "https://www.ssa.ocgov.com/", 1],
  ["Placer", "Placer County Health and Human Services", "1-888-385-5160", "https://www.placer.ca.gov/2096/Human-Services", 0],
  ["Plumas", "Plumas County Social Services", "530-283-6350", "https://www.plumascounty.us/94/Social-Services", 1],
  ["Riverside", "Riverside County Department of Public Social Services", "1-877-410-8827", "https://rivcodpss.org/", 0],
  ["Sacramento", "Sacramento County Department of Human Assistance", "1-800-560-0976", "https://ha.saccounty.gov/us/en/contact-us.html", 1],
  ["San Benito", "San Benito County Health and Human Services Agency", "831-636-4180", "https://hhsa.sanbenitocountyca.gov/", 1],
  ["San Bernardino", "San Bernardino County Transitional Assistance Department", "1-877-410-8829", "https://wp.sbcounty.gov/tad/", 1],
  ["San Diego", "San Diego County Health and Human Services Agency", "1-866-262-9881", "https://www.sandiegocounty.gov/hhsa/programs/ssp/access.html", 1],
  ["San Francisco", "San Francisco Human Services Agency", "1-855-355-5757", "https://www.sfhsa.org/contact-us", 1],
  ["San Joaquin", "San Joaquin County Human Services Agency", "209-468-1000", "https://www.sjchsa.org/", 1],
  ["San Luis Obispo", "San Luis Obispo County Department of Social Services", "805-781-1600", "https://www.slocounty.ca.gov/departments/social-services", 0],
  ["San Mateo", "San Mateo County Human Services Agency", "1-800-223-8383", "https://www.smcgov.org/hsa", 0],
  ["Santa Barbara", "Santa Barbara County Department of Social Services", "1-866-404-4007", "https://www.countyofsb.org/", 0],
  ["Santa Clara", "Santa Clara County Social Services Agency", "408-758-3800", "https://ssa.santaclaracounty.gov/", 0],
  ["Santa Cruz", "Santa Cruz County Human Services Department", "1-888-421-8080", "https://santacruzhumanservices.org/", 0],
  ["Shasta", "Shasta County Health and Human Services", "1-877-652-0731", "https://www.shastacounty.gov/hhsa", 0],
  ["Sierra", "Sierra County Social Services", "530-289-3711", "https://www.sierracounty.ca.gov/306/Public-Assistance", 1],
  ["Siskiyou", "Siskiyou County Social Services Division", "530-841-2700", "https://www.siskiyoucounty.gov/", 0],
  ["Solano", "Solano County Health and Social Services", "1-800-400-6001", "https://www.solanocounty.gov/government/health-social-services-hss", 0],
  ["Sonoma", "Sonoma County Human Services Department", "707-565-5800", "https://sonomacounty.gov/health-and-human-services/human-services-x117989", 1],
  ["Stanislaus", "Stanislaus County Community Services Agency", "209-558-2500", "https://www.csa-stanislaus.com/", 1],
  ["Sutter", "Sutter County Health and Human Services", "1-877-652-0735", "https://www.sutter.gov/government/county-departments/health-and-human-services", 0],
  ["Tehama", "Tehama County Department of Social Services", "530-527-1911", "https://www.tcdss.org/", 1],
  ["Trinity", "Trinity County Health and Human Services", "530-623-1265", "https://www.trinitycounty.org/251/Public-Assistance", 0],
  ["Tulare", "Tulare County Health and Human Services Agency", "1-800-540-6880", "https://tchhsa.org/", 0],
  ["Tuolumne", "Tuolumne County Social Services", "209-533-5711", "https://www.tuolumnecounty.ca.gov/277/Social-Services", 0],
  ["Ventura", "Ventura County Human Services Agency", "1-888-472-4463", "https://venturacounty.gov/human-services-agency/", 0],
  ["Yolo", "Yolo County Health and Human Services Agency", "1-855-278-1594", "https://www.yolocounty.gov/government/general-government-departments/health-human-services/contact-us", 0],
  ["Yuba", "Yuba County Health and Human Services", "1-877-652-0739", "https://www.yuba.gov/departments/health_and_human_services/index.php", 1],
];

export const slugify = (name: string) => name.toLowerCase().replace(/ /g, "-");

export const COUNTIES: County[] = ROWS.map(([name, agency, phone, website, confirmed]) => ({
  slug: slugify(name),
  name,
  agency,
  phone,
  website: website || null,
  confirmed: confirmed === 1,
  sourceUrl: confirmed && website ? website : DIRECTORY,
  lastVerified: CHECKED,
}));

export const getCounty = (slug: string | null | undefined): County | undefined =>
  COUNTIES.find((c) => c.slug === slug);
