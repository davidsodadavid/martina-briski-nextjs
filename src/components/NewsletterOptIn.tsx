"use client";

import { useDict } from "@/components/LocaleProvider";

/** Optional, unticked-by-default newsletter opt-in. The server actions only
 * add the email to the subscriber list when this is checked (GDPR consent). */
export default function NewsletterOptIn({ className = "" }: { className?: string }) {
  const dict = useDict();

  return (
    <label className={`flex items-start gap-2.5 text-sm ${className}`}>
      <input
        type="checkbox"
        name="newsletter"
        className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--nav-highlight)]"
      />
      <span>{dict.forms.newsletterOptIn}</span>
    </label>
  );
}
