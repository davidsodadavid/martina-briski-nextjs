import type { Metadata } from "next";
import { stripHtml, truncate } from "@/lib/text";
import { getDefaultDictionary, getLocale, type Dictionary } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://martina-briski.com"
).replace(/\/$/, "");

export const SITE_NAME = "Martina Briški";

/** Fallback share image (link previews on WhatsApp, Facebook, Instagram…)
 * for pages that don't have their own thumbnail. */
export const DEFAULT_OG_IMAGE =
  "https://pub-1144190a4cb1457da1471034790b3b55.r2.dev/media/Martina%20web-18.jpg";

const DESCRIPTION_MAX = 160;

/** R2 file names often contain spaces; encode them so share-image URLs are valid
 * (leaves already-encoded URLs alone). */
function safeUrl(url: string | null | undefined) {
  if (!url) return undefined;
  return /%[0-9A-Fa-f]{2}/.test(url) ? url : encodeURI(url);
}

/** Turns rich text / long copy into a meta description (~160 chars). */
export function toDescription(text: string | null | undefined) {
  if (!text) return undefined;
  const plain = stripHtml(text).replace(/\s+/g, " ").trim();
  return plain ? truncate(plain, DESCRIPTION_MAX) : undefined;
}

/** Per-page metadata: title (gets " | Martina Briški" from the root
 * template), description, canonical URL and Open Graph preview. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title?: string;
  description?: string;
  path: string;
  image?: string | null;
  type?: "website" | "article";
}): Metadata {
  const images = [safeUrl(image) || DEFAULT_OG_IMAGE];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(title ? { title } : {}),
      description,
      url: path,
      type,
      siteName: SITE_NAME,
      locale: "hr_HR",
      images,
    },
    twitter: { card: "summary_large_image", images },
  };
}

type StaticSeoKey = keyof Dictionary["seo"];

/** Metadata for a fixed page (home, about, blog…). Title, description and
 * share image entered in Admin → SEO win; empty fields fall back to the
 * dictionaries' `seo` defaults (and `image`, e.g. the About photo). */
export async function staticPageMetadata(
  key: StaticSeoKey,
  path: string,
  { image, absoluteTitle = false }: { image?: string | null; absoluteTitle?: boolean } = {}
): Promise<Metadata> {
  const locale = await getLocale();
  const defaults = getDefaultDictionary(locale).seo[key];
  const override = await prisma.pageSeo
    .findUnique({ where: { key } })
    .catch(() => null);

  const title =
    (locale === "en" ? override?.titleEn : override?.title) || defaults.title;
  const description =
    (locale === "en" ? override?.descriptionEn : override?.description) ||
    defaults.description;

  const meta = pageMetadata({
    title,
    description,
    path,
    image: override?.ogImage || image,
  });
  return absoluteTitle ? { ...meta, title: { absolute: title } } : meta;
}
