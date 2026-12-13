"use client";

import { useActionState } from "react";
import { applyToEvent, type ApplyState } from "@/app/actions/eventApplications";
import PrivacyNotice from "@/components/PrivacyNotice";
import TurnstileWidget from "@/components/TurnstileWidget";
import NewsletterOptIn from "@/components/NewsletterOptIn";
import { useDict } from "@/components/LocaleProvider";

const initialState: ApplyState = {};

const inputClassName =
  "border border-[var(--line)] bg-[var(--nav-overlay-text)] px-4 py-3.5 text-[15px] text-[var(--text-strong)] focus:border-[var(--nav-bg)] focus:outline-none";
const labelCapClassName =
  "text-[11px] font-medium tracking-[0.14em] text-[var(--nav-dark-text)]/60 uppercase";

export default function EventApplyForm({ eventId }: { eventId: string }) {
  const t = useDict().forms;
  const boundApply = applyToEvent.bind(null, eventId);
  const [state, formAction, pending] = useActionState(boundApply, initialState);

  if (state.success) {
    return (
      <div className="flex flex-col gap-2 border border-[var(--nav-highlight)] bg-[var(--nav-highlight)]/25 p-7">
        <div
          className="text-xl text-[var(--nav-dark-text)]"
          style={{ fontFamily: "var(--font-marcellus), serif" }}
        >
          {t.event.successTitle}
        </div>
        <div className="text-[14.5px] leading-[1.6] text-[var(--text-muted)]">
          {t.event.successText}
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
        <span className={labelCapClassName}>{t.phone}</span>
        <input required name="phone" type="tel" className={inputClassName} />
      </label>

      <label className="flex flex-col gap-2">
        <span className={labelCapClassName}>{t.message}</span>
        <textarea
          required
          name="message"
          placeholder={t.messagePlaceholder}
          rows={4}
          className={`${inputClassName} resize-y`}
        />
      </label>

      <NewsletterOptIn className="text-[var(--text-body)]" />

      <TurnstileWidget resetKey={state} />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-1.5 self-start rounded-lg bg-[var(--nav-highlight)] px-[30px] py-[15px] text-xs font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)] disabled:opacity-50"
      >
        {pending ? t.sending : t.event.submit}
      </button>
      <PrivacyNotice />
    </form>
  );
}
