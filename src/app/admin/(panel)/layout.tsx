import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin-nav";
import { Logo } from "@/components/logo";
import { requireAdmin } from "@/lib/auth";
import { logoutAdmin } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen">
      <header className="border-t-4 border-gold bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <Logo variant="dark" className="h-8 w-auto" />
            <span className="rounded-sm bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
              Admin
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <AdminNav />
            <Link
              href="/en"
              target="_blank"
              className="whitespace-nowrap text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4"
            >
              View site
            </Link>
            <form action={logoutAdmin}>
              <button
                type="submit"
                className="whitespace-nowrap border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-500"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-xs text-slate-500 sm:px-6">
        TRIPLE-A advisory workspace · Internal use only
      </footer>
    </div>
  );
}
