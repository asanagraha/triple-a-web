"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAdminSession,
  hashAccessCode,
  requireAdmin,
} from "@/lib/auth";
import { generateAccessCode, isInquiryStatus } from "@/lib/constants";
import { db } from "@/lib/db";
import { deleteArticleImage, saveArticleImage } from "@/lib/article-images";
import { wibToDate } from "@/lib/schedule";
import {
  articleSchema,
  caseRequirementSchema,
  caseStepSchema,
  clientSchema,
  consultationSchema,
} from "@/lib/validation";

function renewalDate(value: string | undefined): Date | null {
  return value ? new Date(`${value}T00:00:00.000Z`) : null;
}

function refreshAdmin(path: string) {
  revalidatePath("/admin");
  revalidatePath(path);
}

export async function logoutAdmin(): Promise<void> {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function updateInquiryStatus(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");

  if (id && isInquiryStatus(status)) {
    await db.inquiry.update({ where: { id }, data: { status } });
    refreshAdmin(`/admin/inquiries/${id}`);
  }

  revalidatePath("/admin/inquiries");
}

export async function deleteInquiry(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (id) {
    await db.inquiry.delete({ where: { id } });
    refreshAdmin("/admin/inquiries");
  }

  redirect("/admin/inquiries");
}

export async function createClient(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = clientSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    service: formData.get("service"),
    status: formData.get("status"),
    renewalDate: formData.get("renewalDate") || undefined,
  });

  if (!parsed.success) redirect("/admin/clients?error=1");

  const client = await db.client.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      case: {
        create: {
          service: parsed.data.service,
          status: parsed.data.status,
          renewalDate: renewalDate(parsed.data.renewalDate),
        },
      },
    },
  });

  redirect(`/admin/clients/${client.id}`);
}

export async function updateClient(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/clients");

  const parsed = clientSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company") || undefined,
    service: formData.get("service"),
    status: formData.get("status"),
    renewalDate: formData.get("renewalDate") || undefined,
  });

  if (!parsed.success) redirect(`/admin/clients/${id}?error=1`);

  await db.client.update({
    where: { id },
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || null,
      case: {
        upsert: {
          update: {
            service: parsed.data.service,
            status: parsed.data.status,
            renewalDate: renewalDate(parsed.data.renewalDate),
          },
          create: {
            service: parsed.data.service,
            status: parsed.data.status,
            renewalDate: renewalDate(parsed.data.renewalDate),
          },
        },
      },
    },
  });

  refreshAdmin(`/admin/clients/${id}`);
  redirect(`/admin/clients/${id}?saved=1`);
}

export type CodeState = {
  status: "idle" | "success" | "error";
  code?: string;
  message?: string;
};

export async function generateClientCode(
  _previous: CodeState,
  formData: FormData,
): Promise<CodeState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing client." };

  try {
    const code = generateAccessCode();
    await db.client.update({
      where: { id },
      data: {
        accessCodeHash: hashAccessCode(code),
        accessCodeSetAt: new Date(),
        accessCodeRevokedAt: null,
      },
    });

    refreshAdmin(`/admin/clients/${id}`);
    return { status: "success", code };
  } catch {
    return {
      status: "error",
      message: "Could not create a code. Check the server logs.",
    };
  }
}

export async function revokeClientCode(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (id) {
    await db.client.update({
      where: { id },
      data: {
        accessCodeHash: null,
        accessCodeRevokedAt: new Date(),
      },
    });
    refreshAdmin(`/admin/clients/${id}`);
  }

  redirect(`/admin/clients/${id}`);
}

export async function deleteClient(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (id) {
    await db.client.delete({ where: { id } });
    refreshAdmin("/admin/clients");
  }

  redirect("/admin/clients");
}

function articleInput(formData: FormData) {
  return articleSchema.safeParse({
    slug: formData.get("slug"),
    titleEn: formData.get("titleEn"),
    titleId: formData.get("titleId"),
    excerptEn: formData.get("excerptEn"),
    excerptId: formData.get("excerptId"),
    bodyEn: formData.get("bodyEn"),
    bodyId: formData.get("bodyId"),
    categoryEn: formData.get("categoryEn"),
    categoryId: formData.get("categoryId"),
    serviceSlug: formData.get("serviceSlug") || undefined,
    published: formData.get("published") === "on",
  });
}

export async function createArticle(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = articleInput(formData);
  if (!parsed.success) redirect("/admin/articles/new?error=1");

  const image = formData.get("image");
  let imageUrl: string | null = null;
  if (image instanceof File && image.size > 0) {
    imageUrl = await saveArticleImage(image);
    if (!imageUrl) redirect("/admin/articles/new?error=1");
  }

  try {
    await db.article.create({
      data: {
        ...parsed.data,
        serviceSlug: parsed.data.serviceSlug || null,
        imageUrl,
        publishedAt: parsed.data.published ? new Date() : null,
      },
    });
  } catch {
    redirect("/admin/articles/new?error=1");
  }

  revalidatePath("/en/insights");
  revalidatePath("/id/insights");
  revalidatePath("/ru/insights");
  revalidatePath("/admin/articles");
  redirect("/admin/articles?saved=1");
}

export async function updateArticle(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/articles");

  const parsed = articleInput(formData);
  if (!parsed.success) redirect(`/admin/articles/${id}?error=1`);

  const current = await db.article.findUnique({ where: { id } });
  if (!current) redirect("/admin/articles");

  const image = formData.get("image");
  const removeImage = formData.get("removeImage") === "on";
  let imageUrl = current.imageUrl;

  if (image instanceof File && image.size > 0) {
    const saved = await saveArticleImage(image);
    if (!saved) redirect(`/admin/articles/${id}?error=1`);
    await deleteArticleImage(current.imageUrl);
    imageUrl = saved;
  } else if (removeImage) {
    await deleteArticleImage(current.imageUrl);
    imageUrl = null;
  }

  try {
    await db.article.update({
      where: { id },
      data: {
        ...parsed.data,
        serviceSlug: parsed.data.serviceSlug || null,
        imageUrl,
        publishedAt: parsed.data.published
          ? (current.publishedAt ?? new Date())
          : null,
      },
    });
  } catch {
    redirect(`/admin/articles/${id}?error=1`);
  }

  revalidatePath("/en/insights");
  revalidatePath("/id/insights");
  revalidatePath("/ru/insights");
  revalidatePath(`/en/insights/${parsed.data.slug}`);
  revalidatePath(`/id/insights/${parsed.data.slug}`);
  revalidatePath(`/ru/insights/${parsed.data.slug}`);
  revalidatePath("/admin/articles");
  redirect("/admin/articles?saved=1");
}

export async function deleteArticle(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (id) {
    await db.article.delete({ where: { id } });
    revalidatePath("/en/insights");
    revalidatePath("/id/insights");
    revalidatePath("/admin/articles");
  }

  redirect("/admin/articles");
}

/* ------------------------------------------------------------------ */
/* Consultations                                                       */
/* ------------------------------------------------------------------ */

function consultationInput(formData: FormData) {
  return consultationSchema.safeParse({
    clientId: formData.get("clientId"),
    service: formData.get("service"),
    topicKey: formData.get("topicKey"),
    date: formData.get("date"),
    time: formData.get("time"),
    durationMin: formData.get("durationMin"),
    mode: formData.get("mode"),
    status: formData.get("status"),
    lawyer: formData.get("lawyer"),
    reference: formData.get("reference") || undefined,
  });
}

async function nextConsultationReference(year: number): Promise<string> {
  const prefix = `TA-${year}-`;
  const last = await db.consultation.findFirst({
    where: { reference: { startsWith: prefix } },
    orderBy: { reference: "desc" },
    select: { reference: true },
  });
  const parsed = last
    ? Number.parseInt(last.reference.slice(prefix.length), 10)
    : 0;
  const next = Number.isFinite(parsed) && parsed > 0 ? parsed + 1 : 1;
  return `${prefix}${String(next).padStart(4, "0")}`;
}

function refreshSchedule(clientId: string) {
  revalidatePath("/admin/schedule");
  revalidatePath("/admin");
  revalidatePath(`/admin/clients/${clientId}`);
  for (const locale of ["en", "id", "ru"] as const) {
    revalidatePath(`/${locale}/portal`);
  }
}

export async function createConsultation(formData: FormData): Promise<void> {
  await requireAdmin();

  const parsed = consultationInput(formData);
  if (!parsed.success) redirect("/admin/schedule/new?error=1");

  const client = await db.client.findUnique({
    where: { id: parsed.data.clientId },
    select: { id: true, case: { select: { service: true } } },
  });
  if (!client) redirect("/admin/schedule/new?error=1");

  const input = parsed.data;
  const year = Number(input.date.slice(0, 4));
  const explicitReference = input.reference?.trim();
  let created = false;

  // Auto references can collide under concurrent writers; retry a few times.
  for (let attempt = 0; attempt < 5 && !created; attempt += 1) {
    try {
      const reference =
        explicitReference || (await nextConsultationReference(year));
      await db.consultation.create({
        data: {
          clientId: input.clientId,
          service: input.service,
          topicKey: input.topicKey,
          scheduledAt: wibToDate(input.date, input.time),
          durationMin: input.durationMin,
          mode: input.mode,
          status: input.status,
          lawyer: input.lawyer,
          reference,
        },
      });
      created = true;
    } catch {
      if (explicitReference) break;
    }
  }

  if (!created) redirect("/admin/schedule/new?error=1");

  refreshSchedule(input.clientId);
  redirect("/admin/schedule?saved=1");
}

export async function updateConsultation(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/schedule");

  const parsed = consultationInput(formData);
  if (!parsed.success) redirect(`/admin/schedule/${id}?error=1`);

  const current = await db.consultation.findUnique({
    where: { id },
    select: { reference: true },
  });
  if (!current) redirect("/admin/schedule");

  const input = parsed.data;
  let updated = false;

  try {
    await db.consultation.update({
      where: { id },
      data: {
        clientId: input.clientId,
        service: input.service,
        topicKey: input.topicKey,
        scheduledAt: wibToDate(input.date, input.time),
        durationMin: input.durationMin,
        mode: input.mode,
        status: input.status,
        lawyer: input.lawyer,
        reference: input.reference?.trim() || current.reference,
      },
    });
    updated = true;
  } catch {
    updated = false;
  }

  if (!updated) redirect(`/admin/schedule/${id}?error=1`);

  refreshSchedule(input.clientId);
  redirect(`/admin/schedule/${id}?saved=1`);
}

/* ------------------------------------------------------------------ */
/* Case progress and requested files                                   */
/* ------------------------------------------------------------------ */

function refreshCase(clientId: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/clients");
  revalidatePath(`/admin/clients/${clientId}`);
  for (const locale of ["en", "id", "ru"] as const) {
    revalidatePath(`/${locale}/portal`);
  }
}

export async function addCaseStep(formData: FormData): Promise<void> {
  await requireAdmin();

  const clientId = String(formData.get("clientId") ?? "");
  if (!clientId) redirect("/admin/clients");

  const parsed = caseStepSchema.safeParse({
    title: formData.get("title"),
    note: String(formData.get("note") ?? "").trim() || undefined,
    status: formData.get("status") || "upcoming",
  });
  if (!parsed.success) redirect(`/admin/clients/${clientId}?error=1#progress`);

  const target = await db.case.findUnique({
    where: { clientId },
    select: { id: true },
  });
  if (!target) redirect(`/admin/clients/${clientId}?error=1#progress`);

  const last = await db.caseStep.aggregate({
    where: { caseId: target.id },
    _max: { position: true },
  });

  await db.caseStep.create({
    data: {
      caseId: target.id,
      title: parsed.data.title,
      note: parsed.data.note || null,
      status: parsed.data.status,
      position: (last._max.position ?? -1) + 1,
    },
  });

  refreshCase(clientId);
  redirect(`/admin/clients/${clientId}?saved=steps#progress`);
}

export async function updateCaseStep(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/clients");

  const step = await db.caseStep.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!step) redirect("/admin/clients");

  const parsed = caseStepSchema.safeParse({
    title: formData.get("title"),
    note: String(formData.get("note") ?? "").trim() || undefined,
    status: formData.get("status"),
  });
  if (!parsed.success)
    redirect(`/admin/clients/${step.case.clientId}?error=1#progress`);

  await db.caseStep.update({
    where: { id },
    data: {
      title: parsed.data.title,
      note: parsed.data.note || null,
      status: parsed.data.status,
    },
  });

  refreshCase(step.case.clientId);
  redirect(`/admin/clients/${step.case.clientId}?saved=steps#progress`);
}

export async function deleteCaseStep(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/clients");

  const step = await db.caseStep.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!step) redirect("/admin/clients");

  await db.caseStep.delete({ where: { id } });

  refreshCase(step.case.clientId);
  redirect(`/admin/clients/${step.case.clientId}?saved=steps#progress`);
}

export async function moveCaseStep(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = String(formData.get("direction") ?? "");
  if (!id || (direction !== "up" && direction !== "down")) {
    redirect("/admin/clients");
  }

  const step = await db.caseStep.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!step) redirect("/admin/clients");

  const siblings = await db.caseStep.findMany({
    where: { caseId: step.caseId },
    orderBy: { position: "asc" },
  });
  const index = siblings.findIndex((item) => item.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;

  if (index >= 0 && swapIndex >= 0 && swapIndex < siblings.length) {
    const other = siblings[swapIndex];
    await db.$transaction([
      db.caseStep.update({
        where: { id: step.id },
        data: { position: other.position },
      }),
      db.caseStep.update({
        where: { id: other.id },
        data: { position: step.position },
      }),
    ]);
  }

  refreshCase(step.case.clientId);
  redirect(`/admin/clients/${step.case.clientId}?saved=steps#progress`);
}

export async function addCaseRequirement(formData: FormData): Promise<void> {
  await requireAdmin();

  const clientId = String(formData.get("clientId") ?? "");
  if (!clientId) redirect("/admin/clients");

  const parsed = caseRequirementSchema.safeParse({
    label: formData.get("label"),
    note: String(formData.get("note") ?? "").trim() || undefined,
    status: formData.get("status") || "needed",
  });
  if (!parsed.success) redirect(`/admin/clients/${clientId}?error=1#progress`);

  const target = await db.case.findUnique({
    where: { clientId },
    select: { id: true },
  });
  if (!target) redirect(`/admin/clients/${clientId}?error=1#progress`);

  const last = await db.caseRequirement.aggregate({
    where: { caseId: target.id },
    _max: { position: true },
  });

  await db.caseRequirement.create({
    data: {
      caseId: target.id,
      label: parsed.data.label,
      note: parsed.data.note || null,
      status: parsed.data.status,
      position: (last._max.position ?? -1) + 1,
    },
  });

  refreshCase(clientId);
  redirect(`/admin/clients/${clientId}?saved=files#progress`);
}

export async function updateCaseRequirement(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/clients");

  const requirement = await db.caseRequirement.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!requirement) redirect("/admin/clients");

  const parsed = caseRequirementSchema.safeParse({
    label: formData.get("label"),
    note: String(formData.get("note") ?? "").trim() || undefined,
    status: formData.get("status"),
  });
  if (!parsed.success)
    redirect(`/admin/clients/${requirement.case.clientId}?error=1#progress`);

  await db.caseRequirement.update({
    where: { id },
    data: {
      label: parsed.data.label,
      note: parsed.data.note || null,
      status: parsed.data.status,
    },
  });

  refreshCase(requirement.case.clientId);
  redirect(`/admin/clients/${requirement.case.clientId}?saved=files#progress`);
}

export async function deleteCaseRequirement(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/admin/clients");

  const requirement = await db.caseRequirement.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!requirement) redirect("/admin/clients");

  await db.caseRequirement.delete({ where: { id } });

  refreshCase(requirement.case.clientId);
  redirect(`/admin/clients/${requirement.case.clientId}?saved=files#progress`);
}

export async function moveCaseRequirement(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = String(formData.get("direction") ?? "");
  if (!id || (direction !== "up" && direction !== "down")) {
    redirect("/admin/clients");
  }

  const requirement = await db.caseRequirement.findUnique({
    where: { id },
    include: { case: { select: { clientId: true } } },
  });
  if (!requirement) redirect("/admin/clients");

  const siblings = await db.caseRequirement.findMany({
    where: { caseId: requirement.caseId },
    orderBy: { position: "asc" },
  });
  const index = siblings.findIndex((item) => item.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;

  if (index >= 0 && swapIndex >= 0 && swapIndex < siblings.length) {
    const other = siblings[swapIndex];
    await db.$transaction([
      db.caseRequirement.update({
        where: { id: requirement.id },
        data: { position: other.position },
      }),
      db.caseRequirement.update({
        where: { id: other.id },
        data: { position: requirement.position },
      }),
    ]);
  }

  refreshCase(requirement.case.clientId);
  redirect(`/admin/clients/${requirement.case.clientId}?saved=files#progress`);
}

