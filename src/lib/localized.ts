import type { Locale } from "@/lib/i18n/shared";

/**
 * Content entered in the admin has a Croatian field and an optional English
 * one ("title" / "titleEn"). On the English site the English text shows when
 * it's filled in, otherwise the Croatian one.
 */
export function pick<T extends string | null | undefined>(
  locale: Locale,
  hr: T,
  en: string | null | undefined,
): T | string {
  return locale === "en" && en && en.trim() ? en : hr;
}

/** Same as `pick` for lists (e.g. tags): the English list if it has items. */
export function pickList(
  locale: Locale,
  hr: string[],
  en: string[] | null | undefined,
) {
  return locale === "en" && en && en.length > 0 ? en : hr;
}

/** Reads an optional text field from a form: trimmed, or null when empty. */
export function optionalText(formData: FormData, name: string): string | null {
  const value = String(formData.get(name) ?? "").trim();
  return value || null;
}

/**
 * A copy of `record` with each listed field in `locale`: on the English site
 * replaced by its "<field>En" counterpart where that is filled in (text) or
 * non-empty (lists). The "<field>En" keys themselves are dropped, so the
 * unused language never ends up in what's sent to the browser.
 */
export function localize<T extends object>(
  record: T,
  locale: Locale,
  fields: (keyof T & string)[]
): T {
  const copy = { ...record } as Record<string, unknown>;
  for (const field of fields) {
    const en = copy[`${field}En`];
    if (
      locale === "en" &&
      ((typeof en === "string" && en.trim()) || (Array.isArray(en) && en.length > 0))
    ) {
      copy[field] = en;
    }
    delete copy[`${field}En`];
  }
  return copy as T;
}

/** Like `optionalText` for rich-text editor fields, which submit "<p></p>"
 * when emptied. */
export function optionalHtml(formData: FormData, name: string): string | null {
  const value = optionalText(formData, name);
  return value && value.replace(/<p>\s*<\/p>/g, "").trim() ? value : null;
}

/** Reads the English ("<field>En") versions of the given text fields. */
export function readEnglishFields<F extends string>(
  formData: FormData,
  fields: F[],
): Record<`${F}En`, string | null> {
  return Object.fromEntries(
    fields.map((f) => [`${f}En`, optionalText(formData, `${f}En`)]),
  ) as Record<`${F}En`, string | null>;
}
