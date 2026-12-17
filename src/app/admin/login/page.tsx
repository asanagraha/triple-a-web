import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { getAdminSession, isAuthConfigured } from "@/lib/auth";
import { AdminLoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  const configured = isAuthConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <Logo variant="dark" className="h-10 w-auto" />
        <h1 className="mt-6 font-display text-2xl text-slate-900">
          Admin sign in
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Sign in to the advisory workspace. Access is limited to authorised
          staff.
        </p>

        {configured ? (
          <AdminLoginForm />
        ) : (
          <p className="mt-6 border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
            Admin login is not configured. Set <code>ADMIN_EMAIL</code>,{" "}
            <code>ADMIN_PASSWORD_HASH</code>, and <code>SESSION_SECRET</code> in
            <code> .env</code>, then restart the server.
          </p>
        )}

        <Link
          href="/en"
          className="mt-6 inline-flex text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4"
        >
          Back to website
        </Link>
      </div>
    </main>
  );
}
