/** Optional per-item SEO overrides edited in the admin "SEO" section
 * (programs, events, ebooks, products). Empty values are stored as null so
 * the public page falls back to its automatic description / thumbnail. */

export const META_DESCRIPTION_MAX = 160;

export function readSeoFields(formData: FormData) {
  const metaDescription = String(formData.get("metaDescription") || "")
    .trim()
    .slice(0, META_DESCRIPTION_MAX);
  const metaDescriptionEn = String(formData.get("metaDescriptionEn") || "")
    .trim()
    .slice(0, META_DESCRIPTION_MAX);
  const ogImage = String(formData.get("ogImage") || "").trim();
  return {
    metaDescription: metaDescription || null,
    metaDescriptionEn: metaDescriptionEn || null,
    ogImage: ogImage || null,
  };
}
