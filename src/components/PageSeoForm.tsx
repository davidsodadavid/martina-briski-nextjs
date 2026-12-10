"use client";

import { useActionState, useState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import { savePageSeo, type PageSeoFormState } from "@/app/actions/pageSeo";
import { PAGE_SEO_PAGES, SEO_TITLE_MAX, type PageSeoKey } from "@/lib/pageSeo";
import { META_DESCRIPTION_MAX } from "@/lib/seoFields";

type MediaItem = { id: string; url: string; filename: string; alt: string | null };

export type PageSeoValues = {
  title: string | null;
  description: string | null;
  titleEn: string | null;
  descriptionEn: string | null;
  ogImage: string | null;
};

type Defaults = { hr: { title: string; description: string }; en: { title: string; description: string } };

const inputClassName =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none";
const labelClassName = "mb-1 block text-sm font-medium text-neutral-700";

/** Text input/textarea with a live "n / max" counter. */
function CountedField({
  name,
  label,
  initial,
  placeholder,
  max,
  multiline = false,
}: {
  name: string;
  label: string;
  initial: string | null;
  placeholder: string;
  max: number;
  multiline?: boolean;
}) {
  const [value, setValue] = useState(initial ?? "");
  const props = {
    name,
    value,
    placeholder,
    maxLength: max,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValue(e.target.value),
    className: inputClassName,
  };
  return (
    <div>
      <label className={labelClassName}>{label}</label>
      {multiline ? <textarea rows={2} {...props} /> : <input type="text" {...props} />}
      <p
        className={`mt-1 text-right text-xs ${
          value.length >= max ? "text-red-600" : "text-neutral-400"
        }`}
      >
        {value.length} / {max}
      </p>
    </div>
  );
}

export default function PageSeoForm({
  values,
  defaults,
  mediaLibrary,
}: {
  values: Partial<Record<PageSeoKey, PageSeoValues>>;
  defaults: Record<PageSeoKey, Defaults>;
  mediaLibrary: MediaItem[];
}) {
  const [state, formAction, pending] = useActionState<PageSeoFormState, FormData>(
    savePageSeo,
    {}
  );

  return (
    <form
      action={formAction}
      className="flex flex-col gap-4 rounded-md bg-[var(--color-stone)] p-6"
    >
      <p className="text-sm text-neutral-600">
        Title, description and share image shown in Google results and link
        previews (WhatsApp, Facebook, Instagram…) for the main pages. Leave a
        field empty to keep the default (shown in grey). Blog posts, programs,
        events and products are edited on their own pages.
      </p>

      {PAGE_SEO_PAGES.map(({ key, label, path }) => {
        const v = values[key];
        const d = defaults[key];
        const edited = Boolean(
          v && (v.title || v.description || v.titleEn || v.descriptionEn || v.ogImage)
        );
        return (
          <details
            key={key}
            className="rounded-md border border-neutral-300 bg-white/60 p-4"
          >
            <summary className="cursor-pointer text-sm font-medium text-neutral-800">
              {label}{" "}
              <span className="font-normal text-neutral-500">— {path}</span>
              {edited && (
                <span className="ml-2 rounded bg-[var(--brand-yellow)] px-1.5 py-0.5 text-xs text-[var(--brand-text)]">
                  edited
                </span>
              )}
            </summary>

            <div className="mt-4 flex flex-col gap-4">
              <CountedField
                name={`${key}.title`}
                label="Title (Croatian)"
                initial={v?.title ?? null}
                placeholder={d.hr.title}
                max={SEO_TITLE_MAX}
              />
              <CountedField
                name={`${key}.description`}
                label="Description (Croatian)"
                initial={v?.description ?? null}
                placeholder={d.hr.description}
                max={META_DESCRIPTION_MAX}
                multiline
              />
              <CountedField
                name={`${key}.titleEn`}
                label="Title (English)"
                initial={v?.titleEn ?? null}
                placeholder={d.en.title}
                max={SEO_TITLE_MAX}
              />
              <CountedField
                name={`${key}.descriptionEn`}
                label="Description (English)"
                initial={v?.descriptionEn ?? null}
                placeholder={d.en.description}
                max={META_DESCRIPTION_MAX}
                multiline
              />
              <div>
                <label className={labelClassName}>Share image</label>
                <p className="mb-2 text-xs text-neutral-500">
                  Best size 1200 × 630 px. Leave empty to use the default photo
                  {key === "about" ? " (the About page photo)" : ""}.
                </p>
                <ThumbnailPicker
                  name={`${key}.ogImage`}
                  initialUrl={v?.ogImage}
                  mediaLibrary={mediaLibrary}
                />
              </div>
            </div>
          </details>
        );
      })}

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.success && (
        <p className="text-sm font-medium text-[var(--brand-green)]">Saved.</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-md bg-[var(--brand-yellow)] px-5 py-2 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)] disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
