import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { WhatsApp } from "@/components/icons";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { isInquiryStatus, inquiryStatuses } from "@/lib/constants";
import { buildWhatsAppReplyUrl } from "@/lib/whatsapp";
import { updateInquiryStatus } from "../../actions";

export const dynamic = "force-dynamic";

const dictionary = getDictionary("en");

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

function serviceName(slug: string): string {
  const detail =
    dictionary.services.detail[
      slug as keyof typeof dictionary.services.detail
    ];
  return detail?.name ?? slug;
}

const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const preferredFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatPreferred(value: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? value : preferredFormat.format(parsed);
}

export default async function AdminInquiriesPage() {
  const inquiries = await db.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const counts = inquiryStatuses.map((status) => ({
    status,
    count: inquiries.filter((inquiry) => inquiry.status === status).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Consultation form
          </p>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            Inquiries
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {inquiries.length} request{inquiries.length === 1 ? "" : "s"} in the
            queue. Status changes save immediately.
          </p>
        </div>

        <dl className="flex flex-wrap gap-2">
          {counts.map((item) => (
            <div
              key={item.status}
              className="flex items-center gap-2 border border-slate-200 bg-white px-3 py-2"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 ${
                  item.status === "new"
                    ? "bg-gold"
                    : item.status === "contacted"
                      ? "bg-sky-500"
                      : "bg-slate-300"
                }`}
              />
              <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {statusLabels[item.status]}
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-slate-900">
                {item.count}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="overflow-x-auto border border-slate-200 bg-white">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-[0.1em] text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Received</th>
              <th className="px-4 py-3 font-semibold">Contact</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Preferred</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold" aria-label="Actions" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-slate-500">
                  No inquiries have been submitted yet.
                </td>
              </tr>
            ) : (
              inquiries.map((inquiry) => {
                const status = isInquiryStatus(inquiry.status)
                  ? inquiry.status
                  : "new";
                const preferred = formatPreferred(inquiry.preferredDate);

                return (
                  <tr
                    key={inquiry.id}
                    className="group align-top transition-[background-color,box-shadow] duration-200 hover:bg-slate-50/90 hover:shadow-[inset_3px_0_0_#B59449]"
                  >
                    <td className="px-4 py-4 text-xs tabular-nums text-slate-500">
                      {dateTimeFormat.format(inquiry.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-slate-900">{inquiry.name}</p>
                      <p className="text-xs text-slate-500">{inquiry.email}</p>
                      <p className="text-xs tabular-nums text-slate-500">
                        {inquiry.phone}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-700">
                      {serviceName(inquiry.service)}
                    </td>
                    <td className="px-4 py-4 text-xs text-slate-600">
                      {preferred ?? "Flexible"}
                      {inquiry.preferredTime ? (
                        <span className="block tabular-nums text-slate-400">
                          {inquiry.preferredTime}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-4">
                      <form
                        action={updateInquiryStatus}
                        className="flex items-center gap-1.5"
                      >
                        <input type="hidden" name="id" value={inquiry.id} />
                        <span
                          className={`relative inline-flex items-center border ${statusStyles[status]}`}
                        >
                          <select
                            name="status"
                            defaultValue={status}
                            aria-label={`Status for ${inquiry.name}`}
                            className="appearance-none bg-transparent py-1 pl-2.5 pr-7 text-[11px] font-semibold uppercase tracking-[0.08em] outline-none"
                          >
                            {inquiryStatuses.map((option) => (
                              <option key={option} value={option}>
                                {statusLabels[option]}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-2 h-3 w-3 opacity-60"
                          />
                        </span>
                        <button
                          type="submit"
                          className="border border-slate-300 px-2 py-1.5 text-[11px] font-semibold text-slate-600 transition-[border-color,background-color] duration-200 hover:border-slate-500 hover:bg-white active:scale-[0.97]"
                        >
                          Save
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-3">
                        {(() => {
                          const waUrl = buildWhatsAppReplyUrl(
                            inquiry.phone,
                            inquiry.name,
                            serviceName(inquiry.service),
                            inquiry.locale,
                          );
                          return waUrl ? (
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`Reply to ${inquiry.name} on WhatsApp`}
                              className="inline-flex items-center gap-1 border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
                            >
                              <WhatsApp className="h-3.5 w-3.5" />
                              WA
                            </a>
                          ) : null;
                        })()}
                        <Link
                          href={`/admin/inquiries/${inquiry.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-slate-900"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
