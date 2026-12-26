import { getDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { pageMetadata, toDescription } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseSteps, localizeSteps } from "@/lib/program";
import { localize } from "@/lib/localized";
import ProgramPathSteps from "@/components/ProgramPathSteps";
import ProgramGallerySlider from "@/components/ProgramGallerySlider";
import { getAltMap } from "@/lib/mediaAlt";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.program.findUnique({ where: { slug } });
  if (!raw || !raw.published) return {};
  const program = localize(raw, await getLocale(), ["name", "description", "metaDescription"]);
  return pageMetadata({
    title: program.name,
    description: program.metaDescription || toDescription(program.description),
    path: `/programs/${slug}`,
    image: program.ogImage || program.thumbnail,
  });
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = await prisma.program.findUnique({ where: { slug } });

  if (!raw || !raw.published) {
    notFound();
  }

  const locale = await getLocale();
  const program = localize(raw, locale, ["name", "description", "tags"]);
  const steps = localizeSteps(parseSteps(program.steps), locale).filter((s) => s.title);
  const t = (await getDictionary(locale)).pages.program;
  const altMap = await getAltMap([
    program.thumbnail,
    ...program.galleryImages,
  ]);

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] text-[var(--nav-dark-text)]">
      {/* ===================== HERO: full-bleed photo, fills navbar+screen ===================== */}
      <section className="relative h-[calc(100vh-72px)] w-full overflow-hidden bg-[var(--placeholder)]">
        {program.thumbnail && (
          <Image
            src={program.thumbnail}
            alt={altMap[program.thumbnail] ?? program.name}
            fill
            sizes="100vw"
            priority
            className="object-cover grayscale"
          />
        )}
        <div
          className="absolute top-6 left-6 flex items-center gap-2 text-[var(--light-soft)] md:top-8 md:left-10"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
        >
          <span className="text-[16px] font-light">[</span>
          <span
            className="text-[13px] font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "var(--font-jost), sans-serif" }}
          >
            {program.name}
          </span>
          <span className="text-[16px] font-light">]</span>
        </div>
      </section>

      <div className="relative mx-auto max-w-[1267px]">
        <section className="px-6 pt-10 md:px-10 md:pt-14">
          <h1
            className="max-w-[20ch] text-[clamp(28px,4vw,46px)] leading-[1.1] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {program.name}
          </h1>
        </section>

        {/* ===================== ABOUT ===================== */}
        {(program.description || program.tags.length > 0) && (
          <section className="px-6 pt-6 md:px-10">
            {program.description && (
              <p
                className="mt-4 max-w-[62ch] text-base leading-relaxed whitespace-pre-wrap text-[var(--nav-dark-text)]/70"
                style={{ fontFamily: "var(--font-jost), sans-serif" }}
              >
                {program.description}
              </p>
            )}
            {program.tags.length > 0 && (
              <div className="mt-[22px] flex flex-wrap gap-[10px]">
                {program.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[var(--chip)] px-3.5 py-1.5 text-xs text-[var(--text-body)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ===================== STEPS ===================== */}
        {steps.length > 0 && (
          <section className="px-6 pt-14 md:px-10 md:pt-20">
            <ProgramPathSteps steps={steps} />
          </section>
        )}

        {/* ===================== GALLERY: full-bleed auto-advancing slideshow ===================== */}
        {program.galleryImages.length > 0 && (
          <section className="pt-14 md:pt-20">
            <ProgramGallerySlider
              images={program.galleryImages}
              altMap={altMap}
              fallbackAlt={program.name}
            />
          </section>
        )}

        {/* ===================== CTA ===================== */}
        <section className="px-6 pt-14 pb-[clamp(70px,8vw,110px)] text-center md:px-10 md:pt-20">
          <h2
            className="mx-auto mb-4 max-w-[24ch] text-[clamp(24px,3vw,34px)] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {t.ctaTitle}
          </h2>
          <p className="mx-auto mb-8 max-w-[52ch] text-[15px] leading-[1.7] text-[var(--text-muted)]">
            {t.ctaText}
          </p>
          <Link
            href={`/contact?program=${encodeURIComponent(program.slug)}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--nav-highlight)] px-[30px] py-[15px] text-xs font-medium tracking-[0.2em] text-[var(--nav-dark-text)] uppercase hover:bg-[var(--nav-highlight-dark)]"
          >
            {t.ctaButton}
          </Link>
        </section>
      </div>
    </main>
  );
}
