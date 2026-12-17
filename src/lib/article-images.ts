import { db } from "@/lib/db";
import { detectFileType, MAX_UPLOAD_BYTES } from "@/lib/documents";

const publicPrefix = "/api/article-images/";

/**
 * Validate and store an uploaded cover image in PostgreSQL. Returns the
 * public API URL, or null when the file is empty or not an accepted image.
 */
export async function saveArticleImage(file: File): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > MAX_UPLOAD_BYTES) return null;

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectFileType(buffer);
  if (!detected || detected.mimeType === "application/pdf") return null;

  const record = await db.articleImage.create({
    data: {
      mimeType: detected.mimeType,
      size: buffer.length,
      data: new Uint8Array(buffer),
    },
    select: { id: true },
  });

  return `${publicPrefix}${record.id}`;
}

/** Remove a previously stored cover image from the database. */
export async function deleteArticleImage(imageUrl: string | null | undefined) {
  if (!imageUrl || !imageUrl.startsWith(publicPrefix)) return;

  const id = imageUrl.slice(publicPrefix.length).split("?")[0];
  if (!id) return;

  try {
    await db.articleImage.delete({ where: { id } });
  } catch {
    // The image may already be gone; the article record is the source of truth.
  }
}
