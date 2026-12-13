"use client";

import { useActionState, useState } from "react";
import { saveSiteTheme, type SiteThemeFormState } from "@/app/actions/siteTheme";
import {
  THEME_COLORS,
  contrast,
  darken,
  derivedShades,
  normalizeHex,
  type ThemeKey,
  type ThemeValues,
} from "@/lib/siteTheme";

/** Colour swatch + hex field that stay in sync. */
function ColorField({
  def,
  value,
  onChange,
}: {
  def: (typeof THEME_COLORS)[number];
  value: string;
  onChange: (v: string) => void;
}) {
  const [text, setText] = useState(value);
  // Keep the text box in step when the value changes from outside
  // (swatch, "Reset").
  const [last, setLast] = useState(value);
  if (value !== last) {
    setLast(value);
    setText(value);
  }
  const changed = value !== def.default;

  return (
    <div className="flex items-start gap-4 rounded-md border border-neutral-300 bg-white/60 p-4">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={def.label}
        className="h-12 w-16 shrink-0 cursor-pointer rounded border border-neutral-300 bg-white p-1"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-neutral-800">{def.label}</span>
          {changed && (
            <span className="rounded bg-[var(--brand-yellow)] px-1.5 py-0.5 text-xs text-[var(--brand-text)]">
              changed
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-neutral-500">{def.help}</p>
        <div className="mt-2 flex items-center gap-3">
          <input
            name={def.key}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              const hex = normalizeHex(e.target.value);
              if (hex) onChange(hex);
            }}
            spellCheck={false}
            className="w-28 rounded-md border border-neutral-300 px-2 py-1 font-mono text-sm focus:border-neutral-500 focus:outline-none"
          />
          {changed && (
            <button
              type="button"
              onClick={() => onChange(def.default)}
              className="text-xs whitespace-nowrap text-neutral-600 underline hover:text-neutral-900"
            >
              Reset ({def.default})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ContrastNote({ label, a, b }: { label: string; a: string; b: string }) {
  const ratio = contrast(a, b);
  const ok = ratio >= 4.5;
  const weak = ratio >= 3 && !ok;
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="text-neutral-700">{label}</span>
      <span
        className={`rounded px-2 py-0.5 text-xs font-medium ${
          ok
            ? "bg-emerald-100 text-emerald-800"
            : weak
              ? "bg-amber-100 text-amber-800"
              : "bg-red-100 text-red-800"
        }`}
      >
        {ratio.toFixed(1)} : 1 · {ok ? "easy to read" : weak ? "only for big text" : "hard to read"}
      </span>
    </li>
  );
}

/** Miniature of the site in the chosen colours. */
function Preview({ t }: { t: ThemeValues }) {
  const d = derivedShades(t);
  const serif = { fontFamily: "var(--font-marcellus), serif" };
  return (
    <div className="overflow-hidden rounded-md border border-neutral-300 shadow-sm">
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ background: t.green, color: t.light }}
      >
        <span style={serif} className="text-lg">Martina Briški</span>
        <span className="flex gap-4 text-xs tracking-[0.14em] uppercase">
          <span>Programi</span>
          <span style={{ color: t.accent }}>Blog</span>
          <span>Kontakt</span>
        </span>
      </div>
      <div className="px-5 py-8" style={{ background: t.green, color: t.light }}>
        <p className="text-[11px] tracking-[0.2em] uppercase" style={{ color: t.accent }}>
          Ashtanga joga
        </p>
        <p style={serif} className="mt-2 text-2xl leading-snug">
          Praksa usred stvarnog života
        </p>
        <span
          className="mt-4 inline-block px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase"
          style={{ background: t.accent, color: t.text }}
        >
          Pogledaj programe
        </span>
      </div>
      <div className="px-5 py-8" style={{ background: t.light, color: t.text }}>
        <div className="flex items-center gap-2 text-[11px]">
          <span
            className="px-2 py-1 tracking-[0.14em] uppercase"
            style={{ background: d["--chip"], color: d["--text-body"] }}
          >
            Praksa
          </span>
          <span className="italic" style={{ color: d["--text-meta"] }}>
            12. prosinca · 5 min čitanja
          </span>
        </div>
        <p style={serif} className="mt-3 text-xl">O meni</p>
        <p
          className="mt-2 max-w-[48ch] text-sm leading-relaxed"
          style={{ color: d["--text-body"] }}
        >
          Ovako izgleda običan tekst na svijetloj pozadini — blog postovi,
          programi, trgovina i forme.
        </p>
        <p className="mt-1 text-xs" style={{ color: d["--text-muted"] }}>
          Sporedni tekst, napomene i opisi.
        </p>
        <div className="mt-3 h-px" style={{ background: d["--line"] }} />
        <span
          className="mt-4 inline-block border px-4 py-2 text-xs tracking-[0.12em] uppercase"
          style={{ borderColor: t.green, color: t.green }}
        >
          Pročitaj više
        </span>
        <span
          className="mt-4 ml-3 inline-block px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase"
          style={{ background: darken(t.accent), color: t.text }}
        >
          Hover gumba
        </span>
      </div>
    </div>
  );
}

export default function SiteThemeForm({ saved }: { saved: ThemeValues }) {
  const [state, formAction, pending] = useActionState<SiteThemeFormState, FormData>(
    saveSiteTheme,
    {}
  );
  const [theme, setTheme] = useState<ThemeValues>(saved);
  // When the saved colours change on the server (after Save or Reset),
  // show them in the form.
  const savedKey = JSON.stringify(saved);
  const [lastSavedKey, setLastSavedKey] = useState(savedKey);
  if (savedKey !== lastSavedKey) {
    setLastSavedKey(savedKey);
    setTheme(saved);
  }
  const set = (key: ThemeKey) => (v: string) => setTheme((t) => ({ ...t, [key]: v }));
  const dirty = THEME_COLORS.some((c) => theme[c.key] !== saved[c.key]);
  const anyChanged = THEME_COLORS.some(
    (c) => theme[c.key] !== c.default || saved[c.key] !== c.default
  );

  return (
    <form action={formAction} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-3 rounded-md bg-[var(--color-stone)] p-6">
        <p className="text-sm text-neutral-600">
          Colours of the public website. Every page that uses a colour changes
          with it. The preview updates as you pick; nothing changes on the
          site until you click <strong>Save</strong>.
        </p>

        {THEME_COLORS.map((c) => (
          <ColorField key={c.key} def={c} value={theme[c.key]} onChange={set(c.key)} />
        ))}

        {state.error && <p className="text-sm text-red-600">{state.error}</p>}
        {state.success && !dirty && (
          <p className="text-sm font-medium text-[var(--brand-green)]">
            Saved — the site uses the new colours.
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={pending || !dirty}
            className="rounded-md bg-[var(--brand-yellow)] px-5 py-2 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)] disabled:opacity-50"
          >
            {pending ? "Saving…" : "Save"}
          </button>
          {dirty && (
            <button
              type="button"
              onClick={() => setTheme(saved)}
              className="text-sm text-neutral-600 underline hover:text-neutral-900"
            >
              Undo unsaved changes
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-neutral-300 pt-4">
          <button
            type="submit"
            name="intent"
            value="reset"
            disabled={pending || !anyChanged}
            onClick={(e) => {
              if (!confirm("Reset all colours to the original website colours?")) {
                e.preventDefault();
              }
            }}
            className="rounded-md border border-neutral-400 px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-white disabled:opacity-40"
          >
            Reset to default
          </button>
          <span className="flex items-center gap-1.5 text-xs text-neutral-500">
            Original colours:
            {THEME_COLORS.map((c) => (
              <span
                key={c.key}
                title={`${c.label} ${c.default}`}
                className="inline-block h-4 w-4 rounded-sm border border-neutral-300"
                style={{ background: c.default }}
              />
            ))}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Preview t={theme} />
        <div className="rounded-md bg-[var(--color-stone)] p-4">
          <p className="mb-2 text-sm font-medium text-neutral-800">Readability check</p>
          <ul className="flex flex-col gap-1.5 text-sm">
            <ContrastNote label="Text on light background" a={theme.text} b={theme.light} />
            <ContrastNote label="Light text on green" a={theme.light} b={theme.green} />
            <ContrastNote label="Text on accent buttons" a={theme.text} b={theme.accent} />
            <ContrastNote label="Accent on green" a={theme.accent} b={theme.green} />
          </ul>
        </div>
      </div>
    </form>
  );
}
