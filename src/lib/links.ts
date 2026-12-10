/** Rewrites hand-typed links to this site in CMS content ("https://www.
 * martina-briski.com/blog/…", "http://martina-briski.com/…") to the one
 * canonical origin, so pages never point Google at the www/http duplicates.
 * Render-time only — the stored content is left untouched. */
const OWN_ORIGIN = /https?:\/\/(?:www\.)?martina-briski\.com/gi;
const CANONICAL_ORIGIN = "https://martina-briski.com";

export function canonicalizeLinks(html: string) {
  return html.replace(OWN_ORIGIN, CANONICAL_ORIGIN);
}
