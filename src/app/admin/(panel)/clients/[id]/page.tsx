import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { CaseProgressPanel } from "@/components/admin/case-progress-panel";
import { Mail, WhatsApp } from "@/components/icons";
import { topicLabels } from "@/lib/admin-schedule";
import {
  buildComplianceEmailHref,
  buildComplianceWhatsAppHref,
  getUpcomingStatutoryDeadlines,
} from "@/lib/compliance";
import { caseStatuses } from "@/lib/constants";
import { db } from "@/lib/db";
import { formatFileSize } from "@/lib/documents";
import { getDictionary } from "@/lib/i18n";
import { WIB_TIME_ZONE } from "@/lib/schedule";
import {
  adminButton,
  adminButtonLight,
  adminInput,
  adminLabel,
} from "@/lib/styles";
import {
  deleteClient,
  revokeClientCode,
  updateClient,
} from "../../../actions";
import { CodeGenerator } from "./code-generator";

export const dynamic = "force-dynamic";

type ClientDetailProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
};

const dictionary = getDictionary("en");

function serviceName(slug: string | undefined): string {
  if (!slug) return "No service";
  return (
    dictionary.services.detail[
      slug as keyof typeof dictionary.services.detail
    ]?.name ?? slug
  );
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: WIB_TIME_ZONE,
});

const documentStatusLabels: Record<string, string> = {
  verified: "Verified",
  in_review: "In review",
  needed: "Needed",
};

const documentStatusStyles: Record<string, string> = {
  verified: "border-emerald-200 bg-emerald-50 text-emerald-800",
  in_review: "border-amber-200 bg-amber-50 text-amber-900",
  needed: "border-red-200 bg-red-50 text-red-800",
};

const consultationStatusLabels: Record<string, string> = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
};

const consultationStatusStyles: Record<string, string> = {
  scheduled: "border-gold/50 bg-gold/10 text-slate-800",
  completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
  cancelled: "border-slate-200 bg-slate-50 text-slate-500",
};

const modeLabels: Record<string, string> = {
  video: "Video call",
  office: "In person",
  phone: "Phone call",
};

export default async function AdminClientDetailPage({
  params,
  searchParams,
}: ClientDetailProps) {
  const { id } = await params;
  const query = await searchParams;

  const client = await db.client.findUnique({
    where: { id },
    include: {
      case: {
        include: {
          steps: { orderBy: { position: "asc" } },
          requirements: { orderBy: { position: "asc" } },
        },
      },
      documents: { orderBy: { createdAt: "desc" } },
      consultations: { orderBy: { scheduledAt: "desc" } },
    },
  });

  if (!client) notFound();

  const matchingInquiry = await db.inquiry.findFirst({
    where: { email: client.email },
    orderBy: { createdAt: "desc" },
    select: { phone: true },
  });
  const clientPhone = matchingInquiry?.phone ?? null;

  const statutory = getUpcomingStatutoryDeadlines();
  const statutoryTitleMap = {
    monthlyTax: "Monthly Tax & PHR (PBJT) filing",
    quarterlyLkpm: "Quarterly OSS LKPM report",
    annualSpt: "Annual Corporate SPT & RUPS",
  } as const;

  const reminderItems = [
    ...(client.case?.renewalDate
      ? [
          {
            key: "renewal",
            label: `${serviceName(client.case.service)} renewal`,
            dueText: formatDate(client.case.renewalDate),
          },
        ]
      : []),
    ...statutory.map((item) => ({
      key: item.key,
      label: statutoryTitleMap[item.key],
      dueText: formatDate(new Date(`${item.isoDate}T12:00:00Z`)),
    })),
  ];

  const renewalValue = client.case?.renewalDate
    ? client.case.renewalDate.toISOString().slice(0, 10)
    : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/clients"
            className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4"
          >
            All clients
          </Link>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            {client.name}
          </h1>
          <p className="text-sm text-slate-600">
            {client.email}
            {client.company ? ` · ${client.company}` : ""}
          </p>
        </div>
        <form action={deleteClient}>
          <input type="hidden" name="id" value={client.id} />
          <button
            type="submit"
            className="border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
          >
            Delete client
          </button>
        </form>
      </div>

      {query.saved ? (
        <p className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {query.saved === "steps"
            ? "Progress steps saved. The client portal shows the new timeline."
            : query.saved === "files"
              ? "Requested files saved. The client portal shows the updated list."
              : "Client saved."}
        </p>
      ) : null}
      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check the fields and try again.
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="border border-slate-200 bg-white p-6">
          <h2 className="font-display text-2xl text-slate-900">Client and case</h2>
          <form action={updateClient} className="mt-5 grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="id" value={client.id} />
            <div>
              <label htmlFor="edit-name" className={adminLabel}>
                Name
              </label>
              <input
                id="edit-name"
                name="name"
                defaultValue={client.name}
                required
                minLength={2}
                maxLength={120}
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="edit-email" className={adminLabel}>
                Email
              </label>
              <input
                id="edit-email"
                name="email"
                type="email"
                defaultValue={client.email}
                required
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="edit-company" className={adminLabel}>
                Company (optional)
              </label>
              <input
                id="edit-company"
                name="company"
                defaultValue={client.company ?? ""}
                maxLength={120}
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="edit-service" className={adminLabel}>
                Service
              </label>
              <select
                id="edit-service"
                name="service"
                defaultValue={client.case?.service ?? ""}
                required
                className={adminInput}
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {serviceName(service.slug)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-status" className={adminLabel}>
                Status
              </label>
              <select
                id="edit-status"
                name="status"
                defaultValue={client.case?.status ?? "document_verification"}
                className={adminInput}
              >
                {caseStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="edit-renewal" className={adminLabel}>
                Renewal date (optional)
              </label>
              <input
                id="edit-renewal"
                name="renewalDate"
                type="date"
                defaultValue={renewalValue}
                className={adminInput}
              />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className={adminButton}>
                Save changes
              </button>
            </div>
          </form>
        </section>

        <div className="space-y-6">
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-2xl text-slate-900">Access code</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {client.accessCodeHash
                ? "A code is active. The plain code is not stored."
                : client.accessCodeRevokedAt
                  ? "The last code was revoked. Generate a new one to restore access."
                  : "No access code has been created yet."}
            </p>

            <div className="mt-4">
              <CodeGenerator clientId={client.id} />
            </div>

            {client.accessCodeHash ? (
              <form action={revokeClientCode} className="mt-4">
                <input type="hidden" name="id" value={client.id} />
                <button
                  type="submit"
                  className="border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-500"
                >
                  Revoke access code
                </button>
              </form>
            ) : null}
          </section>

          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-2xl text-slate-900">
              Compliance reminders
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Send a one-click WhatsApp or email reminder for upcoming KITAS/licence renewals, LKPM, SPT, or monthly PHR filings.
            </p>
            <ul className="mt-4 divide-y divide-slate-100">
              {reminderItems.map((reminder) => {
                const waHref = buildComplianceWhatsAppHref({
                  name: client.name,
                  company: client.company,
                  phone: clientPhone,
                  topic: reminder.label,
                  dueText: reminder.dueText,
                });
                const emailHref = buildComplianceEmailHref({
                  name: client.name,
                  email: client.email,
                  company: client.company,
                  topic: reminder.label,
                  dueText: reminder.dueText,
                });
                return (
                  <li
                    key={reminder.key}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900">
                        {reminder.label}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Due {reminder.dueText}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                      >
                        <WhatsApp className="h-3 w-3" />
                        WA
                      </a>
                      <a
                        href={emailHref}
                        className="inline-flex items-center gap-1 border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        <Mail className="h-3 w-3" />
                        Email
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-2xl text-slate-900">Documents</h2>
            {client.documents.length > 0 ? (
              <ul className="mt-3 divide-y divide-slate-100">
                {client.documents.map((document) => (
                  <li
                    key={document.id}
                    className="group flex items-start justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="break-all text-sm font-medium text-slate-900">
                        {document.originalName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {document.category ?? "General"} ·{" "}
                        {formatDate(document.createdAt)} ·{" "}
                        {formatFileSize(document.size)}
                      </p>
                      <a
                        href={`/api/admin/documents/${document.id}`}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-slate-900"
                      >
                        Download
                        <span className="transition-transform duration-200 group-hover:translate-y-0.5">
                          ↓
                        </span>
                      </a>
                    </div>
                    <span
                      className={`shrink-0 border px-2 py-0.5 text-[10px] font-semibold ${
                        documentStatusStyles[document.status] ??
                        "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      {documentStatusLabels[document.status] ??
                        document.status.replaceAll("_", " ")}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                No documents uploaded.
              </p>
            )}
          </section>

          <Link href="/admin/clients" className={`${adminButtonLight} w-full`}>
            Back to clients
          </Link>
        </div>
      </div>

      <CaseProgressPanel
        clientId={client.id}
        steps={client.case?.steps ?? []}
        requirements={client.case?.requirements ?? []}
      />

      <section className="border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Consultation history
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Sessions booked for this client
            </p>
          </div>
          <Link
            href="/admin/schedule"
            className="text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4"
          >
            Open schedule
          </Link>
        </div>

        {client.consultations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Topic</th>
                  <th className="px-4 py-3 font-semibold">Format</th>
                  <th className="px-4 py-3 font-semibold">Advisor</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {client.consultations.map((consultation) => (
                  <tr
                    key={consultation.id}
                    className="transition-colors duration-200 hover:bg-slate-50"
                  >
                    <td className="px-5 py-3.5 text-xs tabular-nums text-slate-600">
                      {dateTimeFormat.format(consultation.scheduledAt)}
                      <span className="mt-0.5 block text-[10px] text-slate-400">
                        {consultation.reference}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-800">
                      {topicLabels[consultation.topicKey] ??
                        consultation.topicKey}
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {serviceName(consultation.service)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {modeLabels[consultation.mode] ?? consultation.mode} ·{" "}
                      {consultation.durationMin} min
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {consultation.lawyer}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex whitespace-nowrap border px-2.5 py-1 text-[11px] font-semibold ${
                          consultationStatusStyles[consultation.status] ??
                          "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                      >
                        {consultationStatusLabels[consultation.status] ??
                          consultation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-8 text-sm text-slate-500">
            No consultations booked for this client yet.
          </p>
        )}
      </section>
    </div>
  );
}
