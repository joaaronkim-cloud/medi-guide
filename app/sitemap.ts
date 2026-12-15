import type { MetadataRoute } from "next";
import { COUNTIES } from "@/data/counties";
import { lastChecked } from "@/data/facts";
import { SITE } from "@/lib/site";

const PATHS = ["", "/find-my-benefits", "/medi-cal-2027", "/hidden-benefits", "/by-situation", "/by-age", "/by-age/kids-teens", "/by-age/young-adults", "/by-age/adults", "/by-age/seniors", "/help", "/county", "/partners", "/sources", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = lastChecked();
  return [...PATHS, ...COUNTIES.map((c) => `/county/${c.slug}`)].map((p) => ({ url: SITE + p, lastModified }));
}
