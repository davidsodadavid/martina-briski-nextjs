"use client";

import RichTextEditor from "@/components/RichTextEditor";
import { Localized, EnLabel } from "@/components/LangTabs";
import { MetaDescriptionField } from "@/components/SeoFields";

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none";
const labelClass = "mb-1 block text-sm font-medium text-neutral-700";

/**
 * A text field in Croatian ("<name>") and English ("<name>En"), for use
 * inside <LangTabs>. The English one is never required and shows the
 * Croatian text as its placeholder.
 */
export function LocalizedTextField({
  label,
  name,
  hrValue,
  enValue,
  hint,
  required = false,
  rows,
  placeholder,
}: {
  label: string;
  name: string;
  hrValue?: string | null;
  enValue?: string | null;
  hint?: React.ReactNode;
  required?: boolean;
  /** Renders a textarea with this many rows instead of a one-line input. */
  rows?: number;
  placeholder?: string;
}) {
  const field = (lang: "hr" | "en") => {
    const props = {
      name: lang === "hr" ? name : `${name}En`,
      defaultValue: (lang === "hr" ? hrValue : enValue) ?? "",
      required: lang === "hr" && required,
      placeholder: lang === "hr" ? placeholder : hrValue || placeholder,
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
        {hint && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
      </div>
    );
  };
  return <Localized hr={field("hr")} en={field("en")} />;
}

/** Rich text (HTML) in Croatian ("<name>") and English ("<name>En"). */
export function LocalizedRichTextField({
  label,
  name,
  hrValue,
  enValue,
  hint,
}: {
  label: string;
  name: string;
  hrValue?: string | null;
  enValue?: string | null;
  hint?: React.ReactNode;
}) {
  const field = (lang: "hr" | "en") => (
    <div>
      <label className={labelClass}>
        {label}
        {lang === "en" && <EnLabel />}
      </label>
      {hint && <p className="mb-2 text-xs text-neutral-500">{hint}</p>}
      <RichTextEditor
        name={lang === "hr" ? name : `${name}En`}
        initialContent={(lang === "hr" ? hrValue : enValue) ?? ""}
      />
    </div>
  );
  return <Localized hr={field("hr")} en={field("en")} />;
}

/** SEO meta description in Croatian and English. */
export function LocalizedMetaDescription({
  hrValue,
  enValue,
}: {
  hrValue?: string | null;
  enValue?: string | null;
}) {
  return (
    <Localized
      hr={
        <MetaDescriptionField name="metaDescription" initialValue={hrValue} />
      }
      en={
        <MetaDescriptionField
          name="metaDescriptionEn"
          initialValue={enValue}
          english
        />
      }
    />
  );
}
