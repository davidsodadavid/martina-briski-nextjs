import type { CSSProperties } from "react";

/** The four public-site colours Martina can change in Admin → Colors.
 * Each maps onto a CSS variable the public pages already use, so changing
 * one recolours every page that uses it. Safe to import from client code. */
export const THEME_COLORS = [
  {
    key: "light",
    cssVar: "--nav-overlay-text",
    label: "Light background",
    help: "The off-white behind text sections, cards and forms; also light text on the green.",
    default: "#f1f1f1",
  },
  {
    key: "text",
    cssVar: "--nav-dark-text",
    label: "Text",
    help: "Main text and headings on the light background.",
    default: "#2c3a2c",
  },
  {
    key: "green",
    cssVar: "--nav-bg",
    label: "Green",
    help: "Header, menu, footer and the dark sections.",
    default: "#5f6d6a",
  },
  {
    key: "accent",
    cssVar: "--nav-highlight",
    label: "Accent",
    help: "Buttons, links and highlights (the light lime green).",
    default: "#d3f9b5",
  },
] as const;

export type ThemeKey = (typeof THEME_COLORS)[number]["key"];
export type ThemeValues = Record<ThemeKey, string>;

const HEX = /^#[0-9a-f]{6}$/i;

export function normalizeHex(value: unknown): string | null {
  let s = String(value ?? "").trim().toLowerCase();
  if (/^[0-9a-f]{6}$/.test(s)) s = `#${s}`;
  if (/^#[0-9a-f]{3}$/.test(s)) s = `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  return HEX.test(s) ? s : null;
}

/** Saved values with defaults filled in. */
export function resolveTheme(
  saved: Partial<Record<ThemeKey, string | null>> | null | undefined
): ThemeValues {
  return Object.fromEntries(
    THEME_COLORS.map((c) => [c.key, normalizeHex(saved?.[c.key]) ?? c.default])
  ) as ThemeValues;
}

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Darker shade for hover states (the old --nav-highlight-dark). */
export function darken(hex: string, amount = 0.1) {
  return `#${rgb(hex)
    .map((v) => Math.round(v * (1 - amount)).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** Blend a toward b; t = share of a (0–1). */
export function mix(a: string, b: string, t: number) {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x
    .map((v, i) => Math.round(v * t + y[i] * (1 - t)).toString(16).padStart(2, "0"))
    .join("")}`;
}

/** Secondary shades the pages use (globals.css keeps the original values as
 * defaults). Derived from Text and Light background so a changed palette
 * stays consistent: body copy, muted/meta text, borders, chips. */
export function derivedShades(t: ThemeValues): Record<string, string> {
  return {
    "--text-strong": t.text,
    "--text-body": mix(t.text, t.light, 0.9),
    "--text-muted": mix(t.text, t.light, 0.72),
    "--text-meta-dark": mix(t.text, t.light, 0.65),
    "--text-meta": mix(t.text, t.light, 0.5),
    "--light-soft": t.light,
    "--line": mix(t.light, t.text, 0.82),
    "--placeholder": mix(t.light, t.text, 0.85),
    "--chip": mix(t.light, t.text, 0.91),
    "--chip-hover": mix(t.light, t.text, 0.86),
    "--dot": mix(t.light, t.text, 0.7),
  };
}

/** WCAG contrast ratio, 1–21. 4.5+ is comfortable for body text. */
export function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, b2] = rgb(hex).map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b2;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** CSS variables for a wrapper element's `style`. Only colours that differ
 * from the default are emitted, so an untouched theme changes nothing. */
export function themeStyle(theme: ThemeValues): CSSProperties {
  const style: Record<string, string> = {};
  for (const c of THEME_COLORS) {
    if (theme[c.key] !== c.default) style[c.cssVar] = theme[c.key];
  }
  const [light, text] = [THEME_COLORS[0], THEME_COLORS[1]];
  if (theme.light !== light.default || theme.text !== text.default) {
    Object.assign(style, derivedShades(theme));
  }
  if (theme.accent !== THEME_COLORS[3].default) {
    style["--nav-highlight-dark"] = darken(theme.accent);
  }
  return style as CSSProperties;
}
