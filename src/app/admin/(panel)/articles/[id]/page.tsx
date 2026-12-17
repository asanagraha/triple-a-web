import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/article-form";
import { db } from "@/lib/db";
import { updateArticle } from "../../../actions";

export const dynamic = "force-dynamic";

type EditArticlePageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditArticlePage({
  params,
  searchParams,
}: EditArticlePageProps) {
  const { id } = await params;
  const query = await searchParams;
  const article = await db.article.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/admin/articles"
            className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4"
          >
            All articles
          </Link>
          <h1 className="mt-2 font-display text-3xl text-slate-900">
            Edit article
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated{" "}
            {new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            }).format(article.updatedAt)}
          </p>
        </div>
        {article.published ? (
          <Link
            href={`/en/insights/${article.slug}`}
            target="_blank"
            className="text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4"
          >
            View public page
          </Link>
        ) : null}
      </div>

      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check all fields. The slug must be unique and use lowercase words and
          hyphens.
        </p>
      ) : null}

      <ArticleForm
        action={updateArticle}
        submitLabel="Save article"
        defaults={{
          id: article.id,
          slug: article.slug,
          titleEn: article.titleEn,
          titleId: article.titleId,
          excerptEn: article.excerptEn,
          excerptId: article.excerptId,
          bodyEn: article.bodyEn,
          bodyId: article.bodyId,
          categoryEn: article.categoryEn,
          categoryId: article.categoryId,
          serviceSlug: article.serviceSlug,
          imageUrl: article.imageUrl,
          published: article.published,
        }}
      />
    </div>
  );
}
