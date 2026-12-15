/**
 * data/partners.ts
 *
 * Sites that use MediGuide with patients or clients. EMPTY until real partners
 * agree to be listed. A site's link is /start?site=<slug>.
 *
 * To add a site, copy this example and replace every value:
 *
 *   {
 *     slug: "my-clinic",                     // letters, numbers and dashes
 *     name: "My Clinic",                     // shown as "You're at My Clinic"
 *     countySlug: "sacramento",              // from data/counties.ts
 *     helpText: "Ask the front desk for an enrollment helper.",
 *     helpTextEs: "Pregunte en recepción por un ayudante de inscripción.",
 *     hours: "Saturdays, 9 a.m. to noon",
 *     phone: "916-000-0000",
 *     showAsPartner: false,                  // true lists the name on the homepage
 *   },
 */
export type PartnerSite = {
  slug: string;
  name: string;
  countySlug: string;
  helpText: string;
  helpTextEs?: string;
  hours?: string;
  phone?: string;
  showAsPartner: boolean;
};

export const PARTNERS: PartnerSite[] = [];

export const getPartner = (slug: string | null | undefined) => PARTNERS.find((p) => p.slug === slug);
