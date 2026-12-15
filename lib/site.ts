/** The address printed on paper and used in QR codes. Always the real site. */
export const SITE = "https://mediguide.health";

/** Public contact address. Set CONTACT_EMAIL in Vercel. Without it, pages show the feedback form only. */
export const CONTACT = process.env.CONTACT_EMAIL || null;

export const FEEDBACK_FORM = "https://docs.google.com/forms/d/e/1FAIpQLScCWoXsn5pytLf2iDjZYgr338nFz88nL7u1bhssUHOIh68l4w/viewform?usp=dialog";
