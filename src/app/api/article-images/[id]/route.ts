import { NextResponse } from "next/server";
import { db } from "@/lib/db";

type ArticleImageRouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: ArticleImageRouteProps,
) {
  const { id } = await params;
  const image = await db.articleImage.findUnique({ where: { id } });

  if (!image) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.mimeType,
      "Content-Length": String(image.size),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
