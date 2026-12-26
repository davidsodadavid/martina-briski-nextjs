import { getDictionary, getLocale } from "@/lib/i18n";
import { localize } from "@/lib/localized";
import type { Metadata } from "next";
import { pageMetadata, toDescription } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EbookDownloadForm from "@/components/EbookDownloadForm";
import { getAltMap } from "@/lib/mediaAlt";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.ebook.findUnique({ where: { slug } });
  if (!raw || !raw.published) return {};
  const ebook = localize(raw, await getLocale(), [
    "title",
    "description",
    "longDescription",
    "metaDescription",
  ]);
  return pageMetadata({
    title: ebook.title,
    description:
      ebook.metaDescription || toDescription(ebook.description || ebook.longDescription),
    path: `/free-content/${slug}`,
    image: ebook.ogImage || ebook.thumbnail,
  });
}

export default async function EbookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = await prisma.ebook.findUnique({ where: { slug } });

  if (!raw || !raw.published) {
    notFound();
  }

  const locale = await getLocale();
  const ebook = localize(raw, locale, ["title"]);
  // On the English site prefer any English text (long, then short) before
  // falling back to the Croatian long/short description.
  const description =
    (locale === "en" && (raw.longDescriptionEn || raw.descriptionEn)) ||
    raw.longDescription ||
    raw.description;
  const altMap = await getAltMap([ebook.thumbnail]);
  const t = (await getDictionary(await getLocale())).pages.freeContent;

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] text-[var(--nav-dark-text)]">
      {/* ===================== HERO: full-bleed photo, fills navbar+screen ===================== */}
      <section className="relative h-[80vh] w-full overflow-hidden bg-[var(--placeholder)] md:h-[calc(100vh-72px)]">
        {ebook.thumbnail && (
          <Image
            src={ebook.thumbnail}
            alt={altMap[ebook.thumbnail] ?? ebook.title}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        )}
        <Link
          href="/free-content"
          className="absolute top-6 right-6 text-sm text-white/80 hover:text-white md:top-8 md:right-10"
        >
          ← {t.back}
        </Link>
        <div
          className="absolute top-6 left-6 flex items-center gap-2 text-[var(--light-soft)] md:top-8 md:left-10"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
        >
          <span className="text-[16px] font-light">[</span>
          <span
            className="text-[13px] font-black tracking-[0.25em] uppercase"
            style={{ fontFamily: "var(--font-jost), sans-serif" }}
          >
            {t.label}
          </span>
          <span className="text-[16px] font-light">]</span>
        </div>
      </section>

      <div className="mx-auto max-w-[800px] px-6 py-14 md:px-10 md:py-20">
        <h1
          className="mb-6 text-[clamp(28px,4vw,46px)] leading-[1.2] font-normal"
          style={{ fontFamily: "var(--font-marcellus), serif" }}
        >
          {ebook.title}
        </h1>

        {description && (
          <p className="max-w-[65ch] text-[15px] leading-[1.75] whitespace-pre-wrap text-[var(--text-body)]">
            {description}
          </p>
        )}

        <EbookDownloadForm ebookId={ebook.id} />
      </div>
    </main>
  );
}
