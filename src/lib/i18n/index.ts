import { cache } from "react";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { applyTextOverrides } from "@/lib/siteTexts";
import {
  LOCALE_COOKIE,
  DEFAULT_LOCALE,
  isLocale,
  getDefaultDictionary,
  type Locale,
  type Dictionary,
} from "./shared";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

const loadSiteTexts = cache(() =>
  prisma.siteText.findMany({ select: { key: true, hr: true, en: true } })
);

/** The dictionary for `locale`, with the admin's Site texts overrides
 * applied. One DB read per request, shared by every caller. */
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const rows = await loadSiteTexts();
  const overrides = new Map<string, string>();
  for (const row of rows) {
    const text = row[locale];
    if (text?.trim()) overrides.set(row.key, text);
  }
  return applyTextOverrides(getDefaultDictionary(locale), overrides);
}

export * from "./shared";
