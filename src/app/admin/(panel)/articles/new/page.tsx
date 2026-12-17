import Link from "next/link";
import { ArticleForm } from "@/components/admin/article-form";
import { createArticle } from "../../../actions";

export const dynamic = "force-dynamic";

type NewArticlePageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function NewArticlePage({
  searchParams,
}: NewArticlePageProps) {
  const query = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/articles"
          className="text-xs font-semibold text-slate-500 underline decoration-slate-300 underline-offset-4"
        >
          All articles
        </Link>
        <h1 className="mt-2 font-display text-3xl text-slate-900">
          New article
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Saves to the local database. The public pages update immediately.
        </p>
      </div>

      {query.error ? (
        <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          Check all fields. The slug must be unique and use lowercase words and
          hyphens.
        </p>
      ) : null}

      <ArticleForm action={createArticle} submitLabel="Create article" />
    </div>
  );
}
