import type { Locale } from "@/lib/i18n/shared";
import { pick } from "@/lib/localized";

export const B2B_SETTINGS_ID = "b2b";
export const B2B_CARD_COUNT = 3;

/** One "What I offer companies" card or "How we work together" step, as
 * stored in B2bSettings.offers / B2bSettings.steps. */
export type B2bCard = {
  title: string;
  text: string;
  titleEn: string;
  textEn: string;
};

/** Always returns exactly B2B_CARD_COUNT cards (missing → empty strings). */
export function parseB2bCards(value: unknown): B2bCard[] {
  const list = Array.isArray(value) ? value : [];
  return Array.from({ length: B2B_CARD_COUNT }, (_, i) => {
    const item = list[i];
    const o = (item && typeof item === "object" ? item : {}) as Record<
      string,
      unknown
    >;
    const str = (k: string) =>
      typeof o[k] === "string" ? (o[k] as string) : "";
    return {
      title: str("title"),
      text: str("text"),
      titleEn: str("titleEn"),
      textEn: str("textEn"),
    };
  });
}

/** Reads cards from the admin form: `<prefix><i>Title`, `<prefix><i>TextEn`… */
export function readB2bCards(formData: FormData, prefix: string): B2bCard[] {
  const get = (name: string) => String(formData.get(name) ?? "").trim();
  return Array.from({ length: B2B_CARD_COUNT }, (_, i) => ({
    title: get(`${prefix}${i}Title`),
    text: get(`${prefix}${i}Text`),
    titleEn: get(`${prefix}${i}TitleEn`),
    textEn: get(`${prefix}${i}TextEn`),
  }));
}

/** Cards in `locale`, each empty field falling back to `defaults`. */
export function localizeB2bCards(
  cards: B2bCard[],
  locale: Locale,
  defaults: { title: string; text: string }[],
) {
  return cards.map((c, i) => ({
    title: pick(locale, c.title, c.titleEn) || defaults[i].title,
    text: pick(locale, c.text, c.textEn) || defaults[i].text,
  }));
}

type B2bDict = {
  offer1Title: string;
  offer1Text: string;
  offer2Title: string;
  offer2Text: string;
  offer3Title: string;
  offer3Text: string;
  step1Title: string;
  step1Text: string;
  step2Title: string;
  step2Text: string;
  step3Title: string;
  step3Text: string;
};

/** Default cards/steps from the dictionary's pages.b2b section. */
export function b2bDefaultCards(t: B2bDict) {
  return {
    offers: [
      { title: t.offer1Title, text: t.offer1Text },
      { title: t.offer2Title, text: t.offer2Text },
      { title: t.offer3Title, text: t.offer3Text },
    ],
    steps: [
      { title: t.step1Title, text: t.step1Text },
      { title: t.step2Title, text: t.step2Text },
      { title: t.step3Title, text: t.step3Text },
    ],
  };
}
