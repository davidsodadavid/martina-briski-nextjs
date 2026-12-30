"use client";

import { useActionState, useRef, useState } from "react";
import { LangTabs, Localized, EnLabel } from "@/components/LangTabs";
import { LocalizedRichTextField } from "@/components/LocalizedFields";
import ThumbnailPicker from "@/components/ThumbnailPicker";
import { saveB2bSettings } from "@/app/actions/b2b";
import type { B2bCard } from "@/lib/b2b";

type MediaItem = {
  id: string;
  url: string;
  filename: string;
  alt: string | null;
};

/** Texts shown on the page when a field is left empty (dictionary defaults). */
type Card = { title: string; text: string };

/** Texts shown on the page when a field is left empty (dictionary defaults). */
export type B2bDefaults = {
  label: string;
  title: string;
  intro: string;
  bookButton: string;
  talkButton: string;
  offersTitle: string;
  stepsTitle: string;
  ctaTitle: string;
  ctaText: string;
  offers: Card[];
  steps: Card[];
};

type TextKey = Exclude<keyof B2bDefaults, "offers" | "steps">;

export type B2bInitial = {
  [K in TextKey | `${TextKey}En`]: string | null;
} & {
  heroImage: string | null;
  body: string | null;
  bodyEn: string | null;
  offers: B2bCard[];
  steps: B2bCard[];
  bookUrl: string | null;
  bookFilename: string | null;
  bookUrlEn: string | null;
  bookFilenameEn: string | null;
};

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none";
const labelClass = "mb-1 block text-sm font-medium text-neutral-700";
const hintClass = "mt-1 text-xs text-neutral-500";

/** Croatian + English text field; the placeholder shows the default text
 * the page uses while the field is empty. */
function TextPair({
  label,
  name,
  hr,
  en,
  defaults,
  rows,
  hint,
}: {
  label: string;
  name: string;
  hr: string | null;
  en: string | null;
  defaults: { hr: string; en: string };
  rows?: number;
  hint?: string;
}) {
  const field = (lang: "hr" | "en") => {
    const props = {
      name: lang === "hr" ? name : `${name}En`,
      defaultValue: (lang === "hr" ? hr : en) ?? "",
      placeholder: lang === "hr" ? defaults.hr : hr || defaults.en,
      className: inputClass,
    };
    return (
      <div>
        <label className={labelClass}>
          {label}
          {lang === "en" && <EnLabel />}
        </label>
        {rows ? (
          <textarea rows={rows} {...props} />
        ) : (
          <input type="text" {...props} />
        )}
        {hint && <p className={hintClass}>{hint}</p>}
      </div>
    );
  };
  return <Localized hr={field("hr")} en={field("en")} />;
}

function BookField({
  name,
  currentUrl,
  currentFilename,
  hint,
  english = false,
}: {
  name: "book" | "bookEn";
  currentUrl: string | null;
  currentFilename: string | null;
  hint: string;
  english?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [chosen, setChosen] = useState<string | null>(null);

  return (
    <div>
      <label className={labelClass}>
        Book (PDF)
        {english && <EnLabel />}
      </label>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept="application/pdf"
        onChange={(e) => setChosen(e.target.files?.[0]?.name ?? null)}
        className="hidden"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-md bg-[var(--brand-yellow)] px-3 py-1.5 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)]"
        >
          {currentUrl ? "Replace PDF" : "Choose PDF"}
        </button>
        {chosen ? (
          <span className="text-sm text-neutral-600">{chosen}</span>
        ) : (
          currentUrl && (
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-600 underline"
            >
              {currentFilename || "Current PDF"}
            </a>
          )
        )}
      </div>
      {currentUrl && !chosen && (
        <label className="mt-2 flex items-center gap-2 text-xs text-neutral-600">
          <input type="checkbox" name={`${name}Remove`} />
          Remove this PDF
        </label>
      )}
      <p className={hintClass}>{hint}</p>
    </div>
  );
}

export default function B2bSettingsForm({
  initial,
  defaults,
  mediaLibrary,
}: {
  initial: B2bInitial;
  defaults: { hr: B2bDefaults; en: B2bDefaults };
  mediaLibrary: MediaItem[];
}) {
  const [state, formAction, pending] = useActionState(saveB2bSettings, {});
  // A text field in both languages, with the page's default as placeholder.
  const text = (
    key: TextKey,
    label: string,
    extra?: { rows?: number; hint?: string },
  ) => (
    <TextPair
      label={label}
      name={key}
      hr={initial[key]}
      en={initial[`${key}En`]}
      defaults={{ hr: defaults.hr[key], en: defaults.en[key] }}
      {...extra}
    />
  );
  const cards = (kind: "offers" | "steps", prefix: string, noun: string) =>
    initial[kind].map((card, i) => (
      <div
        key={i}
        className="flex flex-col gap-3 rounded-md border border-neutral-300 p-4"
      >
        <span className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
          {noun} {i + 1}
        </span>
        <TextPair
          label="Title"
          name={`${prefix}${i}Title`}
          hr={card.title}
          en={card.titleEn}
          defaults={{
            hr: defaults.hr[kind][i].title,
            en: defaults.en[kind][i].title,
          }}
        />
        <TextPair
          label="Text"
          name={`${prefix}${i}Text`}
          hr={card.text}
          en={card.textEn}
          defaults={{
            hr: defaults.hr[kind][i].text,
            en: defaults.en[kind][i].text,
          }}
          rows={3}
        />
      </div>
    ));

  return (
    <form
      action={formAction}
      className="flex flex-col gap-6 rounded-md bg-[var(--color-stone)] p-6"
    >
      <p className="text-sm text-neutral-600">
        Every text field is optional — while it&apos;s empty, the page shows the
        grey placeholder text.
      </p>

      <LangTabs>
        <h2 className="text-base font-semibold text-neutral-800">
          Top of the page
        </h2>

        <div>
          <label className={labelClass}>Cover photo (optional)</label>
          <p className="mb-2 text-xs text-neutral-500">
            Shown full-width at the top of the page. Without it, the page starts
            with the text.
          </p>
          <ThumbnailPicker
            name="heroImage"
            initialUrl={initial.heroImage}
            mediaLibrary={mediaLibrary}
          />
        </div>

        {text("label", "Label")}
        {text("title", "Title")}
        {text("intro", "Short overview", {
          rows: 4,
          hint: "Shown under the title, right above the two buttons.",
        })}

        <h2 className="mt-4 text-base font-semibold text-neutral-800">
          Buttons and Book
        </h2>
        {text("bookButton", "“Open the Book” button", {
          hint: "Shown only when a Book PDF is uploaded below.",
        })}
        {text("talkButton", "“Let’s talk” button", {
          hint: "Opens the contact form with the topic “Suradnja” preselected.",
        })}

        <Localized
          hr={
            <BookField
              name="book"
              currentUrl={initial.bookUrl}
              currentFilename={initial.bookFilename}
              hint="Opened in a new tab by the Book button. Without a PDF the button is hidden."
            />
          }
          en={
            <BookField
              name="bookEn"
              english
              currentUrl={initial.bookUrlEn}
              currentFilename={initial.bookFilenameEn}
              hint="Optional English Book. Without it, the English site opens the Croatian PDF."
            />
          }
        />

        <h2 className="mt-4 text-base font-semibold text-neutral-800">
          What I offer companies
        </h2>
        {text("offersTitle", "Section title")}
        {cards("offers", "offer", "Card")}

        <h2 className="mt-4 text-base font-semibold text-neutral-800">
          How we work together
        </h2>
        {text("stepsTitle", "Section title")}
        {cards("steps", "step", "Step")}

        <h2 className="mt-4 text-base font-semibold text-neutral-800">
          More about working together (optional)
        </h2>
        <LocalizedRichTextField
          label="Text"
          name="body"
          hrValue={initial.body}
          enValue={initial.bodyEn}
          hint="Longer text shown under the 'How we work together' steps, e.g. details, formats or prices. Leave empty to hide the section."
        />

        <h2 className="mt-4 text-base font-semibold text-neutral-800">
          Bottom of the page
        </h2>
        {text("ctaTitle", "Title")}
        {text("ctaText", "Text", { rows: 3 })}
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
