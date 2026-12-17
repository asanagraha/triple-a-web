import { NextResponse } from "next/server";
import { getCurrentClient } from "@/lib/auth";
import { db } from "@/lib/db";
import { fileDownloadResponse } from "@/lib/documents";

type DownloadRouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: DownloadRouteProps) {
  const client = await getCurrentClient();
  if (!client) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const document = await db.document.findFirst({
    where: { id, clientId: client.id },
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
