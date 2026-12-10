"use client";

import { useState } from "react";
import { useDict } from "@/components/LocaleProvider";

/** Google Maps embed that only loads after the visitor clicks (GDPR /
 * ePrivacy: the iframe sets Google cookies and sends the visitor's IP to
 * Google, so nothing is requested from Google until they opt in). The
 * "open in Google Maps" link works without loading anything here. */
export default function ConsentMap({ address }: { address: string }) {
  const t = useDict().map;
  const [loaded, setLoaded] = useState(false);
  const query = encodeURIComponent(address);

  if (loaded) {
    return (
      <>
        <iframe
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          title={`${t.title} — ${address}`}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale"
          style={{ border: 0 }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[var(--nav-bg)]"
          style={{ mixBlendMode: "color" }}
        />
      </>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 border-y border-[var(--nav-overlay-text)]/15 bg-[var(--nav-bg)] px-6 text-center text-[var(--nav-overlay-text)]">
      <div
        className="text-[clamp(22px,2.6vw,32px)] leading-[1.2]"
        style={{ fontFamily: "var(--font-marcellus), serif" }}
      >
        {address}
      </div>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="rounded-lg bg-[var(--nav-highlight)] px-[30px] py-[15px] text-xs font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)]"
      >
        {t.show}
      </button>
      <p className="max-w-[46ch] text-[12.5px] leading-[1.5] opacity-70">
        {t.notice}{" "}
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-80"
        >
          {t.openInMaps}
        </a>
      </p>
    </div>
  );
}
