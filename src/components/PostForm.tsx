"use client";

import { useActionState } from "react";
import { LangTabs } from "@/components/LangTabs";
import {
  LocalizedTextField,
  LocalizedRichTextField,
  LocalizedMetaDescription,
} from "@/components/LocalizedFields";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import type { PostFormState } from "@/app/actions/posts";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};
type CategoryItem = { id: string; label: string };

type PostFormProps = {
  action: (state: PostFormState, formData: FormData) => Promise<PostFormState>;
  submitLabel: string;
  initialPost?: {
    title: string;
    slug: string;
    thumbnail: string | null;
    content: string;
    categoryId: string | null;
    metaDescription: string | null;
    titleEn?: string | null;
    contentEn?: string | null;
    metaDescriptionEn?: string | null;
  };
  mediaLibrary: MediaItem[];
  categories: CategoryItem[];
};

export default function PostForm({
  action,
  submitLabel,
  initialPost,
  mediaLibrary,
  categories,
}: PostFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-5 rounded-md bg-[var(--color-stone)] p-6"
    >
      <LangTabs>
        <LocalizedTextField
          label="Title"
          name="title"
          required
          hrValue={initialPost?.title}
          enValue={initialPost?.titleEn}
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            URL slug (optional)
          </label>
          <p className="mb-2 text-xs text-neutral-500">
            The post&apos;s URL is /blog/&lt;slug&gt;. Leave blank to
            auto-generate from the title.
          </p>
          <input
            type="text"
            name="slug"
            defaultValue={initialPost?.slug}
            placeholder="npr. kako-ostati-dosljedan-u-praksi"
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
          />
        </div>

        <LocalizedMetaDescription
          hrValue={initialPost?.metaDescription}
          enValue={initialPost?.metaDescriptionEn}
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Thumbnail
          </label>
          <ThumbnailPicker
            name="thumbnail"
            initialUrl={initialPost?.thumbnail}
            mediaLibrary={mediaLibrary}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Category
          </label>
          <select
            name="categoryId"
            defaultValue={initialPost?.categoryId ?? ""}
            className="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
          >
            <option value="">— None —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <LocalizedRichTextField
          label="Content"
          name="content"
          hrValue={initialPost?.content}
          enValue={initialPost?.contentEn}
        />
      </LangTabs>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-[var(--brand-yellow)] px-5 py-2 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)] disabled:opacity-50"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
