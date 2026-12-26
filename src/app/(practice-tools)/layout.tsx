import SiteHeader from "@/components/SiteHeader";
import { prisma } from "@/lib/prisma";
import { programName } from "@/lib/program";
import { getSiteThemeStyle } from "@/lib/siteThemeServer";
import { getLocale, getDictionary } from "@/lib/i18n";
import { LocaleProvider } from "@/components/LocaleProvider";

// Reads programs from the database — render per-request so `next build`
// needs no live DB.
export const dynamic = "force-dynamic";

export default async function PracticeToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [programs, locale, themeStyle] = await Promise.all([
    prisma.program.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: { name: true, nameEn: true, slug: true },
    }),
    getLocale(),
    getSiteThemeStyle(),
  ]);
  const dict = await getDictionary(locale);

  return (
    <div
      className="flex min-h-screen w-full flex-1 flex-col bg-[var(--nav-bg)]"
      style={themeStyle}
    >
      <LocaleProvider locale={locale} dict={dict}>
        <SiteHeader
          programs={programs.map((p) => ({ slug: p.slug, name: programName(p, locale) }))}
        />
        {children}
      </LocaleProvider>
    </div>
  );
}
