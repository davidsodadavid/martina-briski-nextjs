import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { prisma } from "@/lib/prisma";
import { programName } from "@/lib/program";
import { getSiteThemeStyle } from "@/lib/siteThemeServer";
import { getLocale, getDictionary } from "@/lib/i18n";
import { LocaleProvider } from "@/components/LocaleProvider";
import HideOnRoutes from "@/components/HideOnRoutes";
import { CONTACT_SETTINGS_ID } from "@/lib/contactSettings";
import { JsonLd, siteGraph } from "@/lib/structuredData";

// All public pages read from the database — render them per-request so new
// content shows up without a rebuild (and `next build` needs no live DB).
export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [programs, locale, contactSettings, themeStyle] = await Promise.all([
    prisma.program.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: { name: true, nameEn: true, slug: true },
    }),
    getLocale(),
    prisma.contactSettings.findUnique({
      where: { id: CONTACT_SETTINGS_ID },
      select: { email: true, mapAddress: true },
    }),
    getSiteThemeStyle(),
  ]);
  const dict = await getDictionary(locale);

  return (
    <div
      id="top"
      className="flex min-h-screen w-full flex-1 flex-col bg-[var(--nav-bg)]"
      style={themeStyle}
    >
      <JsonLd
        data={siteGraph({
          email: contactSettings?.email,
          studioAddress: contactSettings?.mapAddress,
        })}
      />
      <LocaleProvider locale={locale} dict={dict}>
        <SiteHeader
          programs={programs.map((p) => ({ slug: p.slug, name: programName(p, locale) }))}
        />
        {children}
        <HideOnRoutes routes={["/", "/practice", "/contact"]}>
          <SiteFooter dict={dict} />
        </HideOnRoutes>
      </LocaleProvider>
    </div>
  );
}
