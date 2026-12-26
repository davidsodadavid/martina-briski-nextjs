import SiteTextsForm, { type SiteTextRow } from "@/components/SiteTextsForm";
import { prisma } from "@/lib/prisma";
import { getDefaultDictionary } from "@/lib/i18n/shared";
import { flattenTexts, textSectionOf, TEXT_SECTIONS } from "@/lib/siteTexts";

export default async function AdminSiteTextsPage() {
  const saved = await prisma.siteText.findMany();
  const overrides = new Map(saved.map((row) => [row.key, row]));
  const hr = flattenTexts(getDefaultDictionary("hr"));
  const en = flattenTexts(getDefaultDictionary("en"));

  const rows: SiteTextRow[] = [...hr.keys()].map((key) => ({
    key,
    defaultHr: hr.get(key) ?? "",
    defaultEn: en.get(key) ?? "",
    hr: overrides.get(key)?.hr || hr.get(key) || "",
    en: overrides.get(key)?.en || en.get(key) || "",
  }));

  const sections = Object.entries(TEXT_SECTIONS).map(([id, label]) => ({
    id,
    label,
    rows: rows.filter((row) => textSectionOf(row.key) === id),
  }));
  const listed = new Set(Object.keys(TEXT_SECTIONS));
  const rest = rows.filter((row) => !listed.has(textSectionOf(row.key)));
  if (rest.length) sections.push({ id: "other", label: "Other", rows: rest });

  return (
    <>
      <h1 className="mb-2 text-xl font-semibold text-white">Site texts</h1>
      <p className="mb-6 max-w-2xl text-sm text-white/80">
        Buttons, labels and messages used across the site, in Croatian and
        English. Change a text and save; “Reset” brings back the original.
        Page titles and descriptions for search engines are under SEO.
      </p>
      <SiteTextsForm sections={sections} />
    </>
  );
}
