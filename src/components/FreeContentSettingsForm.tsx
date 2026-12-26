"use client";

import { LangTabs, Localized, EnLabel } from "@/components/LangTabs";
import { useActionState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import { saveFreeContentSettings } from "@/app/actions/freeContentSettings";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};

export default function FreeContentSettingsForm({
  initialCoverImage,
  initialDescription,
  initialDescriptionEn,
  initialLabel,
  initialLabelEn,
  mediaLibrary,
}: {
  initialCoverImage: string | null;
  initialDescription: string | null;
  initialDescriptionEn?: string | null;
  initialLabel: string | null;
  initialLabelEn?: string | null;
  mediaLibrary: MediaItem[];
}) {
  const [state, formAction, pending] = useActionState(
    saveFreeContentSettings,
    {},
  );

  return (
    <form
      action={formAction}
      className="flex flex-col gap-6 rounded-md bg-[var(--color-stone)] p-6"
    >
      <LangTabs>
        <Localized
          hr={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Hero label (optional)
              </label>
              <p className="mb-2 text-xs text-neutral-500">
                Small bracketed label shown over the top-left of the cover
                photo, e.g. &quot;Besplatan sadržaj&quot;.
              </p>
              <input
                type="text"
                name="label"
                defaultValue={initialLabel ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
          en={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Hero label (optional) <EnLabel />
              </label>
              <p className="mb-2 text-xs text-neutral-500">
                Small bracketed label shown over the top-left of the cover
                photo, e.g. &quot;Besplatan sadržaj&quot;.
              </p>
              <input
                type="text"
                name="labelEn"
                defaultValue={initialLabelEn ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Cover photo (optional)
          </label>
          <p className="mb-2 text-xs text-neutral-500">
            Shown full-width at the top of the public free-content page. Remove
            it to fall back to the plain text header.
          </p>
          <ThumbnailPicker
            name="coverImage"
            initialUrl={initialCoverImage}
            mediaLibrary={mediaLibrary}
          />
        </div>

        <Localized
          hr={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Description (optional)
              </label>
              <p className="mb-2 text-xs text-neutral-500">
                Shown under the title on the public free-content page.
              </p>
              <textarea
                name="description"
                rows={5}
                defaultValue={initialDescription ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
          en={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Description (optional) <EnLabel />
              </label>
              <p className="mb-2 text-xs text-neutral-500">
                Shown under the title on the public free-content page.
              </p>
              <textarea
                name="descriptionEn"
                rows={5}
                defaultValue={initialDescriptionEn ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
        />
      </LangTabs>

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
