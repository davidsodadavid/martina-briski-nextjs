"use client";

import { useEffect, useState } from "react";
import OrderForm from "@/components/OrderForm";
import { useDict } from "@/components/LocaleProvider";

export default function BuyButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const t = useDict().forms.order;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-1.5 inline-flex w-fit items-center justify-center rounded-lg bg-[var(--nav-highlight)] px-[34px] py-4 text-[13px] font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)]"
      >
        {t.buy}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-[var(--nav-overlay-text)] p-6 text-[var(--nav-dark-text)] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="absolute top-4 right-4 text-[var(--nav-dark-text)]"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
            <OrderForm productId={productId} productName={productName} />
          </div>
        </div>
      )}
    </>
  );
}
