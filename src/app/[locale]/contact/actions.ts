"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { isLocale } from "@/lib/i18n";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { inquirySchema } from "@/lib/validation";

export type BookingState = {
  status: "idle" | "success" | "error";
  code?: "invalid" | "rate" | "error";
};

export async function submitBooking(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  // Honeypot: pretend success so simple bots do not retry.
  if (String(formData.get("company_website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const locale = String(formData.get("locale") ?? "en");
  if (!isLocale(locale)) {
    return { status: "error", code: "invalid" };
  }

  const ip = await getClientIp();
  const limit = checkRateLimit(`booking:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return { status: "error", code: "rate" };
  }

  const optional = (value: FormDataEntryValue | null) => {
    const text = String(value ?? "").trim();
    return text.length > 0 ? text : undefined;
  };

  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    service: formData.get("service"),
    preferredDate: optional(formData.get("preferredDate")),
    preferredTime: optional(formData.get("preferredTime")),
    message: formData.get("message"),
    locale,
    pagePath: optional(formData.get("pagePath")),
  });

  if (!parsed.success) {
    return { status: "error", code: "invalid" };
  }

  try {
    await db.inquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        service: parsed.data.service,
        preferredDate: parsed.data.preferredDate,
        preferredTime: parsed.data.preferredTime,
        message: parsed.data.message,
        locale: parsed.data.locale,
        pagePath: parsed.data.pagePath,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/inquiries");

    return { status: "success" };
  } catch {
    return { status: "error", code: "error" };
  }
}
