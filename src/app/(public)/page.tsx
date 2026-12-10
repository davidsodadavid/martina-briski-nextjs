import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo";
import BreathingCircle from "@/components/BreathingCircle";
import HomePracticeCta from "@/components/HomePracticeCta";
import HomeCursor from "@/components/HomeCursor";

export function generateMetadata(): Promise<Metadata> {
  return staticPageMetadata("home", "/", { absoluteTitle: true });
}

export default function HomePage() {
  return (
    <main className="relative w-full flex-1">
      {/* The homepage is purely visual; this heading is for search engines
          and screen readers only. */}
      <h1 className="sr-only">
        Martina Briški — Ashtanga joga, rad s dahom i mentorski programi
      </h1>
      <HomeCursor className="absolute inset-0">
        <BreathingCircle
          inhaleSeconds={4}
          exhaleSeconds={4}
          showLabel={false}
          sizeScale={1.5}
          phaseFontSize={16}
          phaseFade
          holdSeconds={3}
          restSeconds={3}
          mobileAlign="top"
        />
      </HomeCursor>
      <HomePracticeCta />
    </main>
  );
}
