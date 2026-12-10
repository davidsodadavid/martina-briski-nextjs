import { pageMetadata, toDescription } from "@/lib/seo";
import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n";
import {
  getPrivacyContent,
  PRIVACY_LAST_UPDATED,
} from "@/lib/privacyPolicy";

export async function generateMetadata(): Promise<Metadata> {
  const content = getPrivacyContent(await getLocale());
  return pageMetadata({
    title: content.title,
    description: toDescription(content.intro),
    path: "/privacy",
  });
}

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === "hr" ? "hr-HR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const content = getPrivacyContent(locale);

  return (
    <main
      className="w-full flex-1 bg-[var(--nav-overlay-text)] px-6 pt-12 pb-20 text-[var(--nav-dark-text)] md:px-10 md:pt-16 md:pb-28"
      style={{ fontFamily: "var(--font-jost), sans-serif" }}
    >
      <div className="mx-auto max-w-[760px]">
        <h1
          className="text-[clamp(32px,4.6vw,60px)] leading-[1.1] font-normal"
          style={{ fontFamily: "var(--font-marcellus), serif" }}
        >
          {content.title}
        </h1>
        <p className="mt-4 text-sm opacity-60">
          {content.lastUpdated}: {formatDate(PRIVACY_LAST_UPDATED, locale)}
        </p>

        <p className="mt-10 text-base leading-relaxed">{content.intro}</p>

        {content.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2
              className="text-[clamp(22px,2.4vw,30px)] leading-[1.2] font-normal"
              style={{ fontFamily: "var(--font-marcellus), serif" }}
            >
              {section.heading}
            </h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-4 text-base leading-relaxed opacity-85">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed opacity-85">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
