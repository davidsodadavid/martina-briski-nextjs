import { getDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import AudioPractice from "@/components/AudioPractice";
import { getSiteTheme } from "@/lib/siteThemeServer";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("audioPractice", "/practice/audio-practice");
}

export default async function AudioPracticePage() {
  const { title } = getDictionary(await getLocale()).seo.audioPractice;
  const theme = await getSiteTheme();
  return (
    <main className="relative w-full flex-1">
      <h1 className="sr-only">{title}</h1>
      <AudioPractice
        fullScreen
        src="https://pub-1144190a4cb1457da1471034790b3b55.r2.dev/audio/shavasana.mp4"
        title="Opuštanje"
        subtitle="9 min · vođena praksa"
        background={theme.green}
        accent={theme.accent}
      />
    </main>
  );
}
