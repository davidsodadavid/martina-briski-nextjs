import { prisma } from "@/lib/prisma";
import { resolveTheme, themeStyle } from "@/lib/siteTheme";

export const SITE_THEME_ID = "default";

export async function getSiteTheme() {
  return resolveTheme(
    await prisma.siteTheme.findUnique({ where: { id: SITE_THEME_ID } })
  );
}

/** `style` for the public layouts' wrapper div. */
export async function getSiteThemeStyle() {
  return themeStyle(await getSiteTheme());
}
