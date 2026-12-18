const DAY_MS = 24 * 60 * 60 * 1000;

export type StatutoryDeadlineKey =
  | "monthlyTax"
  | "quarterlyLkpm"
  | "annualSpt";

export type StatutoryDeadline = {
  key: StatutoryDeadlineKey;
  isoDate: string;
  daysLeft: number;
};

function toIsoDate(year: number, monthZeroBased: number, day: number): string {
  const mm = String(monthZeroBased + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

export function daysUntilDate(target: Date, now: Date = new Date()): number {
  return Math.ceil((target.getTime() - now.getTime()) / DAY_MS);
}

/**
 * Compute the next Indonesian statutory compliance dates from `now`:
 * - Monthly Tax & PHR (PBJT): 20th of the month
 * - Quarterly OSS LKPM: 10th of Jan, Apr, Jul, or Oct
 * - Annual SPT & RUPS: 30 April (Corporate SPT Tahunan Badan)
 */
export function getUpcomingStatutoryDeadlines(
  now: Date = new Date(),
): StatutoryDeadline[] {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const day = now.getUTCDate();

  // 1. Monthly PPh / VAT / PHR (PBJT) — 20th of current or next month
  const monthlyYear = day <= 20 ? year : month === 11 ? year + 1 : year;
  const monthlyMonth = day <= 20 ? month : (month + 1) % 12;
  const monthlyIso = toIsoDate(monthlyYear, monthlyMonth, 20);

  // 2. Quarterly OSS LKPM — 10th of Jan (0), Apr (3), Jul (6), Oct (9)
  const lkpmMonths = [0, 3, 6, 9];
  let lkpmYear = year;
  let lkpmMonth = lkpmMonths.find((m) => m > month || (m === month && day <= 10));
  if (lkpmMonth === undefined) {
    lkpmYear = year + 1;
    lkpmMonth = 0;
  }
  const lkpmIso = toIsoDate(lkpmYear, lkpmMonth, 10);

  // 3. Annual Corporate SPT & RUPS — 30 April
  const sptYear = month < 3 || (month === 3 && day <= 30) ? year : year + 1;
  const sptIso = toIsoDate(sptYear, 3, 30);

  const items: Array<{ key: StatutoryDeadlineKey; isoDate: string }> = [
    { key: "monthlyTax", isoDate: monthlyIso },
    { key: "quarterlyLkpm", isoDate: lkpmIso },
    { key: "annualSpt", isoDate: sptIso },
  ];

  return items
    .map((item) => ({
      ...item,
      daysLeft: Math.max(
        0,
        daysUntilDate(new Date(`${item.isoDate}T12:00:00Z`), now),
      ),
    }))
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

function normalizePhoneDigits(phone?: string | null): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  }
  return digits.length >= 7 ? digits : null;
}

export type ReminderParams = {
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  topic: string;
  dueText: string;
};

export function buildComplianceEmailHref({
  name,
  email,
  company,
  topic,
  dueText,
}: ReminderParams): string {
  const entity = company ? ` (${company})` : "";
  const subject = `Compliance reminder: ${topic}${entity} — TRIPLE-A`;
  const body = [
    `Hello ${name},`,
    "",
    `This is a reminder from TRIPLE-A Legal & Corporate Advisory regarding your upcoming compliance milestone:`,
    `• Obligation: ${topic}${entity}`,
    `• Target window: ${dueText}`,
    "",
    `Please upload any pending documents via your Client Portal or reply to confirm if our team may proceed with preparation.`,
    "",
    "Best regards,",
    "TRIPLE-A Legal & Corporate Advisory",
  ].join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildComplianceWhatsAppHref({
  name,
  company,
  phone,
  topic,
  dueText,
}: Omit<ReminderParams, "email">): string {
  const entity = company ? ` (${company})` : "";
  const text = `Hello ${name}, a friendly compliance reminder from TRIPLE-A regarding ${topic}${entity} — due ${dueText}. Please share any required documents in your Client Portal or reply here if you need assistance.`;
  const digits = normalizePhoneDigits(phone);

  return digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
}
