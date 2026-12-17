import type { Metadata } from "next";
import Link from "next/link";
import { AdminScheduleBoard } from "@/components/admin/admin-schedule-board";
import { isServiceSlug } from "@/data/services";
import {
  mapConsultation,
  mapFileRow,
} from "@/lib/admin-schedule";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { adminButton } from "@/lib/styles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Schedule · TRIPLE-A admin",
};

/** Read the clock outside render so the page stays idempotent. */
function currentTimestamp(): number {
  return Date.now();
}

export default async function AdminSchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const dictionary = getDictionary("en");
  const query = await searchParams;

  const [consultations, documents] = await Promise.all([
    db.consultation.findMany({
      include: { client: true },
      orderBy: { scheduledAt: "asc" },
    }),
    db.document.findMany({
      include: { client: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  function serviceLabel(slug: string): string {
    return isServiceSlug(slug) ? dictionary.services.detail[slug].name : slug;
  }

  const now = currentTimestamp();
  const boardConsultations = consultations.map((consultation) =>
    mapConsultation(
      { ...consultation, service: serviceLabel(consultation.service) },
      documents,
    ),
  );
  const boardFiles = documents.map(mapFileRow);

  const upcomingCount = boardConsultations.filter(
    (item) => item.statusKey === "scheduled" && item.startsAt >= now,
  ).length;
  const inReviewCount = boardFiles.filter(
    (file) => file.statusKey === "in_review",
  ).length;
  const neededCount = boardFiles.filter(
    (file) => file.statusKey === "needed",
  ).length;

  const summary = [
    { label: "Upcoming", value: upcomingCount, dot: "bg-gold" },
    { label: "Files in review", value: inReviewCount, dot: "bg-amber-500" },
    { label: "Files needed", value: neededCount, dot: "bg-red-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Advisory workspace
          </p>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            Schedule and files
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Every confirmed consultation, past session, and client upload in one
            view. Open a row for the full brief and the documents attached to the
            matter.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link href="/admin/schedule/new" className={adminButton}>
              New consultation
            </Link>
            <Link
              href="/en/contact"
              className="text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
            >
              Open booking form
            </Link>
          </div>
        </div>

        <dl className="flex flex-wrap gap-2">
          {summary.map((item) => (
            <div
              key={item.label}
              className="min-w-[104px] border border-slate-200 bg-white px-3.5 py-2.5"
            >
              <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                <span aria-hidden="true" className={`h-1.5 w-1.5 ${item.dot}`} />
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-2xl tabular-nums text-slate-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {query.saved ? (
        <p className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Consultation saved. The client portal is updated.
        </p>
      ) : null}
      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          The consultation could not be saved. Check the fields and try again.
        </p>
      ) : null}

      <AdminScheduleBoard
        consultations={boardConsultations}
        files={boardFiles}
        now={now}
      />
    </div>
  );
}
