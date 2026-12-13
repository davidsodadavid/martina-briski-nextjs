"use client";

import { useActionState, useId, useRef } from "react";
import {
  requestPdfDownload,
  type PdfDownloadState,
  type PdfSource,
} from "@/app/actions/pdfDownload";
import NewsletterOptIn from "@/components/NewsletterOptIn";
import PrivacyNotice from "@/components/PrivacyNotice";
import TurnstileWidget from "@/components/TurnstileWidget";
import { useDict } from "@/components/LocaleProvider";

const initialState: PdfDownloadState = {};

const inputClassName =
  "border border-[var(--line)] bg-[var(--nav-overlay-text)] px-[18px] py-3.5 text-[14.5px] text-[var(--text-strong)] focus:border-[var(--nav-bg)] focus:outline-none";
const buttonClassName =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--nav-highlight)] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)] disabled:opacity-50";

/** Button that opens a form (name, email, optional newsletter, Turnstile)
 * instead of linking to a PDF directly. The PDF link is only revealed after a
 * successful submit, which also files a message in Admin → Messages. */
export default function GatedPdfDownload({
  source,
  label,
  title,
  className = buttonClassName,
  style,
}: {
  source: PdfSource;
  /** Trigger button text; defaults to "Preuzmi PDF ↓". */
  label?: string;
  /** Dialog heading; defaults to the program-guide heading. */
  title?: string;
  /** Trigger button classes (defaults to the yellow button). */
  className?: string;
  style?: React.CSSProperties;
}) {
  const t = useDict().forms;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [state, formAction, pending] = useActionState(
    requestPdfDownload.bind(null, source),
    initialState
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={className}
        style={style}
      >
        {label ?? t.programPdf.button}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          // Click on the backdrop (outside the panel) closes the dialog.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[min(92vw,480px)] text-left bg-[var(--nav-overlay-text)] p-0 text-[var(--nav-dark-text)] backdrop:bg-black/50"
      >
        <div className="relative p-6 md:p-8">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.programPdf.close}
            className="absolute top-3 right-4 text-2xl leading-none text-[var(--text-muted)] hover:text-[var(--nav-dark-text)]"
          >
            ×
          </button>

          <h2
            id={titleId}
            className="pr-6 text-[clamp(20px,2.2vw,24px)]"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {title ?? t.programPdf.title}
          </h2>

          {state.success && state.pdfUrl ? (
            <div className="mt-5 flex flex-col items-start gap-5">
              <p className="text-sm leading-[1.6] text-[var(--text-muted)]">
                {t.programPdf.ready}
              </p>
              <a
                href={state.pdfUrl}
                download={state.pdfFilename}
                target="_blank"
                rel="noopener"
                className={buttonClassName}
              >
                {t.programPdf.download}
              </a>
            </div>
          ) : (
            <form action={formAction} className="mt-5 flex flex-col gap-2.5">
              <p className="mb-1.5 text-sm leading-[1.6] text-[var(--text-muted)]">
                {t.programPdf.intro}
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  required
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder={t.ebook.firstName}
                  className={inputClassName}
                />
                <input
                  required
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder={t.ebook.lastName}
                  className={inputClassName}
                />
              </div>
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.emailPlaceholder}
                className={inputClassName}
              />
              <NewsletterOptIn className="mt-1.5 text-[var(--text-muted)]" />
              <TurnstileWidget resetKey={state} />
              <button type="submit" disabled={pending} className={buttonClassName}>
                {pending ? t.sending : t.programPdf.submit}
              </button>
              <PrivacyNotice />
              {state.error && <p className="text-sm text-red-600">{state.error}</p>}
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
