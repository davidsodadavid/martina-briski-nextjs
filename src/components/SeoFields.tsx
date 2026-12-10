"use client";

import { useState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import { META_DESCRIPTION_MAX } from "@/lib/seoFields";

type MediaItem = { id: string; url: string; filename: string; alt: string | null };

/** Admin "SEO" section: optional meta description + share image. Both are
 * optional — when empty, the page uses an excerpt of the description and
 * the thumbnail. */
export default function SeoFields({
  initialMetaDescription,
  initialOgImage,
  mediaLibrary,
}: {
  initialMetaDescription?: string | null;
  initialOgImage?: string | null;
  mediaLibrary: MediaItem[];
}) {
  const [metaDescription, setMetaDescription] = useState(
    initialMetaDescription ?? ""
  );

  return (
    <fieldset className="flex flex-col gap-4 rounded-md border border-neutral-300 p-4">
      <legend className="px-1 text-sm font-medium text-neutral-700">
        SEO &amp; sharing (optional)
      </legend>

      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">
          Meta description
        </label>
        <p className="mb-2 text-xs text-neutral-500">
          Shown in Google search results and link previews. Aim for under{" "}
          {META_DESCRIPTION_MAX} characters. Leave empty to use the start of the
          description.
        </p>
        <textarea
          name="metaDescription"
          rows={2}
          value={metaDescription}
          onChange={(e) => setMetaDescription(e.target.value)}
          maxLength={META_DESCRIPTION_MAX}
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
        />
        <p
          className={`mt-1 text-right text-xs ${
            metaDescription.length >= META_DESCRIPTION_MAX
              ? "text-red-600"
              : "text-neutral-400"
          }`}
        >
          {metaDescription.length} / {META_DESCRIPTION_MAX}
        </p>
      </div>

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
