import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultationForm } from "@/components/admin/consultation-form";
import { services } from "@/data/services";
import { updateConsultation } from "@/app/admin/actions";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { wibDateInput, wibTimeInput } from "@/lib/schedule";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit consultation · TRIPLE-A admin",
};

const dictionary = getDictionary("en");

const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

export default async function EditConsultationPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;

  const [consultation, clients] = await Promise.all([
    db.consultation.findUnique({
      where: { id },
      include: { client: { select: { id: true, name: true, company: true } } },
    }),
    db.client.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, company: true },
    }),
  ]);

  if (!consultation) notFound();

  const serviceOptions = services.map((service) => ({
    value: service.slug,
    label:
      dictionary.services.detail[
        service.slug as keyof typeof dictionary.services.detail
      ]?.name ?? service.slug,
  }));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/schedule"
            className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4"
          >
            Back to schedule
          </Link>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            Edit consultation
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {consultation.reference} ·{" "}
            {dateTimeFormat.format(consultation.scheduledAt)} WIB
          </p>
        </div>
        <Link
          href={`/admin/clients/${consultation.client.id}`}
          className="border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-500"
        >
          Open client record
        </Link>
      </div>

      {query.saved ? (
        <p className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Consultation updated. The schedule board and client portal now show
          the new details.
        </p>
      ) : null}
      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check the fields and try again. The reference may already be in use.
        </p>
      ) : null}

      <section className="border border-slate-200 bg-white p-6">
        <ConsultationForm
          action={updateConsultation}
          consultationId={consultation.id}
          clients={clients}
          services={serviceOptions}
          defaults={{
            clientId: consultation.clientId,
            service: consultation.service,
            topicKey: consultation.topicKey,
            date: wibDateInput(consultation.scheduledAt),
            time: wibTimeInput(consultation.scheduledAt),
            durationMin: consultation.durationMin,
            mode: consultation.mode,
            status: consultation.status,
            lawyer: consultation.lawyer,
            reference: consultation.reference,
          }}
          submitLabel="Save changes"
          cancelHref="/admin/schedule"
        />
      </section>
    </div>
  );
}
