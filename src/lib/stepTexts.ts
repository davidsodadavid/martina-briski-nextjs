import type { Locale } from "@/lib/i18n/shared";
import { pick } from "@/lib/localized";

/**
 * The text part of a repeated "step" (Programs, About, Practice), stored in
 * a JSON column: Croatian title/subtitle/description plus optional English
 * versions.
 */
export type StepTexts = {
  title: string;
  subtitle: string;
  description: string;
  titleEn: string;
  subtitleEn: string;
  descriptionEn: string;
};

const KEYS = [
  "title",
  "subtitle",
  "description",
  "titleEn",
  "subtitleEn",
  "descriptionEn",
] as const;

export function emptyStepTexts(): StepTexts {
  return {
    title: "",
    subtitle: "",
    description: "",
    titleEn: "",
    subtitleEn: "",
    descriptionEn: "",
  };
}

/** Reads the text fields of one stored step, tolerating missing keys. */
export function parseStepTexts(value: unknown): StepTexts {
  const s = (value && typeof value === "object" ? value : {}) as Record<
    string,
    unknown
  >;
  const out = emptyStepTexts();
  for (const key of KEYS)
    if (typeof s[key] === "string") out[key] = s[key] as string;
  return out;
}

/** Reads one step's text fields from a form ("<prefix>-title", "<prefix>-titleEn", …). */
export function readStepTexts(formData: FormData, prefix: string): StepTexts {
  const out = emptyStepTexts();
  for (const key of KEYS)
    out[key] = String(formData.get(`${prefix}-${key}`) || "").trim();
  return out;
}

/** Steps with title/subtitle/description in `locale` (English falls back
 * to Croatian per field). The *En fields are emptied, so the unused
 * language isn't sent to the browser. */
export function localizeStepTexts<T extends StepTexts>(steps: T[], locale: Locale): T[] {
  return steps.map((s) => ({
    ...s,
    title: pick(locale, s.title, s.titleEn),
    subtitle: pick(locale, s.subtitle, s.subtitleEn),
    description: pick(locale, s.description, s.descriptionEn),
    titleEn: "",
    subtitleEn: "",
    descriptionEn: "",
  }));
}
