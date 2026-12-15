/**
 * data/programText.ts
 *
 * Words for each result card, in English and Spanish. Numbers come from
 * data/facts.ts and from the result itself, never typed here.
 * Spanish strings still need a human check. See TODO-FOR-AARON.md.
 */
import { FACTS as F, formatDate, money, type FactKey } from "./facts";
import type { County } from "./counties";
import { LOCAL_HELP } from "./localHelp";
import type { Lang } from "@/lib/answers";
import type { ProgramId, ReasonId, Result } from "@/lib/eligibility";

export type Action = { label: string; href: string };

export type CardText = {
  name: string;
  gives: string;
  /** One concrete step. */
  next: string;
  /** Short version for a text message. */
  short: string;
  phone?: string;
  phoneLabel?: string;
  web?: Action;
  /** Show the county office line on this card. */
  countyOffice?: boolean;
  bring?: string[];
  notes?: string[];
  valueLabel?: string;
  source: FactKey;
  more?: Action;
};

const BENEFITSCAL: Action = { label: "BenefitsCal.com", href: "https://benefitscal.com/" };
const m = (n: number | undefined) => (n === undefined ? "" : money(n));

export const bringBasics: Record<Lang, string[]> = {
  en: [
    "A photo ID if you have one",
    "Pay stubs or letters that show what you get each month",
    "Rent and utility bills, if you pay them",
    "Social Security numbers for the people applying, if they have them",
  ],
  es: [
    "Una identificación con foto, si tiene",
    "Talones de pago o cartas que muestren lo que recibe cada mes",
    "Recibos de renta y servicios, si los paga",
    "Números de Seguro Social de quienes solicitan, si los tienen",
  ],
};

export function cardText(r: Result, county: County, lang: Lang): CardText {
  const es = lang === "es";
  const t = (en: string, sp: string) => (es ? sp : en);
  const cPhone = county.phone;
  const callCounty = t(`${county.name} County`, `Condado de ${county.name}`);
  const basics = bringBasics[lang];
  const limit = r.limit;
  const ihssPhone = LOCAL_HELP[county.slug]?.ihssPhone ?? cPhone;
  const onMediCal = r.reasons.includes("has-medi-cal");

  const table: Record<ProgramId, () => CardText> = {
    calfresh: () => ({
      name: t("CalFresh food money", "Dinero para comida de CalFresh"),
      gives: t("Money every month on a card you use at the grocery store.", "Dinero cada mes en una tarjeta para comprar comida en la tienda."),
      next: t(
        `Apply at BenefitsCal.com, or call ${callCounty} and say "I want to apply for CalFresh."`,
        `Solicite en BenefitsCal.com, o llame al ${callCounty} y diga "Quiero solicitar CalFresh".`),
      short: t(`CalFresh: apply at BenefitsCal.com or call ${cPhone}`, `CalFresh: solicite en BenefitsCal.com o llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, web: BENEFITSCAL, countyOffice: true, bring: basics,
      valueLabel: r.estimate ? undefined : t(`Up to ${m(r.shown)} a month for your household size`, `Hasta ${m(r.shown)} al mes para el tamaño de su hogar`),
      notes: [
        ...(r.flags.includes("cf-work-rule") ? [t(
          `Work rule: some adults ages 18 to 64 must work, volunteer or study about ${F.cfWorkRule.value} hours a month to keep CalFresh past 3 months. Many people are excused. Ask the county if you are.`,
          `Regla de trabajo: algunos adultos de 18 a 64 años deben trabajar, ser voluntarios o estudiar unas ${F.cfWorkRule.value} horas al mes para tener CalFresh más de 3 meses. Muchas personas están exentas. Pregunte al condado.`)] : []),
        ...(r.flags.includes("cf-work-paused") ? [t(
          "Your county has the CalFresh work rule on pause through October 31, 2027.",
          "En su condado, la regla de trabajo de CalFresh está en pausa hasta el 31 de octubre de 2027.")] : []),
        ...(r.flags.includes("mixed-status") ? [t(
          "The amount depends on which people in your home can be counted. You can apply for your children even if you do not apply for yourself.",
          "La cantidad depende de qué personas en su hogar cuentan. Puede solicitar para sus hijos aunque usted no solicite para sí.")] : []),
      ],
      source: "cfMax",
    }),
    msp: () => ({
      name: t("Medicare Savings Program", "Programa de Ahorros de Medicare"),
      gives: t("The state pays your Medicare Part B premium, so your Social Security check goes up.", "El estado paga su prima de la Parte B de Medicare, y su cheque del Seguro Social sube."),
      next: t(
        `Call ${callCounty} and say "I want to apply for a Medicare Savings Program." You can apply even if you were turned down for Medi-Cal.`,
        `Llame al ${callCounty} y diga "Quiero solicitar un Programa de Ahorros de Medicare". Puede solicitar aunque le hayan negado Medi-Cal.`),
      short: t(`Medicare Savings Program: call ${cPhone} and ask to apply`, `Programa de Ahorros de Medicare: llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, countyOffice: true,
      bring: es
        ? ["Su tarjeta de Medicare", "Su carta del Seguro Social con su cantidad mensual", "Estados de cuenta del banco"]
        : ["Your Medicare card", "Your Social Security letter that shows your monthly amount", "Bank statements"],
      notes: [t(
        `There is also a limit on savings and property (${m(F.mspAssetsCa.value)} for one person). The home you live in is often handled differently, so ask.`,
        `También hay un límite de ahorros y propiedades (${m(F.mspAssetsCa.value)} para una persona). La casa donde vive a menudo se trata diferente, así que pregunte.`)],
      valueLabel: r.estimate ? undefined : t(`Worth ${m(r.shown)} a month`, `Vale ${m(r.shown)} al mes`),
      source: "mspSingle",
    }),
    "medi-cal": () => ({
      name: "Medi-Cal",
      gives: t("Free or low-cost health coverage: doctors, hospital, medicine, mental health, dental and glasses.", "Cobertura médica gratis o de bajo costo: doctores, hospital, medicinas, salud mental, dentista y lentes."),
      next: t(`Apply at BenefitsCal.com or call ${callCounty}. You can apply any day of the year.`, `Solicite en BenefitsCal.com o llame al ${callCounty}. Puede solicitar cualquier día del año.`),
      short: t(`Medi-Cal: apply at BenefitsCal.com or call ${cPhone}`, `Medi-Cal: solicite en BenefitsCal.com o llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, web: BENEFITSCAL, countyOffice: true, bring: basics,
      notes: [t(
        `The county has up to ${F.mcDecisionDays.value} days to decide. If you need care now, ask a hospital or clinic about "presumptive eligibility." That means short-term Medi-Cal while you wait.`,
        `El condado tiene hasta ${F.mcDecisionDays.value} días para decidir. Si necesita atención ahora, pregunte en un hospital o clínica por la "elegibilidad presunta". Es Medi-Cal temporal mientras espera.`)],
      source: "mcAdultMonthly",
    }),
    "medi-cal-pregnancy": () => ({
      name: t("Medi-Cal for pregnancy", "Medi-Cal para el embarazo"),
      gives: t("Care while you are pregnant, the birth, and care for a full year after. The income limit is higher, and immigration status does not matter.", "Atención durante el embarazo, el parto y un año completo después. El límite de ingresos es más alto y no importa su estatus migratorio."),
      next: t("Ask a clinic today for \"presumptive eligibility for pregnant people.\" It can cover visits right away. Then apply at BenefitsCal.com.", "Pida hoy en una clínica la \"elegibilidad presunta para personas embarazadas\". Puede cubrir visitas de inmediato. Luego solicite en BenefitsCal.com."),
      short: t(`Pregnancy Medi-Cal: ask a clinic about presumptive eligibility today, then call ${cPhone}`, `Medi-Cal de embarazo: pregunte hoy en una clínica por la elegibilidad presunta y llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, web: BENEFITSCAL, countyOffice: true, bring: basics,
      source: "mcPregMonthly",
    }),
    "medi-cal-kids": () => ({
      name: t("Medi-Cal for children", "Medi-Cal para niños"),
      gives: t("Checkups, shots, dental, glasses and mental health care for anyone under 19. Immigration status does not matter.", "Chequeos, vacunas, dentista, lentes y salud mental para menores de 19 años. No importa el estatus migratorio."),
      next: t(`Apply at BenefitsCal.com or call ${callCounty}. Children can qualify when their parents do not.`, `Solicite en BenefitsCal.com o llame al ${callCounty}. Los niños pueden calificar aunque los padres no.`),
      short: t(`Children's Medi-Cal: apply at BenefitsCal.com or call ${cPhone}`, `Medi-Cal para niños: solicite en BenefitsCal.com o llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, web: BENEFITSCAL, countyOffice: true, bring: basics,
      source: "mcKidMonthly",
    }),
    "covered-ca": () => ({
      name: "Covered California",
      gives: limit
        ? t("A private health plan, with help to pay for it.", "Un plan de salud privado, con ayuda para pagarlo.")
        : t("A private health plan. At your income you would pay the full price.", "Un plan de salud privado. Con sus ingresos pagaría el precio completo."),
      next: t("Call Covered California and ask for a free enrollment helper, or compare prices at CoveredCA.com.", "Llame a Covered California y pida un ayudante de inscripción gratis, o compare precios en CoveredCA.com."),
      short: t(`Covered California: call ${F.ccPhone.value}${r.deadline?.date ? ` by ${formatDate(r.deadline.date)}` : ""}`, `Covered California: llame al ${F.ccSpanishPhone.value}${r.deadline?.date ? ` antes del ${formatDate(r.deadline.date, "es")}` : ""}`),
      phone: es ? F.ccSpanishPhone.value : F.ccPhone.value, phoneLabel: "Covered California",
      web: { label: "CoveredCA.com", href: "https://www.coveredca.com/" },
      bring: basics,
      valueLabel: r.shown ? t(`You would pay about ${m(r.shown)} a month or less for the standard Silver plan`, `Pagaría unos ${m(r.shown)} al mes o menos por el plan Silver estándar`) : undefined,
      notes: [
        ...(r.flags.includes("state-help") ? [t("California adds extra money at your income, so your price may be lower than this.", "California agrega dinero extra con sus ingresos, así que su precio puede ser más bajo.")] : []),
        ...(r.flags.includes("silver") ? [t("Look at Silver plans first. At your income, they also lower what you pay at the doctor.", "Mire primero los planes Silver. Con sus ingresos, también bajan lo que paga en el doctor.")] : []),
        ...(r.flags.includes("mixed-status") ? [t("In 2027, only some immigration statuses get help with the price. Green card holders still do. Ask before you pick a plan.", "En 2027, solo algunos estatus migratorios reciben ayuda con el precio. Las personas con tarjeta verde todavía la reciben. Pregunte antes de elegir un plan.")] : []),
      ],
      source: "ccContribution",
    }),
    "medicare-signup": () => ({
      name: t("Medicare sign-up", "Inscripción en Medicare"),
      gives: t("Federal health coverage that starts at 65. Signing up late can add a fee that never goes away.", "Cobertura médica federal que empieza a los 65. Inscribirse tarde puede agregar un cargo que nunca se quita."),
      next: t("Call HICAP. A free counselor will tell you which sign-up window fits you and if you can avoid the late fee.", "Llame a HICAP. Un consejero gratis le dirá qué período de inscripción le toca y si puede evitar el cargo."),
      short: t(`Medicare: call HICAP at ${F.hicapPhone.value} for free help signing up`, `Medicare: llame a HICAP al ${F.hicapPhone.value} para ayuda gratis`),
      phone: F.hicapPhone.value, phoneLabel: "HICAP",
      web: { label: "SSA.gov", href: "https://www.ssa.gov/medicare/sign-up" },
      source: "iepMonths",
    }),
    "extra-help": () => ({
      name: t("Extra Help with medicine costs", "Ayuda Adicional para medicinas"),
      gives: t(
        `With Extra Help in 2027 you pay $0 for your drug plan, and no more than ${m(F.ehGeneric.value)} for a generic or ${m(F.ehBrand.value)} for a brand-name drug.`,
        `Con Ayuda Adicional en 2027 paga $0 por su plan de medicinas, y no más de ${m(F.ehGeneric.value)} por una genérica o ${m(F.ehBrand.value)} por una de marca.`),
      next: t("Call HICAP and ask for help with the Extra Help form. If you get a Medicare Savings Program, you get Extra Help without a form.", "Llame a HICAP y pida ayuda con el formulario de Ayuda Adicional. Si recibe un Programa de Ahorros de Medicare, la recibe sin formulario."),
      short: t(`Extra Help with medicine: call HICAP at ${F.hicapPhone.value}`, `Ayuda Adicional para medicinas: llame a HICAP al ${F.hicapPhone.value}`),
      phone: F.hicapPhone.value, phoneLabel: "HICAP",
      web: { label: "SSA.gov", href: "https://www.ssa.gov/medicare/part-d-extra-help" },
      source: "ehGeneric",
    }),
    wic: () => ({
      name: "WIC",
      gives: t("Healthy food each month, breastfeeding help and someone to talk to about feeding your child.", "Comida saludable cada mes, ayuda con la lactancia y alguien con quien hablar sobre la alimentación de su hijo."),
      next: t("Call WIC and ask for the office closest to you.", "Llame a WIC y pida la oficina más cercana."),
      short: t(`WIC food for you and young children: call ${F.wicPhone.value}`, `WIC, comida para usted y sus hijos pequeños: llame al ${F.wicPhone.value}`),
      phone: F.wicPhone.value, phoneLabel: "WIC",
      web: { label: "MyFamily.WIC.ca.gov", href: "https://myfamily.wic.ca.gov/" },
      notes: [t("If you already get Medi-Cal, CalFresh or CalWORKs, you already meet the income rule.", "Si ya recibe Medi-Cal, CalFresh o CalWORKs, ya cumple con la regla de ingresos.")],
      source: "wicMonthly",
    }),
    ihss: () => ({
      name: t("IHSS: paid help at home", "IHSS: ayuda pagada en casa"),
      gives: t("IHSS pays someone to help you at home with things like bathing, cooking and cleaning. It can be a family member.", "IHSS le paga a alguien para ayudarle en casa con cosas como bañarse, cocinar y limpiar. Puede ser un familiar."),
      next: t(`Call ${callCounty} and say "I want to apply for IHSS." A social worker will visit to see what help you need.`, `Llame al ${callCounty} y diga "Quiero solicitar IHSS". Un trabajador social le visitará para ver qué ayuda necesita.`),
      short: t(`IHSS help at home: call ${ihssPhone} and ask for IHSS`, `IHSS, ayuda en casa: llame al ${ihssPhone} y pida IHSS`),
      phone: ihssPhone, phoneLabel: county.agency,
      bring: es ? ["Una lista de las tareas difíciles para usted", "El nombre y teléfono de su doctor"] : ["A list of daily tasks that are hard for you", "Your doctor's name and phone number"],
      notes: [t("You need Medi-Cal to get IHSS. You can ask for both at once.", "Necesita Medi-Cal para recibir IHSS. Puede pedir los dos a la vez.")],
      source: "ihss",
    }),
    ssi: () => ({
      name: t("SSI cash aid", "Ayuda en efectivo de SSI"),
      gives: t("Monthly cash for people 65 or older, or with a disability, who have very little income and savings.", "Dinero mensual para personas de 65 años o más, o con discapacidad, con muy pocos ingresos y ahorros."),
      next: t("Call Social Security and say \"I want to apply for SSI.\" Write down the date you called.", "Llame al Seguro Social y diga \"Quiero solicitar SSI\". Anote la fecha de su llamada."),
      short: t("SSI cash aid: call Social Security at 1-800-772-1213", "SSI: llame al Seguro Social al 1-800-772-1213"),
      phone: "1-800-772-1213", phoneLabel: t("Social Security", "Seguro Social"),
      web: { label: "SSA.gov/ssi", href: "https://www.ssa.gov/ssi" },
      valueLabel: t(`Up to ${m(r.shown)} a month in 2027, and California adds more`, `Hasta ${m(r.shown)} al mes en 2027, y California agrega más`),
      notes: [t("We do not count SSI in your total because Social Security looks closely at health, savings and living situation.", "No contamos SSI en su total porque el Seguro Social revisa con cuidado su salud, ahorros y vivienda.")],
      source: "ssiSingle",
    }),
    calworks: () => ({
      name: t("CalWORKs cash for families", "CalWORKs, dinero para familias"),
      gives: t("Monthly cash and job help for families with children. It can also help with housing if your family has no place to stay.", "Dinero mensual y ayuda de empleo para familias con hijos. También puede ayudar con vivienda si su familia no tiene dónde quedarse."),
      next: t(`Apply at BenefitsCal.com or call ${callCounty}. If this is an emergency, ask about an "immediate need" payment.`, `Solicite en BenefitsCal.com o llame al ${callCounty}. Si es una emergencia, pregunte por un pago de "necesidad inmediata".`),
      short: t(`CalWORKs family cash: call ${cPhone}`, `CalWORKs, dinero para familias: llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, web: BENEFITSCAL, countyOffice: true, bring: basics,
      valueLabel: r.shown ? t(`Up to ${m(r.shown)} a month for your family size in Sacramento County`, `Hasta ${m(r.shown)} al mes para el tamaño de su familia en el Condado de Sacramento`) : undefined,
      notes: [t("We do not add CalWORKs to your total because it changes how much CalFresh you get.", "No sumamos CalWORKs a su total porque cambia cuánto CalFresh recibe.")],
      source: "cwSac",
    }),
    "general-assistance": () => ({
      name: t("General Assistance", "Asistencia General"),
      gives: t("A small monthly cash payment from the county for adults with no income and no children at home. Some counties call it General Relief.", "Un pequeño pago mensual del condado para adultos sin ingresos y sin hijos en casa. Algunos condados lo llaman General Relief."),
      next: t(`Call ${callCounty} and ask how to apply for General Assistance and how much it pays.`, `Llame al ${callCounty} y pregunte cómo solicitar Asistencia General y cuánto paga.`),
      short: t(`General Assistance cash: call ${cPhone}`, `Asistencia General: llame al ${cPhone}`),
      phone: cPhone, phoneLabel: county.agency, countyOffice: true,
      notes: [t("Each county sets its own amount and rules. Some counties ask you to pay it back later, so ask.", "Cada condado decide la cantidad y las reglas. Algunos piden que lo devuelva después, así que pregunte.")],
      source: "gaSac",
    }),
    "housing-mail": () => ({
      name: t("Getting mail and help without an address", "Correo y ayuda sin dirección fija"),
      gives: t("You do not need a home address or a photo ID to apply for CalFresh. The county has to help you find a way to get your mail.", "No necesita dirección ni identificación con foto para solicitar CalFresh. El condado debe ayudarle a encontrar cómo recibir su correo."),
      next: t("Tell the county you have no stable address. Ask to use a shelter, a service provider, a P.O. box, General Delivery at the post office, or pickup at the county office.", "Diga al condado que no tiene dirección fija. Pida usar un albergue, una organización, un apartado postal, General Delivery en el correo, o recoger su correo en la oficina del condado."),
      short: t("No address? Call 2-1-1 for shelter, and ask the county to hold your mail", "¿Sin dirección? Llame al 2-1-1 para albergue y pida al condado que guarde su correo"),
      phone: "2-1-1", phoneLabel: t("2-1-1 for shelter, food and showers near you", "2-1-1 para albergue, comida y duchas cerca de usted"),
      notes: [t("Missing a letter is the most common way to lose benefits. Pick a place you check every week.", "Perder una carta puede hacerle perder sus beneficios. Elija un lugar que revise cada semana.")],
      source: "noAddress",
    }),
    "medi-cal-2027": () => ({
      name: t("Keep your Medi-Cal in 2027", "Conserve su Medi-Cal en 2027"),
      gives: t("New rules start in 2027 for some adults ages 19 to 64: a work rule and a renewal every six months. Many people are excused.", "En 2027 empiezan reglas nuevas para algunos adultos de 19 a 64 años: una regla de trabajo y renovación cada seis meses. Muchas personas están exentas."),
      next: t(`Call ${callCounty} and make sure they have your current phone number and mailing address.`, `Llame al ${callCounty} y confirme que tengan su teléfono y dirección postal actuales.`),
      short: t(`Keep Medi-Cal: call ${cPhone} and update your phone and address`, `Conserve Medi-Cal: llame al ${cPhone} y actualice su teléfono y dirección`),
      phone: cPhone, phoneLabel: county.agency,
      more: { label: t("Check if the new rules affect you", "Vea si las reglas nuevas le afectan (en inglés)"), href: "/medi-cal-2027" },
      source: "wrIncome",
    }),
    "medi-cal-extras": () => ({
      name: t("Extras that come with Medi-Cal", "Extras que vienen con Medi-Cal"),
      gives: t(
        `Free rides to medical visits. Dental care. An eye exam and glasses every ${F.mcVision.value} months. Mental health care.`,
        `Viajes gratis a citas médicas. Dentista. Examen de la vista y lentes cada ${F.mcVision.value} meses. Salud mental.`),
      next: onMediCal
        ? t("Call the member number on your health plan card. Ask for a ride to your next visit as soon as you book it.", "Llame al número de miembros en su tarjeta del plan. Pida el viaje en cuanto haga su cita.")
        : t("Get Medi-Cal first. When your health plan card comes, call the member number on it and ask about rides, dental and glasses.", "Primero obtenga Medi-Cal. Cuando llegue su tarjeta del plan, llame al número de miembros y pregunte por viajes, dentista y lentes."),
      short: t("Medi-Cal extras: call the number on your plan card for free rides, dental and glasses", "Extras de Medi-Cal: llame al número de su tarjeta para viajes, dentista y lentes"),
      phone: F.mcRideHelp.value, phoneLabel: t("Medi-Cal Dental, and help if you cannot get a ride", "Medi-Cal Dental, y ayuda si no consigue viaje"),
      more: { label: t("See what people miss", "Vea lo que la gente no aprovecha (en inglés)"), href: "/hidden-benefits" },
      source: "mcVision",
    }),
    veteran: () => ({
      name: t("VA health care", "Atención médica del VA"),
      gives: t("Doctor visits, mental health care and medicine for people who served. You can have VA care and Medi-Cal together.", "Doctor, salud mental y medicinas para quienes sirvieron. Puede tener atención del VA y Medi-Cal a la vez."),
      next: t("Call the VA to apply. If your discharge papers are lost, ask CalVet for help.", "Llame al VA para solicitar. Si perdió sus papeles de baja, pida ayuda a CalVet."),
      short: t(`VA health care: call ${F.vaPhone.value}`, `Atención del VA: llame al ${F.vaPhone.value}`),
      phone: F.vaPhone.value, phoneLabel: "VA",
      web: { label: "VA.gov", href: "https://www.va.gov/health-care/how-to-apply/" },
      source: "vaPhone",
    }),
    immigration: () => ({
      name: t("Before you decide: immigration questions", "Antes de decidir: preguntas de inmigración"),
      gives: t(
        "Children under 19 and pregnant people can get full Medi-Cal with any status. A new federal \"public charge\" rule started September 18, 2026. It can matter if you plan to ask for a green card or a visa. It does not apply to everyone.",
        "Los menores de 19 años y las personas embarazadas pueden recibir Medi-Cal completo con cualquier estatus. Una nueva regla federal de \"carga pública\" empezó el 18 de septiembre de 2026. Puede importar si piensa pedir una tarjeta verde o una visa. No se aplica a todos."),
      next: t("Talk to a free or low-cost immigration lawyer before you apply for or stop any benefit. The state keeps a list of ones you can trust.", "Hable con un abogado de inmigración gratis o de bajo costo antes de solicitar o dejar un beneficio. El estado tiene una lista confiable."),
      short: t(`Immigration questions: free legal help at ${F.hcaPhone.value}`, `Preguntas de inmigración: ayuda legal gratis al ${F.hcaPhone.value}`),
      phone: F.hcaPhone.value, phoneLabel: "Health Consumer Alliance",
      web: { label: t("State list of immigration legal help", "Lista estatal de ayuda legal"), href: F.legalHelp.sourceUrl },
      source: "publicCharge",
    }),
    "check-income": () => ({
      name: t("Talk to a real person", "Hable con una persona"),
      gives: t("Your answers did not match the main programs. A short call can still turn something up, like help with utility bills or a local clinic.", "Sus respuestas no coincidieron con los programas principales. Una llamada corta puede encontrar algo, como ayuda con servicios o una clínica local."),
      next: t("Dial 2-1-1 and tell them your county and what you need.", "Marque 2-1-1 y diga su condado y lo que necesita."),
      short: t("Call 2-1-1 for local help", "Llame al 2-1-1 para ayuda local"),
      phone: "2-1-1", phoneLabel: "2-1-1",
      more: { label: t("Read about every program", "Lea sobre todos los programas (en inglés)"), href: "/by-situation" },
      source: "countyOffices",
    }),
  };
  return table[r.id]();
}

export function reasonText(id: ReasonId, r: Result, size: number, lang: Lang): string {
  const es = lang === "es";
  const t = (en: string, sp: string) => (es ? sp : en);
  const people = es ? (size === 1 ? "1 persona" : `${size} personas`) : size === 1 ? "1 person" : `${size} people`;
  switch (id) {
    case "income-under": return r.limit
      ? t(`Your income is under the ${m(r.limit)} a month limit for ${people}.`, `Sus ingresos están por debajo del límite de ${m(r.limit)} al mes para ${people}.`)
      : t("Your income looks low enough.", "Sus ingresos parecen lo bastante bajos.");
    case "income-unsure": return r.limit
      ? t(`You may fit if your household makes ${m(r.limit)} a month or less.`, `Puede calificar si su hogar gana ${m(r.limit)} al mes o menos.`)
      : t("You were not sure about income. It is worth asking.", "No estaba seguro de sus ingresos. Vale la pena preguntar.");
    case "has-medicare": return t("You have Medicare.", "Tiene Medicare.");
    case "pregnant": return t("You are pregnant or had a baby in the last year.", "Está embarazada o tuvo un bebé en el último año.");
    case "kids": return t("There are children in your home.", "Hay niños en su hogar.");
    case "kids-under-5": return t("You have a child under 5.", "Tiene un hijo menor de 5 años.");
    case "disability": return t("You have a disability or need help at home.", "Tiene una discapacidad o necesita ayuda en casa.");
    case "age-65": return t("You are 65 or older.", "Tiene 65 años o más.");
    case "lost-coverage": return t(`You lost coverage. You have ${F.ccSepDays.value} days from that date to sign up.`, `Perdió su cobertura. Tiene ${F.ccSepDays.value} días desde esa fecha para inscribirse.`);
    case "no-housing": return t("You do not have stable housing right now.", "No tiene vivienda estable en este momento.");
    case "has-medi-cal": return t("You have Medi-Cal.", "Tiene Medi-Cal.");
    case "over-medi-cal": return t("Your income looks too high for adult Medi-Cal.", "Sus ingresos parecen altos para el Medi-Cal de adultos.");
    case "veteran": return t("You or someone at home served in the military.", "Usted o alguien en su hogar sirvió en las fuerzas armadas.");
    case "immigration": return t("You said immigration status is a worry.", "Dijo que le preocupa el estatus migratorio.");
    case "no-insurance-listed": return t("You did not list any health coverage.", "No indicó ninguna cobertura médica.");
  }
}

export function deadlineText(r: Result, lang: Lang): string | null {
  if (!r.deadline) return null;
  const es = lang === "es";
  const d = r.deadline.date ? formatDate(r.deadline.date, lang) : "";
  switch (r.deadline.kind) {
    case "open-enrollment": return es ? `Inscríbase antes del ${d}` : `Sign up by ${d}`;
    case "medicare-gep": return es ? `El período de inscripción general cierra el ${d}` : `General sign-up closes ${d}`;
    case "renewal": return es ? `Las reglas empiezan el ${d} para miembros` : `Rules start ${d} for members`;
    case "sixty-days": return es ? "60 días desde que perdió su cobertura" : "60 days from the day you lost coverage";
  }
}
