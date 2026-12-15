/** "1-800-541-5555" -> "tel:+18005415555", "2-1-1" -> "tel:211" */
export function telHref(phone: string): string {
  const d = phone.replace(/\D/g, "");
  if (d.length <= 3) return `tel:${d}`;
  return `tel:+${d.length === 10 ? `1${d}` : d}`;
}
