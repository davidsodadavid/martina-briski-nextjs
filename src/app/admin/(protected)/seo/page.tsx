import PageSeoForm, { type PageSeoValues } from "@/components/PageSeoForm";
import { prisma } from "@/lib/prisma";
import { getDefaultDictionary } from "@/lib/i18n";
import { PAGE_SEO_PAGES, type PageSeoKey } from "@/lib/pageSeo";

export default async function AdminSeoPage() {
  const [rows, mediaLibrary] = await Promise.all([
    prisma.pageSeo.findMany(),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const values: Partial<Record<PageSeoKey, PageSeoValues>> = {};
  for (const row of rows) values[row.key as PageSeoKey] = row;

  const hr = getDefaultDictionary("hr").seo;
  const en = getDefaultDictionary("en").seo;
  const defaults = Object.fromEntries(
    PAGE_SEO_PAGES.map(({ key }) => [key, { hr: hr[key], en: en[key] }])
  ) as Record<PageSeoKey, { hr: { title: string; description: string }; en: { title: string; description: string } }>;

  return (
    <>
      <h1 className="mb-6 text-xl font-semibold text-white">SEO — main pages</h1>
      <PageSeoForm values={values} defaults={defaults} mediaLibrary={mediaLibrary} />
    </>
  );
}
