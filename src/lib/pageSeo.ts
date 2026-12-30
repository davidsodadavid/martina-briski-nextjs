/** Fixed pages whose Google title/description/share image can be edited in
 * Admin → SEO. `key` matches both the PageSeo row and the dictionaries'
 * `seo.<key>` defaults. No server imports — also used by the admin form. */
export const PAGE_SEO_PAGES = [
  { key: "home", label: "Homepage", path: "/" },
  { key: "about", label: "About", path: "/about" },
  { key: "blog", label: "Blog", path: "/blog" },
  { key: "events", label: "Events", path: "/events" },
  { key: "freeContent", label: "Free content", path: "/free-content" },
  { key: "shop", label: "Shop", path: "/shop" },
  { key: "practice", label: "Practice", path: "/practice" },
  { key: "contact", label: "Contact", path: "/contact" },
  { key: "b2b", label: "B2B", path: "/b2b" },
  { key: "breathingCircle", label: "Practice — breathing circle", path: "/practice/breathing-circle" },
  { key: "breathTimer", label: "Practice — plank timer", path: "/practice/breath-timer" },
  { key: "audioPractice", label: "Practice — relaxation audio", path: "/practice/audio-practice" },
] as const;

export type PageSeoKey = (typeof PAGE_SEO_PAGES)[number]["key"];

export const SEO_TITLE_MAX = 60;
