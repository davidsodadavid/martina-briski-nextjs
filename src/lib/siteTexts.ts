import type { Dictionary } from "@/lib/i18n/shared";

/**
 * Admin → Site texts: every fixed UI string in the dictionaries can be
 * overridden per language. A text is addressed by its dictionary path, e.g.
 * "forms.ebook.submit" or "forms.contact.topics.2.label".
 *
 * Left out: the `seo` section (edited in Admin → SEO) and the contact topics'
 * `value`s (stored on messages and checked by the contact action).
 */
function isEditablePath(path: string): boolean {
  return !path.startsWith("seo.") && !/\.value$/.test(path);
}

/** Every editable path → its string, in dictionary order. */
export function flattenTexts(dict: Dictionary): Map<string, string> {
  const out = new Map<string, string>();
  const walk = (node: unknown, path: string) => {
    if (typeof node === "string") {
      if (isEditablePath(path)) out.set(path, node);
    } else if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node)) {
        walk(v, path ? `${path}.${k}` : k);
      }
    }
  };
  walk(dict, "");
  return out;
}

/** A copy of `dict` with the given path → text overrides applied. Paths that
 * aren't editable strings in the dictionary (e.g. left over after a text was
 * removed from the code) are ignored. */
export function applyTextOverrides(
  dict: Dictionary,
  overrides: Map<string, string>,
): Dictionary {
  if (overrides.size === 0) return dict;
  const editable = flattenTexts(dict);
  const copy = structuredClone(dict);
  for (const [path, text] of overrides) {
    if (!editable.has(path)) continue;
    const parts = path.split(".");
    const last = parts.pop()!;
    let node = copy as unknown as Record<string, unknown>;
    for (const part of parts) node = node[part] as Record<string, unknown>;
    node[last] = text;
  }
  return copy;
}

/** Admin → Site texts groups, in display order. Keys under "pages" are
 * grouped per page ("pages.shop"), the rest by top-level section. */
export const TEXT_SECTIONS: Record<string, string> = {
  homepage: "Homepage",
  nav: "Menu",
  footer: "Footer",
  "pages.about": "About page",
  "pages.testimonials": "About page — testimonials",
  "pages.program": "Program pages",
  "pages.events": "Events & calendar",
  "pages.practice": "Practice page",
  "pages.breathingCircle": "Practice — breathing rhythm",
  "pages.breathTimer": "Practice — plank",
  "pages.audioPractice": "Practice — audio relaxation",
  home: "Blog & newsletter",
  "pages.blogPost": "Blog post page",
  "pages.shop": "Shop",
  "pages.freeContent": "Free content",
  "pages.contact": "Contact page (defaults)",
  forms: "Forms",
  map: "Map",
};

export function textSectionOf(key: string): string {
  const parts = key.split(".");
  return parts[0] === "pages" ? `${parts[0]}.${parts[1]}` : parts[0];
}
