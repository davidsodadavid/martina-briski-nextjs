import Link from "next/link";
import B2bSettingsForm, {
  type B2bDefaults,
} from "@/components/B2bSettingsForm";
import { prisma } from "@/lib/prisma";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/shared";
import { B2B_SETTINGS_ID, b2bDefaultCards, parseB2bCards } from "@/lib/b2b";

async function defaultsFor(locale: Locale): Promise<B2bDefaults> {
  const t = (await getDictionary(locale)).pages.b2b;
  return {
    label: t.label,
    title: t.title,
    intro: t.intro,
    bookButton: t.openBook,
    talkButton: t.talk,
    offersTitle: t.offersTitle,
    stepsTitle: t.stepsTitle,
    ctaTitle: t.ctaTitle,
    ctaText: t.ctaText,
    ...b2bDefaultCards(t),
  };
}

const TEXT_KEYS = [
  "label",
  "title",
  "intro",
  "bookButton",
  "talkButton",
  "offersTitle",
  "stepsTitle",
  "ctaTitle",
  "ctaText",
] as const;

export default async function AdminB2bPage() {
  const [settings, mediaLibrary, hr, en] = await Promise.all([
    prisma.b2bSettings.findUnique({ where: { id: B2B_SETTINGS_ID } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
    defaultsFor("hr"),
    defaultsFor("en"),
  ]);

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-xl font-semibold text-white">B2B page</h1>
        <Link
          href="/b2b"
          target="_blank"
          className="text-sm text-neutral-400 hover:underline"
        >
          View page ↗
        </Link>
      </div>
      <B2bSettingsForm
        initial={{
          ...(Object.fromEntries(
            TEXT_KEYS.flatMap((k) => [
              [k, settings?.[k] ?? null],
              [`${k}En`, settings?.[`${k}En`] ?? null],
            ]),
          ) as Record<
            (typeof TEXT_KEYS)[number] | `${(typeof TEXT_KEYS)[number]}En`,
            string | null
          >),
          heroImage: settings?.heroImage ?? null,
          body: settings?.body ?? null,
          bodyEn: settings?.bodyEn ?? null,
          offers: parseB2bCards(settings?.offers),
          steps: parseB2bCards(settings?.steps),
          bookUrl: settings?.bookUrl ?? null,
          bookFilename: settings?.bookFilename ?? null,
          bookUrlEn: settings?.bookUrlEn ?? null,
          bookFilenameEn: settings?.bookFilenameEn ?? null,
        }}
        defaults={{ hr, en }}
        mediaLibrary={mediaLibrary}
      />
    </>
  );
}
