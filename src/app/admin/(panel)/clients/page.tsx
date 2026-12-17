import Link from "next/link";
import { db } from "@/lib/db";
import { services } from "@/data/services";
import { caseStatuses } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";
import {
  adminButton,
  adminInput,
  adminLabel,
} from "@/lib/styles";
import { createClient } from "../../actions";

export const dynamic = "force-dynamic";

type ClientsPageProps = {
  searchParams: Promise<{ error?: string }>;
};

const dictionary = getDictionary("en");

const caseStatusLabels: Record<string, string> = {
  document_verification: "Document verification",
  notary_process: "Notary process",
  approval: "Approval",
  completed: "Completed",
};

const caseStatusStyles: Record<string, string> = {
  document_verification: "border-slate-200 bg-slate-50 text-slate-600",
  notary_process: "border-gold/50 bg-gold/10 text-slate-800",
  approval: "border-sky-200 bg-sky-50 text-sky-800",
  completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

function serviceName(slug: string | undefined): string {
  if (!slug) return "No service";
  return (
    dictionary.services.detail[
      slug as keyof typeof dictionary.services.detail
    ]?.name ?? slug
  );
}

function formatDate(date: Date | null): string {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default async function AdminClientsPage({
  searchParams,
}: ClientsPageProps) {
  const query = await searchParams;
  const clients = await db.client.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      case: true,
      _count: { select: { documents: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-slate-900">Clients</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage active clients, their matters, and portal access. Access codes
          are generated per client and shown once.
        </p>
      </div>

      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check the client fields and try again.
        </p>
      ) : null}

      <div className="overflow-x-auto border border-slate-200 bg-white">
        <table className="min-w-[900px] w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.1em] text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Renewal</th>
              <th className="px-4 py-3 font-semibold">Access code</th>
              <th className="px-4 py-3 font-semibold">Docs</th>
              <th className="px-4 py-3 font-semibold">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-slate-500">
                  No clients have been added yet.
                </td>
              </tr>
            ) : (
              clients.map((client) => (
                <tr
                  key={client.id}
                  className="group align-top transition-[background-color,box-shadow] duration-200 hover:bg-slate-50/90 hover:shadow-[inset_3px_0_0_#B59449]"
                >
                  <td className="px-4 py-4">
                    <p className="font-medium text-slate-900">{client.name}</p>
                    <p className="text-xs text-slate-500">{client.email}</p>
                    {client.company ? (
                      <p className="text-xs text-slate-500">{client.company}</p>
                    ) : null}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-700">
                    {serviceName(client.case?.service)}
                  </td>
                  <td className="px-4 py-4">
                    {client.case ? (
                      <span
                        className={`inline-flex whitespace-nowrap border px-2.5 py-1 text-[11px] font-semibold ${
                          caseStatusStyles[client.case.status] ??
                          "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                      >
                        {caseStatusLabels[client.case.status] ??
                          client.case.status.replaceAll("_", " ")}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500">—</span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-xs text-slate-600">
                    {formatDate(client.case?.renewalDate ?? null)}
                  </td>
                  <td className="px-4 py-4 text-xs">
                    {client.accessCodeHash ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 bg-emerald-500"
                        />
                        Active
                      </span>
                    ) : client.accessCodeRevokedAt ? (
                      <span className="font-semibold text-slate-500">Revoked</span>
                    ) : (
                      <span className="text-slate-500">Not created</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex min-w-6 justify-center border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold tabular-nums text-slate-600">
                      {client._count.documents}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={`/admin/clients/${client.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-slate-900"
                    >
                      Open
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <section className="border border-slate-200 bg-white p-6">
        <h2 className="font-display text-2xl text-slate-900">New client</h2>
        <p className="mt-2 text-sm text-slate-600">
          The case is created at the same time. Access codes are generated after
          saving.
        </p>

        <form action={createClient} className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="client-name" className={adminLabel}>
              Name
            </label>
            <input
              id="client-name"
              name="name"
              required
              minLength={2}
              maxLength={120}
              className={adminInput}
            />
          </div>
          <div>
            <label htmlFor="client-email" className={adminLabel}>
              Email
            </label>
            <input
              id="client-email"
              name="email"
              type="email"
              required
              className={adminInput}
            />
          </div>
          <div>
            <label htmlFor="client-company" className={adminLabel}>
              Company (optional)
            </label>
            <input
              id="client-company"
              name="company"
              maxLength={120}
              className={adminInput}
            />
          </div>
          <div>
            <label htmlFor="client-service" className={adminLabel}>
              Service
            </label>
            <select
              id="client-service"
              name="service"
              required
              defaultValue=""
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
            <label htmlFor="client-status" className={adminLabel}>
              Status
            </label>
            <select
              id="client-status"
              name="status"
              defaultValue="document_verification"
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
            <label htmlFor="client-renewal" className={adminLabel}>
              Renewal date (optional)
            </label>
            <input
              id="client-renewal"
              name="renewalDate"
              type="date"
              className={adminInput}
            />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className={adminButton}>
              Create client
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
