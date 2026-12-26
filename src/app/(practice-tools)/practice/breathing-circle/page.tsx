import { getDefaultDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import BreathingCircle from "@/components/BreathingCircle";
import { getSiteTheme } from "@/lib/siteThemeServer";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("breathingCircle", "/practice/breathing-circle");
}

export default async function BreathingCirclePage() {
  const { title } = getDefaultDictionary(await getLocale()).seo.breathingCircle;
  const theme = await getSiteTheme();
  return (
    <main className="relative w-full flex-1">
      <h1 className="sr-only">{title}</h1>
      <BreathingCircle
        inhaleSeconds={4}
        exhaleSeconds={4}
        showLabel
        labelRevealDelayMs={5000}
        sizeScale={1.5}
        phaseFontSize={16}
        phaseFade
        holdSeconds={3}
        restSeconds={3}
        showIntro={false}
        background={theme.green}
        ink={theme.light}
        accent={theme.accent}
      />
    </main>
  );
}
