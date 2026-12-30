import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/i18n";
import { localize, pick } from "@/lib/localized";
import { staticPageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { getAltMap } from "@/lib/mediaAlt";
import { canonicalizeLinks } from "@/lib/links";
import {
  B2B_SETTINGS_ID,
  b2bDefaultCards,
  localizeB2bCards,
  parseB2bCards,
} from "@/lib/b2b";

export async function generateMetadata(): Promise<Metadata> {
  // Share image: Admin → SEO wins, otherwise the B2B cover photo.
  const settings = await prisma.b2bSettings
    .findUnique({ where: { id: B2B_SETTINGS_ID }, select: { heroImage: true } })
    .catch(() => null);
  return staticPageMetadata("b2b", "/b2b", { image: settings?.heroImage });
}

const primaryButton =
  "flex flex-1 items-center justify-center rounded-lg bg-[var(--nav-highlight)] px-3 py-3.5 text-center text-[11px] leading-tight font-medium tracking-[0.14em] text-[var(--nav-dark-text)] uppercase transition-colors duration-[250ms] hover:bg-[var(--nav-highlight-dark)] sm:flex-none sm:px-[30px] sm:py-[15px] sm:text-xs sm:tracking-[0.2em]";
const secondaryButton =
  "flex flex-1 items-center justify-center rounded-lg border border-[var(--nav-dark-text)]/40 px-3 py-3.5 text-center text-[11px] leading-tight font-medium tracking-[0.14em] text-[var(--nav-dark-text)] uppercase transition-colors duration-[250ms] hover:border-[var(--nav-dark-text)] hover:bg-[var(--nav-dark-text)]/5 sm:flex-none sm:px-[30px] sm:py-[15px] sm:text-xs sm:tracking-[0.2em]";

const CONTACT_HREF = "/contact?topic=Suradnja";

export default async function B2bPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).pages.b2b;
  const raw = await prisma.b2bSettings.findUnique({
    where: { id: B2B_SETTINGS_ID },
  });
  const settings =
    raw &&
    localize(raw, locale, [
      "label",
      "title",
      "intro",
      "body",
      "bookButton",
      "talkButton",
      "offersTitle",
      "stepsTitle",
      "ctaTitle",
      "ctaText",
    ]);

  const label = settings?.label || t.label;
  const title = settings?.title || t.title;
  const intro = settings?.intro || t.intro;
  const bookButton = settings?.bookButton || t.openBook;
  const talkButton = settings?.talkButton || t.talk;
  const offersTitle = settings?.offersTitle || t.offersTitle;
  const stepsTitle = settings?.stepsTitle || t.stepsTitle;
  const ctaTitle = settings?.ctaTitle || t.ctaTitle;
  const ctaText = settings?.ctaText || t.ctaText;
  const body = settings?.body ?? null;
  const heroImage = settings?.heroImage ?? null;
  // The English site opens the English Book when there is one.
  const bookUrl = pick(locale, raw?.bookUrl ?? null, raw?.bookUrlEn) || null;

  const defaults = b2bDefaultCards(t);
  const offers = localizeB2bCards(
    parseB2bCards(raw?.offers),
    locale,
    defaults.offers,
  );
  const steps = localizeB2bCards(
    parseB2bCards(raw?.steps),
    locale,
    defaults.steps,
  );
  const altMap = await getAltMap([heroImage]);

  const buttons = (
    <div className="flex w-full gap-3 sm:w-auto sm:flex-wrap">
      {bookUrl && (
        <a
          href={bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={primaryButton}
          style={{ fontFamily: "var(--font-jost), sans-serif" }}
        >
          {bookButton}
        </a>
      )}
      <Link
        href={CONTACT_HREF}
        className={bookUrl ? secondaryButton : primaryButton}
        style={{ fontFamily: "var(--font-jost), sans-serif" }}
      >
        {talkButton}
      </Link>
    </div>
  );

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] px-6 text-[var(--nav-dark-text)] md:px-10">
      {heroImage && (
        <section className="relative -mx-6 h-[60vh] md:-mx-10 md:h-[70vh]">
          <Image
            src={heroImage}
            alt={altMap[heroImage] ?? ""}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </section>
      )}

      <div className="mx-auto max-w-[1267px]">
        {/* ===================== INTRO + BUTTONS ===================== */}
        <section className="pt-14 md:pt-20">
          <div
            className="mb-6 text-xs tracking-[0.28em] text-[var(--nav-dark-text)] uppercase"
            style={{ fontFamily: "var(--font-jost), sans-serif" }}
          >
            {label}
          </div>
          <h1
            className="max-w-[20ch] text-[clamp(32px,4.6vw,60px)] leading-[1.1] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {title}
          </h1>
          <p className="mt-5 mb-9 max-w-[62ch] text-base leading-relaxed whitespace-pre-wrap text-[var(--nav-dark-text)]/75">
            {intro}
          </p>
          {buttons}
        </section>

        {/* ===================== OFFER ===================== */}
        <section className="pt-20 md:pt-28">
          <h2
            className="mb-8 text-[clamp(24px,3vw,34px)] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {offersTitle}
          </h2>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {offers.map((offer, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 border border-[var(--nav-dark-text)]/15 p-7"
              >
                <span
                  className="text-xs tracking-[0.2em] text-[var(--accent-clay)]"
                  style={{ fontFamily: "var(--font-jost), sans-serif" }}
                >
                  0{i + 1}
                </span>
                <h3
                  className="text-[22px] leading-[1.25]"
                  style={{ fontFamily: "var(--font-marcellus), serif" }}
                >
                  {offer.title}
                </h3>
                <p className="text-[15px] leading-[1.7] whitespace-pre-wrap text-[var(--nav-dark-text)]/70">
                  {offer.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== HOW IT WORKS ===================== */}
        <section className="pt-20 md:pt-28">
          <h2
            className="mb-8 text-[clamp(24px,3vw,34px)] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {stepsTitle}
          </h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--nav-dark-text)] text-sm text-[var(--nav-overlay-text)]"
                  style={{ fontFamily: "var(--font-jost), sans-serif" }}
                >
                  {i + 1}
                </span>
                <div>
                  <h3
                    className="mb-1.5 text-lg"
                    style={{ fontFamily: "var(--font-marcellus), serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[var(--nav-dark-text)]/70">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ===================== MORE (optional rich text) ===================== */}
        {body && (
          <section className="pt-20 md:pt-28">
            <div
              className="blog-article prose prose-neutral max-w-[72ch]"
              dangerouslySetInnerHTML={{ __html: canonicalizeLinks(body) }}
            />
          </section>
        )}

        {/* ===================== CTA ===================== */}
        <section className="flex flex-col items-center py-[clamp(80px,9vw,130px)] text-center">
          <h2
            className="mb-4 max-w-[24ch] text-[clamp(24px,3vw,34px)] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {ctaTitle}
          </h2>
          <p className="mb-8 max-w-[52ch] text-[15px] leading-[1.7] whitespace-pre-wrap text-[var(--nav-dark-text)]/70">
            {ctaText}
          </p>
          {buttons}
        </section>
      </div>
    </main>
  );
}
