import { getDictionary, getLocale } from "@/lib/i18n";
import { localize } from "@/lib/localized";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { FREE_CONTENT_SETTINGS_ID } from "@/lib/freeContentSettings";
import { getAltMap } from "@/lib/mediaAlt";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("freeContent", "/free-content");
}

export default async function FreeContentPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).pages.freeContent;
  const [rawEbooks, rawSettings] = await Promise.all([
    prisma.ebook.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.freeContentSettings.findUnique({
      where: { id: FREE_CONTENT_SETTINGS_ID },
    }),
  ]);
  const ebooks = rawEbooks.map((e) => localize(e, locale, ["title", "description"]));
  const settings =
    rawSettings && localize(rawSettings, locale, ["label", "description"]);
  const coverImage = settings?.coverImage ?? null;
  const description = settings?.description ?? null;
  const label = settings?.label || t.label;
  const altMap = await getAltMap([
    coverImage,
    ...ebooks.map((e) => e.thumbnail),
  ]);

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] px-6 text-[var(--nav-dark-text)] md:px-10">
      {/* Hero */}
      {coverImage ? (
        <>
          <section className="relative -mx-6 h-[calc(100vh-72px)] md:-mx-10">
            <Image
              src={coverImage}
              alt={altMap[coverImage] ?? ""}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
            <div
              className="absolute top-6 left-6 flex items-center gap-2 text-[var(--light-soft)] md:top-8 md:left-10"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
            >
              <span className="text-[16px] font-light">[</span>
              <span
                className="text-[13px] font-black tracking-[0.25em] uppercase"
                style={{ fontFamily: "var(--font-jost), sans-serif" }}
              >
                {label}
              </span>
              <span className="text-[16px] font-light">]</span>
            </div>
          </section>
          <div className="mx-auto max-w-[1267px]">
            <section className="pt-10 md:pt-14">
              <h1
                className="max-w-[20ch] text-[clamp(32px,4.6vw,60px)] leading-[1.1] font-normal"
                style={{ fontFamily: "var(--font-marcellus), serif" }}
              >
                {t.title}
              </h1>
              <p
                className="mt-4 max-w-[62ch] text-base leading-relaxed whitespace-pre-wrap text-[var(--nav-dark-text)]/70"
                style={{ fontFamily: "var(--font-jost), sans-serif" }}
              >
                {description ||
                  t.defaultText}
              </p>
            </section>
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-[1267px]">
          <section className="pt-14 md:pt-20">
            <div
              className="mb-6 text-xs tracking-[0.28em] text-[var(--accent-clay)] uppercase"
              style={{ fontFamily: "var(--font-jost), sans-serif" }}
            >
              {label}
            </div>
            <h1
              className="max-w-[20ch] text-[clamp(32px,4.6vw,60px)] leading-[1.1] font-normal"
              style={{ fontFamily: "var(--font-marcellus), serif" }}
            >
              {t.title}
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed whitespace-pre-wrap text-[var(--nav-dark-text)]/70">
              {description ||
                t.defaultText}
            </p>
          </section>
        </div>
      )}

      <div className="mx-auto max-w-[1267px]">
        {ebooks.length === 0 ? (
          <div className="py-16 text-center text-[var(--nav-dark-text)]/70">
            {t.empty}
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-[18px] py-16 sm:grid-cols-2 md:py-24">
            {ebooks.map((ebook) => (
              <Link
                key={ebook.id}
                href={`/free-content/${ebook.slug}`}
                className="group relative block aspect-4/5 overflow-hidden"
              >
                {ebook.thumbnail ? (
                  <Image
                    src={ebook.thumbnail}
                    alt={altMap[ebook.thumbnail] ?? ebook.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[var(--placeholder)]" />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(23,20,15,0.88), rgba(23,20,15,0.2) 55%, rgba(23,20,15,0))",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3.5 p-[18px] md:p-6">
                  <div>
                    <div
                      className="text-[clamp(19px,2vw,22px)] leading-[1.25] text-[var(--light-soft)]"
                      style={{ fontFamily: "var(--font-marcellus), serif" }}
                    >
                      {ebook.title}
                    </div>
                    {ebook.description && (
                      <div className="mt-2 max-w-[30ch] text-[13px] leading-relaxed text-[var(--light-soft)]/80">
                        {ebook.description}
                      </div>
                    )}
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--nav-highlight)] px-[18px] py-3 text-[11.5px] font-medium tracking-[0.14em] text-[var(--nav-dark-text)] uppercase"
                    style={{ fontFamily: "var(--font-jost), sans-serif" }}
                  >
                    {t.more} →
                  </span>
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
