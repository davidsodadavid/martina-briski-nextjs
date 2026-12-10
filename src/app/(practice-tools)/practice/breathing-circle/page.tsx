import { getDictionary, getLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import BreathingCircle from "@/components/BreathingCircle";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("breathingCircle", "/practice/breathing-circle");
}

export default async function BreathingCirclePage() {
  const { title } = getDictionary(await getLocale()).seo.breathingCircle;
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
      />
    </main>
  );
}
