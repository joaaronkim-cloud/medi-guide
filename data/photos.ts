/**
 * data/photos.ts
 *
 * Photos used on the site. Full credits: public/images/CREDITS.md and /about.
 * If a photo is not listed here, its spot on the page stays empty.
 */
import type { StaticImageData } from "next/image";
import baby from "@/public/images/baby.webp";
import mail from "@/public/images/mail.webp";
import senior from "@/public/images/senior.webp";
import family from "@/public/images/family.webp";
import care from "@/public/images/care.webp";
import bus from "@/public/images/bus.webp";
import sacramento from "@/public/images/sacramento.webp";

/** focus: the CSS object-position that keeps the subject in view when the photo is cropped square. */
export type PhotoInfo = { src: StaticImageData; focus?: string; alt: string; author: string; license: string; licenseUrl: string; sourceUrl: string };
export type PhotoId = "baby" | "mail" | "senior" | "family" | "care" | "bus" | "sacramento";

export const PHOTOS: Partial<Record<PhotoId, PhotoInfo>> = {
  baby: { src: baby, focus: "36% 50%", alt: "A father reads a picture book with a baby on his lap.", author: "Picsea", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", sourceUrl: "https://unsplash.com/photos/EQlTyDZRx7U" },
  mail: { src: mail, focus: "50% 55%", alt: "Someone sorts forms on a table next to a phone calculator.", author: "Kelly Sikkema", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", sourceUrl: "https://unsplash.com/photos/xoU52jUVUXA" },
  senior: { src: senior, focus: "45% 60%", alt: "Reading glasses resting on an open book.", author: "Nick Hillier", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", sourceUrl: "https://unsplash.com/photos/QsBTYwxjzUU" },
  family: { src: family, focus: "62% 50%", alt: "Peppers, greens and tomatoes on tables at an outdoor market.", author: "Sean Nufer", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", sourceUrl: "https://unsplash.com/photos/11dJNhmL5vk" },
  care: { src: care, focus: "62% 55%", alt: "A younger hand holds an older hand.", author: "Marco J Haenssgen", license: "Unsplash License", licenseUrl: "https://unsplash.com/license", sourceUrl: "https://unsplash.com/photos/upzvTKNliRM" },
  bus: { src: bus, focus: "38% 62%", alt: "Two Sacramento city buses at a stop under a wide sky.", author: "Evan0512", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:SacRT_2201_and_2209_at_Arden_Fair_bus_stop.jpg" },
  sacramento: { src: sacramento, alt: "A cyclist stops by the river to look at Tower Bridge in Sacramento.", author: "Tony Webster", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Tower_Bridge_Cyclist,_Sacramento_(25466843954).jpg" },
};
