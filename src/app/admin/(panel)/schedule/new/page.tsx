import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ConsultationForm } from "@/components/admin/consultation-form";
import { services } from "@/data/services";
import { createConsultation } from "@/app/admin/actions";
import { db } from "@/lib/db";
import { getDictionary } from "@/lib/i18n";
import { wibDateInput } from "@/lib/schedule";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New consultation · TRIPLE-A admin",
};

const dictionary = getDictionary("en");

export default async function NewConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;

  const clients = await db.client.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, company: true },
  });

  if (clients.length === 0) {
    redirect("/admin/clients?error=noclient");
  }

  const serviceOptions = services.map((service) => ({
    value: service.slug,
    label:
      dictionary.services.detail[
        service.slug as keyof typeof dictionary.services.detail
      ]?.name ?? service.slug,
  }));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/admin/schedule"
          className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4"
        >
          Back to schedule
        </Link>
        <h1 className="mt-2 font-display text-3xl text-slate-900">
          New consultation
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Book a session for an existing client. Confirmed sessions appear on
          the schedule board and in the client portal immediately.
        </p>
      </div>

      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check the fields and try again. The reference may already be in use.
        </p>
      ) : null}

      <section className="border border-slate-200 bg-white p-6">
        <ConsultationForm
          action={createConsultation}
          clients={clients}
          services={serviceOptions}
          defaults={{
            clientId: "",
            service: "",
            topicKey: "documents",
            date: wibDateInput(new Date()),
            time: "10:00",
            durationMin: 45,
            mode: "video",
            status: "scheduled",
            lawyer: "Akira",
            reference: "",
          }}
          submitLabel="Create consultation"
          cancelHref="/admin/schedule"
        />
      </section>
    </div>
  );
}
