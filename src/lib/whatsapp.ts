/**
 * Normalize a client phone number into a wa.me-compatible digit string and
 * return a pre-filled WhatsApp reply URL, or null if the number is invalid.
 */
export function buildWhatsAppReplyUrl(
  phone: string,
  name: string,
  service: string,
  locale: string = "en",
): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    digits = `62${digits.slice(1)}`;
  }
  if (digits.length < 7) return null;

  const text =
    locale === "id"
      ? `Halo ${name}, terima kasih telah menghubungi TRIPLE-A mengenai ${service}. Kami siap membantu langkah berikutnya.`
      : locale === "ru"
        ? `Здравствуйте, ${name}! Благодарим за обращение в TRIPLE-A по вопросу «${service}». Готовы обсудить следующие шаги.`
        : `Hello ${name}, thank you for contacting TRIPLE-A regarding ${service}. We would be glad to discuss the next steps with you.`;

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
