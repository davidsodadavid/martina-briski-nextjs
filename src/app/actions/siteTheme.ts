"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { THEME_COLORS, normalizeHex } from "@/lib/siteTheme";
import { SITE_THEME_ID } from "@/lib/siteThemeServer";

export type SiteThemeFormState = { error?: string; success?: boolean };

export async function saveSiteTheme(
  _prev: SiteThemeFormState,
  formData: FormData
): Promise<SiteThemeFormState> {
  await requireAdmin();

  const reset = formData.get("intent") === "reset";
  const data: Record<string, string | null> = {};
  for (const c of THEME_COLORS) {
    if (reset) {
      data[c.key] = null; // empty = the original colours from the code
      continue;
    }
    const raw = String(formData.get(c.key) || "").trim();
    const hex = raw ? normalizeHex(raw) : null;
    if (raw && !hex) return { error: `${c.label}: "${raw}" is not a colour like #5f6d6a.` };
    // Store only real changes; the default stays "empty" so future
    // default tweaks in code still apply.
    data[c.key] = hex && hex !== c.default ? hex : null;
  }

  await prisma.siteTheme.upsert({
    where: { id: SITE_THEME_ID },
    create: { id: SITE_THEME_ID, ...data },
    update: data,
  });

  revalidatePath("/", "layout");
  return { success: true };
}
