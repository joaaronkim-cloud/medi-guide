/** Paper handouts. Each one is made to fit a single Letter page. Spanish needs a human check. */
import { FACTS as F, formatDate, money } from "./facts";
import { bringBasics } from "./programText";
import type { Lang } from "@/lib/answers";

export type DocBlock = { h: string; p?: string; list?: string[]; check?: boolean };
export type PrintDoc = {
  lang: Lang;
  title: string;
  big?: boolean;
  lead: string;
  qr: string;
  qrText: string;
  blocks: DocBlock[];
  /** Pocket cards repeat four times on a page. */
  cards?: boolean;
  foot: string;
};

const foot = {
  en: "MediGuide.health is a free, independent guide built by a student. It is not part of any agency. Not legal or medical advice.",
  es: "MediGuide.health es una guía gratis e independiente hecha por un estudiante. No es parte de ninguna agencia. No es consejo legal ni médico.",
};
const start = (l: Lang) => formatDate(F.wrStartNew.value, l);
const member = (l: Lang) => formatDate(F.wrStartMember.value, l);

export const PRINT_DOCS: Record<string, PrintDoc> = {
  flyer: {
    lang: "en", big: true, title: "Find benefits you may be missing", lead: "3 minutes, free, private.",
    qr: "/find-my-benefits", qrText: "Point your phone camera here. Or go to MediGuide.health",
    blocks: [{ h: "You may find help with", list: ["Food money", "Doctor, dental and medicine", "Your Medicare bill", "Cash and help at home"] }, { h: "No name. No account.", p: "No phone? Ask the front desk, or dial 2-1-1." }],
    foot: foot.en,
  },
  "flyer-es": {
    lang: "es", big: true, title: "Encuentre beneficios que le pueden faltar", lead: "3 minutos, gratis, privado.",
    qr: "/find-my-benefits?lang=es", qrText: "Apunte la cámara de su teléfono aquí. O visite MediGuide.health",
    blocks: [{ h: "Puede encontrar ayuda con", list: ["Dinero para comida", "Doctor, dentista y medicinas", "Su cuenta de Medicare", "Dinero en efectivo y ayuda en casa"] }, { h: "Sin nombre. Sin cuenta.", p: "¿Sin teléfono? Pregunte en recepción o marque 2-1-1." }],
    foot: foot.es,
  },
  "medi-cal-2027": {
    lang: "en", title: "Medi-Cal is changing in 2027", lead: "New rules for some adults ages 19 to 64. Many people are excused.",
    qr: "/medi-cal-2027", qrText: "Scan for a 3-question check",
    blocks: [
      { h: "When", p: `${start("en")} if you are new to Medi-Cal. ${member("en")} if you have it now. California has asked for a delay. Plan for these dates until you hear more.` },
      { h: "The work rule: do one of these each month", list: [`Earn ${money(F.wrIncome.value)} or more before taxes`, `Work, volunteer or train for ${F.wrHours.value} hours`, "Go to school at least half-time"] },
      { h: "You are likely excused if you", list: ["Are pregnant, or were in the last 12 months", "Care for a child 13 or younger, or a disabled person", "Have a disability or serious health problem", "Have Medicare, or are 65 or older", "Are in drug or alcohol treatment", "Are American Indian or Alaska Native", "Were in foster care and are under 26"] },
      { h: "Do this now", check: true, list: ["Call your county. Check your phone number and address.", "Open every letter. Some adults will renew every 6 months.", "Save pay stubs and volunteer logs.", `Questions? Medi-Cal help line: ${F.mcHelpline.value}`] },
    ],
    foot: foot.en,
  },
  "medi-cal-2027-es": {
    lang: "es", title: "Medi-Cal cambia en 2027", lead: "Reglas nuevas para algunos adultos de 19 a 64 años. Muchas personas están exentas.",
    qr: "/medi-cal-2027", qrText: "Escanee para más información (en inglés)",
    blocks: [
      { h: "Cuándo", p: `${start("es")} si es nuevo en Medi-Cal. ${member("es")} si ya lo tiene. California pidió un retraso. Prepárese para estas fechas hasta saber más.` },
      { h: "La regla de trabajo: haga una de estas cada mes", list: [`Ganar ${money(F.wrIncome.value)} o más antes de impuestos`, `Trabajar, ser voluntario o capacitarse ${F.wrHours.value} horas`, "Estudiar al menos medio tiempo"] },
      { h: "Probablemente está exento si", list: ["Está embarazada, o lo estuvo en los últimos 12 meses", "Cuida a un niño de 13 años o menos, o a una persona con discapacidad", "Tiene una discapacidad o un problema de salud serio", "Tiene Medicare, o tiene 65 años o más", "Está en tratamiento por drogas o alcohol", "Es indígena americano o nativo de Alaska", "Estuvo en cuidado de crianza y tiene menos de 26 años"] },
      { h: "Haga esto ahora", check: true, list: ["Llame a su condado. Revise su teléfono y dirección.", "Abra todas las cartas. Algunos adultos renovarán cada 6 meses.", "Guarde talones de pago y registros de voluntariado.", `¿Preguntas? Línea de Medi-Cal: ${F.mcHelpline.value}`] },
    ],
    foot: foot.es,
  },
  "what-to-bring": {
    lang: "en", cards: true, title: "What to bring when you apply", lead: "Go even if something is missing.",
    qr: "/find-my-benefits", qrText: "MediGuide.health",
    blocks: [{ h: "", check: true, list: [...bringBasics.en, "Letters from the county, if you have any"] }], foot: `CalFresh and Medi-Cal: ${F.cfPhone.value}. Local help: 2-1-1.`,
  },
  "what-to-bring-es": {
    lang: "es", cards: true, title: "Qué llevar cuando solicite", lead: "Vaya aunque le falte algo.",
    qr: "/find-my-benefits?lang=es", qrText: "MediGuide.health",
    blocks: [{ h: "", check: true, list: [...bringBasics.es, "Cartas del condado, si tiene"] }], foot: `CalFresh y Medi-Cal: ${F.cfPhone.value}. Ayuda local: 2-1-1.`,
  },
  "volunteer-guide": {
    lang: "en", title: "Volunteer guide: a benefits check in 5 minutes", lead: "For clinic volunteers, front desk staff and community health workers.",
    qr: "/find-my-benefits", qrText: "Open the check",
    blocks: [
      { h: "Say this first", p: "\"Would you like to see if you are missing any benefits? It takes about 3 minutes. We do not ask your name, and you can stop any time.\"" },
      { h: "Do the check together", list: ["Let the person hold the phone if they want to. Read the questions out loud if that helps.", "A guess is fine for income. \"I'm not sure\" works too.", "The immigration question can be skipped. Do not push, and do not write the answer down."] },
      { h: "Before they leave", check: true, list: ["Read the first \"Do this next\" step out loud.", "Text, print or save the plan. Ask which one they want.", "Help them make the first call now, if there is time.", "Tell them these are estimates. The county decides."] },
      { h: "Please do not", list: ["Promise that someone will get a benefit.", "Give legal or immigration advice. Hand off to a lawyer.", "Keep names, phone numbers or photos of someone's plan.", "Leave a plan open on a shared computer. Tap \"Start over.\""] },
      { h: "Know these numbers", p: `Local help 2-1-1. Crisis line 9-8-8. Medicare help ${F.hicapPhone.value}. Legal help with health coverage ${F.hcaPhone.value}.` },
    ],
    foot: foot.en,
  },
};
