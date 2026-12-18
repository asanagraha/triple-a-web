import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Mail,
  Sparkles,
  Users,
  WhatsApp,
} from "@/components/icons";
import { isServiceSlug } from "@/data/services";
import {
  buildComplianceEmailHref,
  buildComplianceWhatsAppHref,
  getUpcomingStatutoryDeadlines,
} from "@/lib/compliance";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { WIB_TIME_ZONE } from "@/lib/schedule";
import { adminButton, adminButtonLight } from "@/lib/styles";

export const dynamic = "force-dynamic";

const dictionary = getDictionary("en");

const weekdayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  timeZone: WIB_TIME_ZONE,
});
const dayMonthFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  timeZone: WIB_TIME_ZONE,
});
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: WIB_TIME_ZONE,
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: WIB_TIME_ZONE,
});
const todayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function serviceName(slug: string): string {
  return isServiceSlug(slug) ? dictionary.services.detail[slug].name : slug;
}

function daysUntil(date: Date): number {
  return Math.ceil((date.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
}

const documentStatusStyles: Record<string, string> = {
  verified: "border-emerald-200 bg-emerald-50 text-emerald-800",
  in_review: "border-amber-200 bg-amber-50 text-amber-900",
  needed: "border-red-200 bg-red-50 text-red-800",
};

const documentStatusLabels: Record<string, string> = {
  verified: "Verified",
  in_review: "In review",
  needed: "Needed",
};

export default async function AdminDashboardPage() {
  const now = new Date();
  const in90Days = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  const statutoryDeadlines = getUpcomingStatutoryDeadlines(now);
  const statutoryLabels = {
    monthlyTax: "Monthly Tax & PHR (PBJT)",
    quarterlyLkpm: "Quarterly OSS LKPM",
    annualSpt: "Annual Corporate SPT & RUPS",
  } as const;

  const [
    inquiryCount,
    newInquiryCount,
    clientCount,
    upcomingCount,
    documents,
    upcoming,
    renewals,
    recent,
    phoneInquiries,
  ] = await Promise.all([
    db.inquiry.count(),
    db.inquiry.count({ where: { status: "new" } }),
    db.client.count(),
    db.consultation.count({
      where: { status: "scheduled", scheduledAt: { gte: now } },
    }),
    db.document.findMany({
      include: { client: true },
      orderBy: { createdAt: "desc" },
    }),
    db.consultation.findMany({
      where: { status: "scheduled", scheduledAt: { gte: now } },
      include: { client: true },
      orderBy: { scheduledAt: "asc" },
      take: 4,
    }),
    db.case.findMany({
      where: { renewalDate: { not: null, lte: in90Days } },
      include: { client: true },
      orderBy: { renewalDate: "asc" },
      take: 6,
    }),
    db.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    db.inquiry.findMany({
      select: { email: true, phone: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const phoneByEmail = new Map<string, string>();
  for (const row of phoneInquiries) {
    const key = row.email.trim().toLowerCase();
    if (!phoneByEmail.has(key) && row.phone) {
      phoneByEmail.set(key, row.phone);
    }
  }

  const inReview = documents.filter(
    (document) => document.status === "in_review",
  ).length;
  const attention = documents
    .filter(
      (document) =>
        document.status === "needed" || document.status === "in_review",
    )
    .sort((left) => (left.status === "needed" ? -1 : 1))
    .slice(0, 4);

  const stats: Array<{
    label: string;
    value: number;
    href: string;
    icon: ComponentType<{ className?: string }>;
    hint?: string;
  }> = [
    {
      label: "Upcoming consultations",
      value: upcomingCount,
      href: "/admin/schedule",
      icon: CalendarDays,
    },
    {
      label: "New inquiries",
      value: newInquiryCount,
      hint: `${inquiryCount} total`,
      href: "/admin/inquiries",
      icon: Sparkles,
    },
    {
      label: "Active clients",
      value: clientCount,
      href: "/admin/clients",
      icon: Users,
    },
    {
      label: "Documents in review",
      value: inReview,
      href: "/admin/schedule",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            {todayFormat.format(now)}
          </p>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Today&apos;s consultations, the documents that need a decision, and
            renewals inside the next 60 days.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/schedule" className={adminButton}>
            Open schedule
          </Link>
          <Link href="/admin/inquiries" className={adminButtonLight}>
            Review inquiries
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group border border-slate-200 bg-white p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-[0_14px_30px_-24px_rgba(15,23,42,0.5)] active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-slate-400 transition-colors duration-200 group-hover:text-gold" />
              </div>
              <p className="mt-2 font-display text-3xl tabular-nums text-slate-900">
                {stat.value}
              </p>
              {stat.hint ? (
                <p className="mt-1 text-xs text-slate-400">{stat.hint}</p>
              ) : null}
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Next consultations
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Confirmed sessions across all advisors
              </p>
            </div>
            <Link
              href="/admin/schedule"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              Full schedule
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {upcoming.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {upcoming.map((item) => (
                <li key={item.id}>
                  <Link
                    href="/admin/schedule"
                    className="group flex items-center gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-slate-50"
                  >
                    <span className="w-14 shrink-0 border-r border-slate-100 pr-3 text-center">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                        {weekdayFormat.format(item.scheduledAt)}
                      </span>
                      <span className="block font-display text-lg tabular-nums text-slate-900">
                        {dayMonthFormat.format(item.scheduledAt)}
                      </span>
                      <span className="block text-[10px] tabular-nums text-slate-500">
                        {timeFormat.format(item.scheduledAt)}
                      </span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-900">
                        {item.client.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {serviceName(item.service)}
                        {item.client.company ? ` · ${item.client.company}` : ""}
                      </span>
                    </span>
                    <span className="hidden shrink-0 text-xs text-slate-500 sm:block">
                      {item.lawyer}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-sm text-slate-500">
              No confirmed consultations ahead. New bookings appear here once a
              date is agreed.
            </p>
          )}
        </section>

        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Documents needing attention
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Portal uploads awaiting review
              </p>
            </div>
            <span className="text-xs tabular-nums text-slate-400">
              {documents.length} total
            </span>
          </div>

          {attention.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {attention.map((document) => (
                <li key={document.id}>
                  <Link
                    href={`/admin/clients/${document.clientId}`}
                    className="group flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-slate-200 text-slate-400 transition-colors duration-200 group-hover:border-gold/60 group-hover:text-gold">
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-900">
                        {document.originalName}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {document.client.name}
                        {document.client.company
                          ? ` · ${document.client.company}`
                          : ""}
                      </span>
                    </span>
                    <span
                      className={`mt-0.5 shrink-0 border px-2 py-0.5 text-[10px] font-semibold ${
                        documentStatusStyles[document.status] ??
                        "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      {documentStatusLabels[document.status] ?? document.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-sm text-slate-500">
              Every uploaded document has been verified.
            </p>
          )}

          <div className="border-t border-slate-100 px-5 py-3">
            <Link
              href="/admin/schedule"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              File status board
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Compliance &amp; renewal reminders (90 days)
            </h2>
            <span className="text-xs tabular-nums text-slate-500">
              {renewals.length}
            </span>
          </div>
          {renewals.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {renewals.map((item) => {
                const dueText = item.renewalDate
                  ? dateFormat.format(item.renewalDate)
                  : "Upcoming";
                const days = item.renewalDate ? daysUntil(item.renewalDate) : 0;
                const topic = `${serviceName(item.service)} renewal`;
                const phone = phoneByEmail.get(
                  item.client.email.trim().toLowerCase(),
                );
                const waHref = buildComplianceWhatsAppHref({
                  name: item.client.name,
                  company: item.client.company,
                  phone,
                  topic,
                  dueText,
                });
                const emailHref = buildComplianceEmailHref({
                  name: item.client.name,
                  email: item.client.email,
                  company: item.client.company,
                  topic,
                  dueText,
                });

                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 transition-colors duration-200 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/admin/clients/${item.clientId}`}
                        className="text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-4"
                      >
                        {item.client.name}
                      </Link>
                      <p className="truncate text-xs text-slate-500">
                        {serviceName(item.service)}
                        {item.client.company ? ` · ${item.client.company}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-xs tabular-nums text-slate-700">
                          {dueText}
                        </p>
                        <p
                          className={`text-[11px] font-semibold ${
                            days <= 14 ? "text-red-700" : "text-amber-700"
                          }`}
                        >
                          {days < 0
                            ? `${Math.abs(days)}d overdue`
                            : `${days} days`}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Send WhatsApp reminder to ${item.client.name}`}
                          className="inline-flex items-center gap-1 border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                        >
                          <WhatsApp className="h-3 w-3" />
                          WA
                        </a>
                        <a
                          href={emailHref}
                          title={`Send email reminder to ${item.client.email}`}
                          className="inline-flex items-center gap-1 border border-slate-200 bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                        >
                          <Mail className="h-3 w-3" />
                          Email
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-6 text-sm text-slate-500">
              No client renewals due in the next 90 days.
            </p>
          )}

          <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Upcoming statutory windows
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {statutoryDeadlines.map((deadline) => (
                <span
                  key={deadline.key}
                  className="inline-flex items-center gap-1.5 border border-slate-200 bg-white px-2.5 py-1 text-[11px] text-slate-700"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                  <span className="font-medium">
                    {statutoryLabels[deadline.key]}:
                  </span>
                  <span className="tabular-nums text-slate-500">
                    {dateFormat.format(new Date(`${deadline.isoDate}T12:00:00Z`))} ({deadline.daysLeft}d)
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Latest inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4"
            >
              View all
            </Link>
          </div>
          {recent.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {recent.map((inquiry) => (
                <li key={inquiry.id}>
                  <Link
                    href={`/admin/inquiries/${inquiry.id}`}
                    className="group flex items-center gap-3 px-5 py-3 transition-colors duration-200 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-slate-200 text-slate-400 transition-colors duration-200 group-hover:border-gold/60 group-hover:text-gold">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-900">
                        {inquiry.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {serviceName(inquiry.service)} · {inquiry.email}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                      {inquiry.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-6 text-sm text-slate-500">
              No inquiries yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
