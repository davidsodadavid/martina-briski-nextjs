"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { PAGE_SEO_PAGES, SEO_TITLE_MAX } from "@/lib/pageSeo";
import { META_DESCRIPTION_MAX } from "@/lib/seoFields";

export type PageSeoFormState = { error?: string; success?: boolean };

function field(formData: FormData, name: string, max?: number) {
  const value = String(formData.get(name) || "").trim();
  return (max ? value.slice(0, max) : value) || null;
}

/** Saves the SEO overrides for every fixed page in one go. Field names are
 * "<pageKey>.<field>", e.g. "home.title", "about.ogImage". */
export async function savePageSeo(
  _prevState: PageSeoFormState,
  formData: FormData
): Promise<PageSeoFormState> {
  await requireAdmin();

  await prisma.$transaction(
    PAGE_SEO_PAGES.map(({ key }) => {
      const data = {
        title: field(formData, `${key}.title`, SEO_TITLE_MAX),
        description: field(formData, `${key}.description`, META_DESCRIPTION_MAX),
        titleEn: field(formData, `${key}.titleEn`, SEO_TITLE_MAX),
        descriptionEn: field(formData, `${key}.descriptionEn`, META_DESCRIPTION_MAX),
        ogImage: field(formData, `${key}.ogImage`),
      };
      return prisma.pageSeo.upsert({
        where: { key },
        create: { key, ...data },
        update: data,
      });
    })
  );

  revalidatePath("/admin/seo");
  for (const { path } of PAGE_SEO_PAGES) revalidatePath(path);
  return { success: true };
}
