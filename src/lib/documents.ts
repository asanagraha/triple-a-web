import path from "node:path";

/** Vercel rejects request bodies above 4.5 MB, so keep uploads under that. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export type DetectedFileType = {
  mimeType: "application/pdf" | "image/jpeg" | "image/png";
  extension: ".pdf" | ".jpg" | ".png";
};

export function detectFileType(buffer: Buffer): DetectedFileType | null {
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return { mimeType: "application/pdf", extension: ".pdf" };
  }

  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return { mimeType: "image/jpeg", extension: ".jpg" };
  }

  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    )
  ) {
    return { mimeType: "image/png", extension: ".png" };
  }

  return null;
}

/** Keep a readable name for display, never use it as the stored filename. */
export function cleanOriginalName(name: string): string {
  return path
    .basename(name)
    .replace(/[^a-zA-Z0-9._ -]/g, "_")
    .replace(/\s+/g, " ")
    .slice(0, 180);
}

/** Response for a stored file download; never cached. */
export function fileDownloadResponse(
  data: Uint8Array,
  mimeType: string,
  originalName: string,
): Response {
  const encodedName = encodeURIComponent(originalName);

  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": mimeType,
      "Content-Length": String(data.byteLength),
      "Content-Disposition": `attachment; filename*=UTF-8''${encodedName}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
