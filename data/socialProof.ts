/**
 * data/socialProof.ts
 *
 * EMPTY ON PURPOSE. The homepage hides each section until real entries exist.
 * Never add made-up people, quotes or numbers. Get written permission first.
 *
 *   quotes: { quote: "...", name: "First name or role", place: "City or site" }
 *   impact: { value: 120, label: "screenings done with volunteers", asOf: "2027-03-01" }
 */
export type Quote = { quote: string; name: string; place?: string };
export type Impact = { value: number; label: string; asOf: string };

export const QUOTES: Quote[] = [];
export const IMPACT: Impact[] = [];
