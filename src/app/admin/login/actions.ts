"use server";

import { redirect } from "next/navigation";
import { setAdminSession, verifyAdminCredentials } from "@/lib/auth";
import { adminLoginSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export type AdminLoginState = {
  status: "idle" | "error";
  message?: string;
};

export async function loginAdmin(
  _previous: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const ip = await getClientIp();
  const limit = checkRateLimit(`admin-login:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.ok) {
    return {
      status: "error",
      message: "Too many attempts. Try again in a few minutes.",
    };
  }

  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { status: "error", message: "Enter a valid email and password." };
  }

  if (!verifyAdminCredentials(parsed.data.email, parsed.data.password)) {
    return { status: "error", message: "Email or password is incorrect." };
  }

  await setAdminSession();
  redirect("/admin");
}
