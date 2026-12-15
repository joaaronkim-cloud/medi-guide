/**
 * data/photos.ts
 *
 * Photos used on the site. Full credits: public/images/CREDITS.md and /about.
 * If a photo is not listed here, its spot on the page stays empty.
 */
import type { StaticImageData } from "next/image";

export type PhotoInfo = { src: StaticImageData; alt: string; author: string; license: string; licenseUrl: string; sourceUrl: string };
export type PhotoId = "baby" | "mail" | "senior" | "bus" | "family" | "care" | "sacramento" | "market" | "clinic";

export const PHOTOS: Partial<Record<PhotoId, PhotoInfo>> = {};
