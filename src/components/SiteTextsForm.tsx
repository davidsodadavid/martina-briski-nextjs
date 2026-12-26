"use client";

import { useActionState, useState } from "react";
import { saveSiteTexts } from "@/app/actions/siteTexts";

export type SiteTextRow = {
  key: string;
  defaultHr: string;
  defaultEn: string;
  hr: string;
  en: string;
};

type Section = { id: string; label: string; rows: SiteTextRow[] };

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-500 focus:outline-none";

/** "forms.contact.topics.2.label" → "contact › topics 3 › label" */
function rowLabel(key: string): string {
  const parts = key.split(".");
  return parts
    .slice(parts[0] === "pages" ? 2 : 1)
    .map((part) => (/^\d+$/.test(part) ? String(Number(part) + 1) : part))
    .join(" › ")
    .replace(/ › (\d+)/g, " $1");
}

function TextField({
  name,
  value,
  onChange,
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return value.length > 70 || value.includes("\n") ? (
    <textarea
      name={name}
      value={value}
      rows={3}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    />
  ) : (
    <input
      type="text"
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    />
  );
}

export default function SiteTextsForm({ sections }: { sections: Section[] }) {
  const [state, formAction, pending] = useActionState(saveSiteTexts, {});
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      sections
        .flatMap((s) => s.rows)
        .map((r) => [r.key, { hr: r.hr, en: r.en }]),
    ),
  );
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const set = (key: string, locale: "hr" | "en", value: string) =>
    setValues((v) => ({ ...v, [key]: { ...v[key], [locale]: value } }));

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search texts…"
        className={`${inputClass} max-w-md bg-white`}
      />

      {sections.map((section) => {
        const matches = (row: SiteTextRow) =>
          !q ||
          [
            row.key,
            values[row.key].hr,
            values[row.key].en,
            row.defaultHr,
            row.defaultEn,
          ]
            .join(" ")
            .toLowerCase()
            .includes(q);
        const visible = section.rows.filter(matches).length;
        return (
          <section
            key={section.id}
            className="rounded-md bg-[var(--color-stone)] p-6"
            hidden={visible === 0}
          >
            <h2 className="mb-4 text-base font-semibold text-neutral-800">
              {section.label}
            </h2>
            <div className="flex flex-col gap-3">
              {section.rows.map((row) => {
                const v = values[row.key];
                const edited = v.hr !== row.defaultHr || v.en !== row.defaultEn;
                return (
                  // Hidden rows stay in the form so search never drops edits.
                  <div
                    key={row.key}
                    hidden={!matches(row)}
                    className="rounded-md border border-neutral-200 bg-white p-4"
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <span className="text-xs font-medium text-neutral-500">
                        {rowLabel(row.key)}
                      </span>
                      {edited && (
                        <>
                          <span className="rounded bg-[var(--brand-yellow)] px-1.5 py-0.5 text-[10px] font-medium uppercase text-[var(--brand-text)]">
                            Edited
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setValues((all) => ({
                                ...all,
                                [row.key]: {
                                  hr: row.defaultHr,
                                  en: row.defaultEn,
                                },
                              }))
                            }
                            className="text-xs text-neutral-500 underline hover:text-neutral-800"
                          >
                            Reset
                          </button>
                        </>
                      )}
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <label className="block">
                        <span className="mb-1 block text-[11px] font-semibold text-neutral-600">
                          HR
                        </span>
                        <TextField
                          name={`hr:${row.key}`}
                          value={v.hr}
                          onChange={(value) => set(row.key, "hr", value)}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-[11px] font-semibold text-neutral-600">
                          EN
                        </span>
                        <TextField
                          name={`en:${row.key}`}
                          value={v.en}
                          onChange={(value) => set(row.key, "en", value)}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <div className="sticky bottom-0 flex items-center gap-4 rounded-md bg-[var(--color-stone)] p-4 shadow">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-[var(--brand-yellow)] px-5 py-2 text-sm font-medium text-[var(--brand-text)] hover:bg-[var(--brand-yellow-dark)] disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state.error && <p className="text-sm text-red-600">{state.error}</p>}
        {state.success && !pending && (
          <p className="text-sm font-medium text-[var(--brand-green)]">
            Saved.
          </p>
        )}
      </div>
    </form>
  );
}
