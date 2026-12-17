import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { fileDownloadResponse } from "@/lib/documents";

type AdminDownloadProps = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: AdminDownloadProps) {
  const session = await getAdminSession();
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const document = await db.document.findUnique({
    where: { id },
    include: { file: true },
  });

  if (!document) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (!document.file) {
    return new NextResponse("File not found", { status: 404 });
  }

  return fileDownloadResponse(
    document.file.data,
    document.mimeType,
    document.originalName,
  );
}
