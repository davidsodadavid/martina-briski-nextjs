"use client";

import { useState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import { Localized, EnLabel } from "@/components/LangTabs";
import { META_DESCRIPTION_MAX } from "@/lib/seoFields";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};

export function MetaDescriptionField({
  name,
  initialValue,
  english = false,
}: {
  name: string;
  initialValue?: string | null;
  english?: boolean;
}) {
  const [value, setValue] = useState(initialValue ?? "");
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-neutral-700">
        Meta description
        {english && <EnLabel />}
      </label>
      <p className="mb-2 text-xs text-neutral-500">
        Shown in Google search results and link previews. Aim for under{" "}
        {META_DESCRIPTION_MAX} characters. Leave empty to use the start of the
        description.
      </p>
      <textarea
        name={name}
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={META_DESCRIPTION_MAX}
        className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
      />
      <p
        className={`mt-1 text-right text-xs ${
          value.length >= META_DESCRIPTION_MAX
            ? "text-red-600"
            : "text-neutral-400"
        }`}
      >
        {value.length} / {META_DESCRIPTION_MAX}
      </p>
    </div>
  );
}

/** Admin "SEO" section: optional meta description (HR + EN) + share image.
 * All optional — when empty, the page uses an excerpt of the description
 * and the thumbnail. Must be used inside a <LangTabs> form. */
export default function SeoFields({
  initialMetaDescription,
  initialMetaDescriptionEn,
  initialOgImage,
  mediaLibrary,
}: {
  initialMetaDescription?: string | null;
  initialMetaDescriptionEn?: string | null;
  initialOgImage?: string | null;
  mediaLibrary: MediaItem[];
}) {
  return (
    <fieldset className="flex flex-col gap-4 rounded-md border border-neutral-300 p-4">
      <legend className="px-1 text-sm font-medium text-neutral-700">
        SEO &amp; sharing (optional)
      </legend>

      <Localized
        hr={
          <MetaDescriptionField
            name="metaDescription"
            initialValue={initialMetaDescription}
          />
        }
        en={
          <MetaDescriptionField
            name="metaDescriptionEn"
            initialValue={initialMetaDescriptionEn}
            english
          />
        }
      />

      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">
          Share image
        </label>
        <p className="mb-2 text-xs text-neutral-500">
          Image shown when the link is shared (WhatsApp, Facebook, Instagram…).
          Best size 1200 × 630 px. Leave empty to use the thumbnail.
        </p>
        <ThumbnailPicker
          name="ogImage"
          initialUrl={initialOgImage}
          mediaLibrary={mediaLibrary}
        />
      </div>
    </fieldset>
  );
}
