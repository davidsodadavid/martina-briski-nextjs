"use client";

import {
  LocalizedTextField,
  LocalizedRichTextField,
} from "@/components/LocalizedFields";
import { LangTabs } from "@/components/LangTabs";
import { useActionState } from "react";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import SeoFields from "@/components/SeoFields";
import type { EventFormState } from "@/app/actions/events";
import { toDatetimeLocalValue } from "@/lib/eventTime";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};

type EventFormProps = {
  action: (
    state: EventFormState,
    formData: FormData,
  ) => Promise<EventFormState>;
  submitLabel: string;
  initialEvent?: {
    title: string;
    thumbnail: string | null;
    metaDescription?: string | null;
    ogImage?: string | null;
    date: Date;
    endTime: Date | null;
    location: string | null;
    description: string;
    price: string | null;
    titleEn?: string | null;
    locationEn?: string | null;
    priceEn?: string | null;
    descriptionEn?: string | null;
    metaDescriptionEn?: string | null;
  };
  mediaLibrary: MediaItem[];
};

export default function EventForm({
  action,
  submitLabel,
  initialEvent,
  mediaLibrary,
}: EventFormProps) {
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
          hrValue={initialEvent?.title}
          enValue={initialEvent?.titleEn}
        />

        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Thumbnail
          </label>
          <ThumbnailPicker
            name="thumbnail"
            initialUrl={initialEvent?.thumbnail}
            mediaLibrary={mediaLibrary}
          />
        </div>

        <div className="flex gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">
              Start date &amp; time
            </label>
            <input
              type="datetime-local"
              name="date"
              required
              defaultValue={
                initialEvent
                  ? toDatetimeLocalValue(initialEvent.date)
                  : undefined
              }
              className="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-neutral-700">
              End date &amp; time (optional)
            </label>
            <input
              type="datetime-local"
              name="endTime"
              defaultValue={
                initialEvent?.endTime
                  ? toDatetimeLocalValue(initialEvent.endTime)
                  : undefined
              }
              className="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex gap-4">
          <LocalizedTextField
            label="Location (optional)"
            name="location"
            hrValue={initialEvent?.location}
            enValue={initialEvent?.locationEn}
          />

          <LocalizedTextField
            label="Price (optional)"
            name="price"
            hrValue={initialEvent?.price}
            enValue={initialEvent?.priceEn}
          />
        </div>

        <LocalizedRichTextField
          label="Description"
          name="description"
          hrValue={initialEvent?.description}
          enValue={initialEvent?.descriptionEn}
        />

        <SeoFields
          initialMetaDescription={initialEvent?.metaDescription}
          initialMetaDescriptionEn={initialEvent?.metaDescriptionEn}
          initialOgImage={initialEvent?.ogImage}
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
