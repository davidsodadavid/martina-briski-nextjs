import { getDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import BreathTimer from "@/components/BreathTimer";
import { getSiteTheme } from "@/lib/siteThemeServer";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("breathTimer", "/practice/breath-timer");
}

export default async function BreathTimerPage() {
  const { title } = getDictionary(await getLocale()).seo.breathTimer;
  const theme = await getSiteTheme();
  return (
    <main className="relative w-full flex-1">
      <h1 className="sr-only">{title}</h1>
      <BreathTimer
        duration={60}
        fillTo={theme.green}
        pulseColor={theme.accent}
        label="plank"
        nextHref="/practice"
      />
    </main>
  );
}
