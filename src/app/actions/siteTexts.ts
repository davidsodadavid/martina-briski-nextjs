"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { getDefaultDictionary } from "@/lib/i18n/shared";
import { flattenTexts } from "@/lib/siteTexts";

export type SiteTextsFormState = { error?: string; success?: boolean };

/** Saves Admin → Site texts. Fields are named "hr:<path>" / "en:<path>". A
 * text left empty or equal to the built-in default is stored as no
 * override, so later changes to the defaults in code still show up. */
export async function saveSiteTexts(
  _prevState: SiteTextsFormState,
  formData: FormData
): Promise<SiteTextsFormState> {
  await requireAdmin();

  const defaults = {
    hr: flattenTexts(getDefaultDictionary("hr")),
    en: flattenTexts(getDefaultDictionary("en")),
  };

  const rows: { key: string; hr: string | null; en: string | null }[] = [];
  for (const key of defaults.hr.keys()) {
    const read = (locale: "hr" | "en") => {
      const value = String(formData.get(`${locale}:${key}`) ?? "");
      return value.trim() && value !== defaults[locale].get(key) ? value : null;
    };
    const hr = read("hr");
    const en = read("en");
    if (hr !== null || en !== null) rows.push({ key, hr, en });
  }

  await prisma.$transaction([
    prisma.siteText.deleteMany({}),
    prisma.siteText.createMany({ data: rows }),
  ]);

  revalidatePath("/", "layout");
  return { success: true };
}
