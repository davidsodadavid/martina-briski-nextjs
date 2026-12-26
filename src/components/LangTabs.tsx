"use client";

import { createContext, useContext, useState } from "react";

type Lang = "hr" | "en";

const LangContext = createContext<Lang>("hr");

/**
 * HR / EN switch for admin forms. Wrap the form's fields in it and put each
 * translatable field in <Localized hr={…} en={…} />; fields that are the same
 * in both languages (images, dates, prices…) stay outside <Localized> and
 * show on both tabs. Both languages' inputs are always in the form, so one
 * save stores both.
 */
export function LangTabs({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("hr");

  return (
    <LangContext.Provider value={lang}>
      <div
        className="contents"
        // A required field failing validation on the hidden tab would block
        // the save with no visible message — jump to that tab instead.
        onInvalidCapture={(e) => {
          const pane = (e.target as HTMLElement).closest("[data-lang]");
          const paneLang = pane?.getAttribute("data-lang");
          if (paneLang === "hr" || paneLang === "en") setLang(paneLang);
        }}
      >
        <div className="sticky top-0 z-20 -mx-6 -mt-6 flex flex-wrap items-center gap-3 rounded-t-md border-b border-neutral-300 bg-[var(--color-stone)] px-6 py-3">
          <div className="flex overflow-hidden rounded-md border border-neutral-300">
            {(["hr", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`px-4 py-1.5 text-sm font-medium ${
                  lang === l
                    ? "bg-[var(--brand-yellow)] text-[var(--brand-text)]"
                    : "bg-white text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                {l === "hr" ? "HR — Hrvatski" : "EN — English"}
              </button>
            ))}
          </div>
          <p className="text-xs text-neutral-600">
            {lang === "hr"
              ? "Croatian version. Switch to EN to add the English text."
              : "English version. Empty fields show the Croatian text on the English site."}
          </p>
        </div>
        {children}
      </div>
    </LangContext.Provider>
  );
}

/** One field in two languages; only the active tab's version is visible. */
export function Localized({
  hr,
  en,
}: {
  hr: React.ReactNode;
  en: React.ReactNode;
}) {
  const lang = useContext(LangContext);
  return (
    <>
      <div data-lang="hr" hidden={lang !== "hr"}>
        {hr}
      </div>
      <div data-lang="en" hidden={lang !== "en"}>
        {en}
      </div>
    </>
  );
}

/** Small "(English)" marker for EN field labels. */
export function EnLabel() {
  return (
    <span className="ml-1 text-xs font-normal text-neutral-500">(English)</span>
  );
}
