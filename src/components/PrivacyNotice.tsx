"use client";

import Link from "next/link";
import { useDict } from "@/components/LocaleProvider";

/** Short GDPR information notice shown under every public form's submit
 * button, linking to the privacy policy. Inherits the form's text colour. */
export default function PrivacyNotice({ className = "" }: { className?: string }) {
  const dict = useDict();
  const { before, link, after } = dict.forms.privacyNotice;

  return (
    <p className={`text-[12.5px] leading-[1.5] opacity-70 ${className}`}>
      {before}
      <Link href="/privacy" target="_blank" className="underline hover:opacity-80">
        {link}
      </Link>
      {after}
    </p>
  );
}
