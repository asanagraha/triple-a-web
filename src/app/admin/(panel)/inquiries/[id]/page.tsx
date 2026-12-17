import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsApp } from "@/components/icons";
import { db } from "@/lib/db";
import { inquiryStatuses } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";
import { buildWhatsAppReplyUrl } from "@/lib/whatsapp";
import { deleteInquiry, updateInquiryStatus } from "../../../actions";

export const dynamic = "force-dynamic";

type InquiryDetailProps = {
  params: Promise<{ id: string }>;
};

const dictionary = getDictionary("en");

const receivedFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const statusStyles: Record<string, string> = {
  new: "border-gold/60 bg-gold/10 text-slate-900",
  contacted: "border-sky-200 bg-sky-50 text-sky-800",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
};

const statusLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  closed: "Closed",
};

export default async function AdminInquiryDetailPage({
  params,
}: InquiryDetailProps) {
  const { id } = await params;
  const inquiry = await db.inquiry.findUnique({ where: { id } });
  if (!inquiry) notFound();

  const service =
    dictionary.services.detail[
      inquiry.service as keyof typeof dictionary.services.detail
    ]?.name ?? inquiry.service;

  const whatsappUrl = buildWhatsAppReplyUrl(
    inquiry.phone,
    inquiry.name,
    service,
    inquiry.locale,
  );

  const rows = [
    { label: "Email", value: inquiry.email },
    { label: "Phone", value: inquiry.phone },
    { label: "Service", value: service },
    {
      label: "Preferred date",
      value: inquiry.preferredDate ?? "Flexible",
    },
    {
      label: "Preferred time",
      value: inquiry.preferredTime ?? "Flexible",
    },
    { label: "Language", value: inquiry.locale.toUpperCase() },
    { label: "Source", value: inquiry.pagePath ?? "Direct" },
    { label: "Received", value: receivedFormat.format(inquiry.createdAt) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-800"
          >
            <span aria-hidden="true">←</span>
            All inquiries
          </Link>
          <h1 className="mt-2 flex flex-wrap items-center gap-3 font-display text-3xl text-slate-900">
            {inquiry.name}
            <span
              className={`inline-flex border px-2.5 py-1 text-[10px] font-sans font-semibold uppercase tracking-[0.12em] ${
                statusStyles[inquiry.status] ??
                "border-slate-200 bg-slate-100 text-slate-600"
              }`}
            >
              {statusLabels[inquiry.status] ?? inquiry.status}
            </span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {service} · {receivedFormat.format(inquiry.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-emerald-700 active:scale-[0.97]"
            >
              <WhatsApp className="h-4 w-4" />
              Reply on WhatsApp
            </a>
          ) : null}
          <a
            href={`mailto:${inquiry.email}?subject=${encodeURIComponent(
              `Your ${service} inquiry — TRIPLE-A`,
            )}`}
            className="inline-flex items-center gap-2 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-slate-700 active:scale-[0.97]"
          >
            Reply by email
          </a>
          <form action={deleteInquiry}>
            <input type="hidden" name="id" value={inquiry.id} />
            <button
              type="submit"
              className="border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 transition-[background-color,border-color] duration-200 hover:border-red-500 hover:bg-red-50 active:scale-[0.97]"
            >
              Delete
            </button>
          </form>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="border border-slate-200 bg-white p-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Message
          </h2>
          <p className="mt-4 border-l-2 border-gold pl-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">
            {inquiry.message}
          </p>
        </section>

        <div className="space-y-6">
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Status</h2>
            <p className="mt-1 text-xs text-slate-500">
              Move the inquiry through the queue as the client responds.
            </p>
            <form action={updateInquiryStatus} className="mt-3 flex gap-2">
              <input type="hidden" name="id" value={inquiry.id} />
              <select
                name="status"
                defaultValue={inquiry.status}
                className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] duration-200 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              >
                {inquiryStatuses.map((status) => (
                  <option key={status} value={status}>
                    {statusLabels[status]}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition-[border-color,background-color] duration-200 hover:border-slate-500 hover:bg-slate-50 active:scale-[0.97]"
              >
                Save
              </button>
            </form>
          </section>

          <section className="border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-900">Details</h2>
            <dl className="mt-3 divide-y divide-slate-100 text-sm">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[110px_1fr] gap-3 py-2"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                    {row.label}
                  </dt>
                  <dd className="break-words text-slate-700">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
