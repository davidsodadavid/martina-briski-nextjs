"use client";

import { LocalizedTextField } from "@/components/LocalizedFields";
import { LangTabs } from "@/components/LangTabs";
import { useActionState, useRef, useState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import SeoFields from "@/components/SeoFields";
import type { EbookFormState } from "@/app/actions/ebooks";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};

type EbookFormProps = {
  action: (
    state: EbookFormState,
    formData: FormData,
  ) => Promise<EbookFormState>;
  submitLabel: string;
  initialEbook?: {
    title: string;
    thumbnail: string | null;
    metaDescription?: string | null;
    ogImage?: string | null;
    description: string | null;
    longDescription: string | null;
    pdfFilename: string;
    titleEn?: string | null;
    descriptionEn?: string | null;
    longDescriptionEn?: string | null;
    metaDescriptionEn?: string | null;
  };
  mediaLibrary: MediaItem[];
};

export default function EbookForm({
  action,
  submitLabel,
  initialEbook,
  mediaLibrary,
}: EbookFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(
    initialEbook?.pdfFilename ?? null,
  );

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
          hrValue={initialEbook?.title}
          enValue={initialEbook?.titleEn}
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Thumbnail
          </label>
          <ThumbnailPicker
            name="thumbnail"
            initialUrl={initialEbook?.thumbnail}
            mediaLibrary={mediaLibrary}
          />
        </div>

        <LocalizedTextField
          label="Description (optional)"
          name="description"
          rows={3}
          hint="Short blurb shown on the /free-content card."
          hrValue={initialEbook?.description}
          enValue={initialEbook?.descriptionEn}
        />

        <LocalizedTextField
          label="Longer description (optional)"
          name="longDescription"
          rows={6}
          hint="Shown on the PDF's own page. Falls back to the short description when left empty."
          hrValue={initialEbook?.longDescription}
          enValue={initialEbook?.longDescriptionEn}
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            PDF file
          </label>
          <input
            ref={fileInputRef}
            type="file"
            name="pdf"
            accept="application/pdf"
            onChange={(e) =>
              setFileName(
                e.target.files?.[0]?.name ?? initialEbook?.pdfFilename ?? null,
              )
            }
            className="hidden"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-md bg-[var(--brand-yellow)] px-3 py-1.5 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)]"
            >
              {initialEbook ? "Replace PDF" : "Choose PDF"}
            </button>
            {fileName && (
              <span className="text-sm text-neutral-600">{fileName}</span>
            )}
          </div>
          {initialEbook && (
            <p className="mt-1 text-xs text-neutral-500">
              Leave empty to keep the current PDF.
            </p>
          )}
        </div>

        <SeoFields
          initialMetaDescription={initialEbook?.metaDescription}
          initialMetaDescriptionEn={initialEbook?.metaDescriptionEn}
          initialOgImage={initialEbook?.ogImage}
          mediaLibrary={mediaLibrary}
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
