"use client";

import { useActionState } from "react";
import { submitOrder, type OrderFormState } from "@/app/actions/orders";
import PrivacyNotice from "@/components/PrivacyNotice";
import TurnstileWidget from "@/components/TurnstileWidget";
import NewsletterOptIn from "@/components/NewsletterOptIn";
import { useDict } from "@/components/LocaleProvider";

const initialState: OrderFormState = {};

const inputClassName =
  "border border-[var(--line)] bg-[var(--nav-overlay-text)] px-3 py-2 text-sm text-[var(--text-strong)] focus:border-[var(--nav-bg)] focus:outline-none";
const labelClassName = "mb-1 block text-sm font-medium text-[var(--text-body)]";

export default function OrderForm({
  productId,
  productName,
}: {
  productId: string;
  productName?: string;
}) {
  const t = useDict().forms;
  const boundSubmitOrder = submitOrder.bind(null, productId);
  const [state, formAction, pending] = useActionState(
    boundSubmitOrder,
    initialState
  );

  if (state.success) {
    return (
      <div className="flex flex-col gap-2 border border-[var(--nav-highlight)] bg-[var(--nav-highlight)]/25 p-6">
        <div
          className="text-lg text-[var(--nav-dark-text)]"
          style={{ fontFamily: "var(--font-marcellus), serif" }}
        >
          {t.order.successTitle}
        </div>
        <div className="text-sm leading-[1.6] text-[var(--nav-dark-text)]">
          {t.order.successText}
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div
        className="text-base"
        style={{ fontFamily: "var(--font-marcellus), serif" }}
      >
        {productName ? `${t.order.titleWithProduct} ${productName}` : t.order.title}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClassName}>{t.name}</label>
          <input
            required
            name="name"
            type="text"
            className={`w-full ${inputClassName}`}
          />
        </div>
        <div>
          <label className={labelClassName}>{t.email}</label>
          <input
            required
            name="email"
            type="email"
            className={`w-full ${inputClassName}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClassName}>{t.order.phoneOptional}</label>
          <input type="tel" name="phone" className={`w-full ${inputClassName}`} />
        </div>
        <div>
          <label className={labelClassName}>{t.order.quantity}</label>
          <input
            type="number"
            name="quantity"
            min={1}
            defaultValue={1}
            className={`w-full ${inputClassName}`}
          />
        </div>
      </div>

      <div>
        <label className={labelClassName}>{t.order.address}</label>
        <input
          required
          name="address"
          type="text"
          placeholder={t.order.addressPlaceholder}
          className={`w-full ${inputClassName}`}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1.2fr]">
        <div>
          <label className={labelClassName}>{t.order.postalCode}</label>
          <input
            required
            name="postalCode"
            type="text"
            className={`w-full ${inputClassName}`}
          />
        </div>
        <div>
          <label className={labelClassName}>{t.order.city}</label>
          <input
            required
            name="city"
            type="text"
            className={`w-full ${inputClassName}`}
          />
        </div>
        <div>
          <label className={labelClassName}>{t.order.country}</label>
          <input
            name="country"
            type="text"
            defaultValue={t.order.countryDefault}
            className={`w-full ${inputClassName}`}
          />
        </div>
      </div>

      <div>
        <label className={labelClassName}>{t.order.note}</label>
        <textarea
          name="message"
          rows={3}
          placeholder={t.order.notePlaceholder}
          className={`w-full ${inputClassName}`}
        />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-[var(--text-body)]">
        <input
          required
          type="checkbox"
          name="consent"
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--nav-highlight)]"
        />
        <span>{t.order.consent}</span>
      </label>

      <NewsletterOptIn className="text-[var(--text-body)]" />

      <TurnstileWidget resetKey={state} />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-lg bg-[var(--nav-highlight)] px-[34px] py-4 text-[13px] font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)] disabled:opacity-50"
      >
        {pending ? t.sending : t.order.submit}
      </button>
      <PrivacyNotice />
    </form>
  );
}
