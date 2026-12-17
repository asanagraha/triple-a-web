import Link from "next/link";
import { db } from "@/lib/db";
import { adminButton } from "@/lib/styles";
import { deleteArticle } from "../../actions";

export const dynamic = "force-dynamic";

type ArticlesPageProps = {
  searchParams: Promise<{ saved?: string }>;
};

function formatDate(date: Date | null): string {
  if (!date) return "Not published";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default async function AdminArticlesPage({
  searchParams,
}: ArticlesPageProps) {
  const query = await searchParams;
  const articles = await db.article.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-slate-900">Articles</h1>
          <p className="mt-2 text-sm text-slate-600">
            English and Indonesian copy are stored together. Published articles
            appear on both insights pages.
          </p>
        </div>
        <Link href="/admin/articles/new" className={adminButton}>
          New article
        </Link>
      </div>

      {query.saved ? (
        <p className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Article saved.
        </p>
      ) : null}

      <div className="overflow-x-auto border border-slate-200 bg-white">
        <table className="min-w-[800px] w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.1em] text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Title (EN)</th>
              <th className="px-4 py-3 font-semibold">Slug</th>
              <th className="px-4 py-3 font-semibold">Published</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {articles.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-slate-500">
                  No articles yet. Create the first one.
                </td>
              </tr>
            ) : (
              articles.map((article) => (
                <tr key={article.id} className="align-top">
                  <td className="px-4 py-4 font-medium text-slate-900">
                    {article.titleEn}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-slate-600">
                    {article.slug}
                  </td>
                  <td className="px-4 py-4 text-xs">
                    {article.published ? (
                      <span className="font-semibold text-emerald-700">Yes</span>
                    ) : (
                      <span className="text-slate-500">No</span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-xs text-slate-600">
                    {formatDate(article.publishedAt)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/articles/${article.id}`}
                        className="text-xs font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4"
                      >
                        Edit
                      </Link>
                      <form action={deleteArticle}>
                        <input type="hidden" name="id" value={article.id} />
                        <button
                          type="submit"
                          className="text-xs font-semibold text-red-700 underline decoration-red-200 underline-offset-4"
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
