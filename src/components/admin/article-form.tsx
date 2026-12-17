import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import {
  adminButton,
  adminButtonLight,
  adminInput,
  adminLabel,
} from "@/lib/styles";

type ArticleDefaults = {
  id?: string;
  slug?: string;
  titleEn?: string;
  titleId?: string;
  excerptEn?: string;
  excerptId?: string;
  bodyEn?: string;
  bodyId?: string;
  categoryEn?: string;
  categoryId?: string;
  serviceSlug?: string | null;
  imageUrl?: string | null;
  published?: boolean;
};

type ArticleFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  defaults?: ArticleDefaults;
  submitLabel: string;
};

export function ArticleForm({
  action,
  defaults = {},
  submitLabel,
}: ArticleFormProps) {
  return (
    <form action={action} className="space-y-6">
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}

      <section className="border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-900">Shared details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="article-slug" className={adminLabel}>
              Slug
            </label>
            <input
              id="article-slug"
              name="slug"
              defaultValue={defaults.slug}
              required
              placeholder="pt-pma-preparation"
              className={adminInput}
            />
            <p className="mt-1 text-xs text-slate-500">
              Lowercase words and hyphens. Changing it changes the public URL.
            </p>
          </div>
          <div>
            <label htmlFor="article-service" className={adminLabel}>
              Related service (optional)
            </label>
            <select
              id="article-service"
              name="serviceSlug"
              defaultValue={defaults.serviceSlug ?? ""}
              className={adminInput}
            >
              <option value="">No related service</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.slug}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="article-category-en" className={adminLabel}>
              Category (EN)
            </label>
            <input
              id="article-category-en"
              name="categoryEn"
              defaultValue={defaults.categoryEn}
              required
              className={adminInput}
            />
          </div>
          <div>
            <label htmlFor="article-category-id" className={adminLabel}>
              Category (ID)
            </label>
            <input
              id="article-category-id"
              name="categoryId"
              defaultValue={defaults.categoryId}
              required
              className={adminInput}
            />
          </div>
        </div>

        <label className="mt-5 flex items-center gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            name="published"
            defaultChecked={defaults.published}
            className="h-4 w-4 accent-slate-900"
          />
          Published on the public insights pages
        </label>
      </section>

      <section className="border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-900">Cover image</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-[220px_1fr] sm:items-start">
          {defaults.imageUrl ? (
            <Image
              src={defaults.imageUrl}
              alt=""
              width={480}
              height={270}
              unoptimized
              className="h-32 w-full border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-32 w-full items-center justify-center border border-dashed border-slate-300 text-xs text-slate-400">
              No image
            </div>
          )}
          <div className="space-y-3">
            <div>
              <label htmlFor="article-image" className={adminLabel}>
                Upload image
              </label>
              <input
                id="article-image"
                name="image"
                type="file"
                accept="image/jpeg,image/png"
                className="block w-full text-sm text-slate-700 file:mr-3 file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-slate-700"
              />
              <p className="mt-1 text-xs text-slate-500">
                JPG or PNG, maximum 4 MB. Shown on the insights list and the
                article page.
              </p>
            </div>
            {defaults.imageUrl ? (
              <label className="flex items-center gap-3 text-sm text-slate-700">
                <input
                  type="checkbox"
                  name="removeImage"
                  className="h-4 w-4 accent-slate-900"
                />
                Remove current image
              </label>
            ) : null}
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">English</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="article-title-en" className={adminLabel}>
                Title
              </label>
              <input
                id="article-title-en"
                name="titleEn"
                defaultValue={defaults.titleEn}
                required
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="article-excerpt-en" className={adminLabel}>
                Excerpt
              </label>
              <textarea
                id="article-excerpt-en"
                name="excerptEn"
                defaultValue={defaults.excerptEn}
                required
                rows={3}
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="article-body-en" className={adminLabel}>
                Body
              </label>
              <textarea
                id="article-body-en"
                name="bodyEn"
                defaultValue={defaults.bodyEn}
                required
                rows={12}
                className={adminInput}
              />
              <p className="mt-1 text-xs text-slate-500">
                Separate paragraphs with a blank line.
              </p>
            </div>
          </div>
        </section>

        <section className="border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-900">Indonesian</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="article-title-id" className={adminLabel}>
                Title
              </label>
              <input
                id="article-title-id"
                name="titleId"
                defaultValue={defaults.titleId}
                required
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="article-excerpt-id" className={adminLabel}>
                Excerpt
              </label>
              <textarea
                id="article-excerpt-id"
                name="excerptId"
                defaultValue={defaults.excerptId}
                required
                rows={3}
                className={adminInput}
              />
            </div>
            <div>
              <label htmlFor="article-body-id" className={adminLabel}>
                Body
              </label>
              <textarea
                id="article-body-id"
                name="bodyId"
                defaultValue={defaults.bodyId}
                required
                rows={12}
                className={adminInput}
              />
              <p className="mt-1 text-xs text-slate-500">
                Separate paragraphs with a blank line.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className={adminButton}>
          {submitLabel}
        </button>
        <Link href="/admin/articles" className={adminButtonLight}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
