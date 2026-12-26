import { getDictionary, getDefaultDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import AudioPractice from "@/components/AudioPractice";
import { getSiteTheme } from "@/lib/siteThemeServer";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("audioPractice", "/practice/audio-practice");
}

export default async function AudioPracticePage() {
  const locale = await getLocale();
  const { title } = getDefaultDictionary(locale).seo.audioPractice;
  const t = (await getDictionary(locale)).pages.audioPractice;
  const theme = await getSiteTheme();
  return (
    <main className="relative w-full flex-1">
      <h1 className="sr-only">{title}</h1>
      <AudioPractice
        fullScreen
        src="https://pub-1144190a4cb1457da1471034790b3b55.r2.dev/audio/shavasana.mp4"
        title={t.title}
        subtitle={t.subtitle}
        background={theme.green}
        accent={theme.accent}
      />
    </main>
  );
}
