"use client";

import { LangTabs, Localized, EnLabel } from "@/components/LangTabs";
import { useActionState } from "react";
import type { TestimonialFormState } from "@/app/actions/testimonials";

type TestimonialFormProps = {
  action: (
    state: TestimonialFormState,
    formData: FormData,
  ) => Promise<TestimonialFormState>;
  submitLabel: string;
  initialTestimonial?: {
    authorName: string;
    title: string | null;
    description: string;
    titleEn?: string | null;
    descriptionEn?: string | null;
  };
};

export default function TestimonialForm({
  action,
  submitLabel,
  initialTestimonial,
}: TestimonialFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-5 rounded-md bg-[var(--color-stone)] p-6"
    >
      <LangTabs>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Author name
          </label>
          <input
            type="text"
            name="authorName"
            required
            defaultValue={initialTestimonial?.authorName}
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
          />
        </div>

        <Localized
          hr={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Title (optional)
              </label>
              <input
                type="text"
                name="title"
                defaultValue={initialTestimonial?.title ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
          en={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Title (optional) <EnLabel />
              </label>
              <input
                type="text"
                name="titleEn"
                defaultValue={initialTestimonial?.titleEn ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
        />

        <Localized
          hr={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Description
              </label>
              <textarea
                name="description"
                required
                rows={5}
                defaultValue={initialTestimonial?.description}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
          en={
            <div>
              <label className="mb-1 block text-sm font-medium text-neutral-700">
                Description <EnLabel />
              </label>
              <textarea
                name="descriptionEn"
                rows={5}
                defaultValue={initialTestimonial?.descriptionEn ?? ""}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none"
              />
            </div>
          }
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
