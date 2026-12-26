import { getDictionary, getLocale } from "@/lib/i18n";
import { localize } from "@/lib/localized";
import { JsonLd, eventSchema } from "@/lib/structuredData";
import type { Metadata } from "next";
import { pageMetadata, toDescription } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EventApplyForm from "@/components/EventApplyForm";
import { formatEventTiming } from "@/lib/eventTime";
import { getAltMap } from "@/lib/mediaAlt";
import { canonicalizeLinks } from "@/lib/links";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const raw = await prisma.event.findUnique({ where: { slug } });
  if (!raw || !raw.published) return {};
  const event = localize(raw, await getLocale(), ["title", "description", "metaDescription"]);
  return pageMetadata({
    title: event.title,
    description: event.metaDescription || toDescription(event.description),
    path: `/events/${slug}`,
    image: event.ogImage || event.thumbnail,
  });
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const raw = await prisma.event.findUnique({ where: { slug } });

  if (!raw || !raw.published) {
    notFound();
  }
  const event = localize(raw, await getLocale(), [
    "title",
    "description",
    "location",
    "price",
  ]);

  const altMap = await getAltMap([event.thumbnail]);
  const t = (await getDictionary(await getLocale())).pages.events;

  return (
    <main className="w-full flex-1 bg-[var(--nav-overlay-text)] text-[var(--nav-dark-text)]">
      <JsonLd data={eventSchema(event)} />
      <div className="mx-auto max-w-[800px] px-6 py-14 md:px-10 md:py-20">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[var(--nav-dark-text)]/60 uppercase hover:text-[var(--nav-dark-text)]"
        >
          ← {t.allEvents}
        </Link>

        <div className="mt-7">
          <h1
            className="mb-3 text-[clamp(28px,4vw,46px)] leading-[1.2] font-normal"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {event.title}
          </h1>
          <p className="text-[13px] text-[var(--text-meta)]">
            {formatEventTiming(event.date, event.endTime)}
            {event.location ? ` · ${event.location}` : ""}
          </p>
          {event.price && (
            <p
              className="mt-2 text-lg text-[var(--nav-dark-text)]"
              style={{ fontFamily: "var(--font-marcellus), serif" }}
            >
              {event.price}
            </p>
          )}
        </div>

        {event.thumbnail && (
          <div className="relative mt-8 aspect-21/9 w-full overflow-hidden">
            <Image
              src={event.thumbnail}
              alt={altMap[event.thumbnail] ?? event.title}
              fill
              sizes="(min-width: 880px) 800px, 100vw"
              className="object-cover grayscale"
            />
          </div>
        )}

        <div
          className="blog-article prose prose-neutral mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: canonicalizeLinks(event.description) }}
        />

        <div className="mt-14 border border-[var(--line)] bg-[var(--nav-overlay-text)] p-7 md:p-8">
          <h2
            className="mb-5 text-xl"
            style={{ fontFamily: "var(--font-marcellus), serif" }}
          >
            {t.applyTitle}
          </h2>
          <EventApplyForm eventId={event.id} />
        </div>
      </div>
    </main>
  );
}
