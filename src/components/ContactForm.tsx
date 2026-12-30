"use client";

import { useActionState } from "react";
import {
  submitContactMessage,
  type ContactFormState,
} from "@/app/actions/contact";
import TurnstileWidget from "@/components/TurnstileWidget";
import PrivacyNotice from "@/components/PrivacyNotice";
import NewsletterOptIn from "@/components/NewsletterOptIn";
import { useDict } from "@/components/LocaleProvider";

const initialState: ContactFormState = {};

const inputClassName =
  "border border-[var(--nav-overlay-text)] bg-[var(--nav-overlay-text)] px-4 py-3.5 text-[15px] text-[var(--text-strong)] focus:border-[var(--nav-bg)] focus:outline-none";
const labelCapClassName =
  "text-[11px] font-medium tracking-[0.14em] text-[var(--nav-highlight)] uppercase";

export default function ContactForm({
  program = null,
  initialTopic,
}: {
  /** Set when the visitor came from a program's "Piši mi" button. */
  program?: { slug: string; name: string } | null;
  /** Preselected dropdown topic, e.g. "Suradnja" from the B2B page. */
  initialTopic?: string;
}) {
  const t = useDict().forms;
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialState
  );

  if (state.success) {
    return (
      <div className="flex flex-col gap-2 border border-[var(--nav-highlight)] bg-[var(--nav-overlay-text)] p-7">
        <div
          className="text-xl"
          style={{ fontFamily: "var(--font-marcellus), serif" }}
        >
          {t.contact.successTitle}
        </div>
        <div className="text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
          {t.contact.successText}
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-[18px]">
      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className={labelCapClassName}>{t.name}</span>
          <input
            required
            name="name"
            type="text"
            placeholder={t.namePlaceholder}
            className={inputClassName}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelCapClassName}>{t.email}</span>
          <input
            required
            name="email"
            type="email"
            placeholder={t.emailPlaceholder}
            className={inputClassName}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className={labelCapClassName}>{t.contact.topic}</span>
        {program ? (
          <>
            <input type="hidden" name="program" value={program.slug} />
            <input
              readOnly
              value={`Program: ${program.name}`}
              className={`${inputClassName} cursor-default`}
            />
          </>
        ) : (
          <select
            name="topic"
            defaultValue={initialTopic}
            className={`${inputClassName} appearance-none`}
          >
            {t.contact.topics.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        )}
      </label>

      <label className="flex flex-col gap-2">
        <span className={labelCapClassName}>{t.message}</span>
        <textarea
          required
          name="message"
          placeholder={t.messagePlaceholder}
          rows={6}
          className={`${inputClassName} resize-y`}
        />
      </label>

      <NewsletterOptIn className="text-[var(--nav-overlay-text)]/85" />

      <TurnstileWidget resetKey={state} />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-1.5 self-start rounded-lg bg-[var(--nav-highlight)] px-[30px] py-[15px] text-xs font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)] disabled:opacity-50"
      >
        {pending ? t.sending : t.contact.submit}
      </button>
      <PrivacyNotice />
    </form>
  );
}
