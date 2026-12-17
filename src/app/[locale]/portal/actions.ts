"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearClientSession,
  findClientByAccessCode,
  getCurrentClient,
  setClientSession,
} from "@/lib/auth";
import { clientLoginSchema } from "@/lib/validation";
import { MAX_UPLOAD_BYTES, detectFileType, cleanOriginalName } from "@/lib/documents";
import { db } from "@/lib/db";
import { isLocale, localePath } from "@/lib/i18n";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export type ClientLoginState = {
  status: "idle" | "error";
  code?: "invalid" | "rate" | "error";
};

export async function loginClient(
  _previous: ClientLoginState,
  formData: FormData,
): Promise<ClientLoginState> {
  const locale = String(formData.get("locale") ?? "en");
  if (!isLocale(locale)) return { status: "error", code: "error" };

  const ip = await getClientIp();
  const limit = checkRateLimit(`client-login:${ip}`, 6, 10 * 60 * 1000);
  if (!limit.ok) return { status: "error", code: "rate" };

  const parsed = clientLoginSchema.safeParse({ code: formData.get("code") });
  if (!parsed.success) return { status: "error", code: "invalid" };

  try {
    const client = await findClientByAccessCode(parsed.data.code);
    if (!client) return { status: "error", code: "invalid" };

    await setClientSession(
      client.id,
      client.accessCodeSetAt?.getTime() ?? 0,
    );
  } catch {
    return { status: "error", code: "error" };
  }

  redirect(localePath(locale, "/portal"));
}

export async function logoutClient(formData: FormData): Promise<void> {
  const locale = String(formData.get("locale") ?? "en");
  await clearClientSession();
  redirect(localePath(isLocale(locale) ? locale : "en", "/portal"));
}

export type UploadState = {
  status: "idle" | "success" | "error";
  code?: "missing" | "tooLarge" | "type" | "rate" | "error";
};

export async function uploadDocument(
  _previous: UploadState,
  formData: FormData,
): Promise<UploadState> {
  const locale = String(formData.get("locale") ?? "en");
  if (!isLocale(locale)) return { status: "error", code: "error" };

  const client = await getCurrentClient();
  if (!client) return { status: "error", code: "error" };

  const limit = checkRateLimit(`upload:${client.id}`, 10, 60 * 60 * 1000);
  if (!limit.ok) return { status: "error", code: "rate" };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { status: "error", code: "missing" };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return { status: "error", code: "tooLarge" };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectFileType(buffer);
  if (!detected) {
    return { status: "error", code: "type" };
  }

  try {
    const storedName = `${randomUUID()}${detected.extension}`;

    const requirementId = String(formData.get("requirementId") ?? "");
    const requirement = requirementId
      ? await db.caseRequirement.findFirst({
          where: { id: requirementId, case: { clientId: client.id } },
          select: { id: true, label: true, status: true },
        })
      : null;

    await db.document.create({
      data: {
        clientId: client.id,
        originalName: cleanOriginalName(file.name) || `document${detected.extension}`,
        storedName,
        mimeType: detected.mimeType,
        size: file.size,
        category: requirement?.label ?? null,
        file: {
          create: {
            data: new Uint8Array(buffer),
          },
        },
      },
    });

    // A matching upload answers the request automatically; the team can still
    // move it to "verified" once the file has been checked.
    if (requirement && requirement.status !== "verified") {
      await db.caseRequirement.update({
        where: { id: requirement.id },
        data: { status: "received" },
      });
    }

    revalidatePath(localePath(locale, "/portal"));
    return { status: "success" };
  } catch {
    return { status: "error", code: "error" };
  }
}
