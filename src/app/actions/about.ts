"use server";

import { optionalText } from "@/lib/localized";
import { readStepTexts } from "@/lib/stepTexts";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ABOUT_ID, ABOUT_STEP_COUNT, type AboutStep } from "@/lib/about";
import { deleteFromR2 } from "@/lib/r2";

export type AboutFormState = { error?: string; success?: boolean };

function readSteps(formData: FormData): AboutStep[] {
  return Array.from({ length: ABOUT_STEP_COUNT }, (_, i) => ({
    ...readStepTexts(formData, `step-${i}`),
    image: String(formData.get(`step-${i}-image`) || "").trim(),
  }));
}

export async function saveAbout(
  _prevState: AboutFormState,
  formData: FormData,
): Promise<AboutFormState> {
  await requireAdmin();

  const name = String(formData.get("name") || "").trim();
  if (!name) {
    return { error: "Name is required" };
  }

  const steps = readSteps(formData);
  if (steps.some((s) => !s.title)) {
    return { error: "Every step needs a title" };
  }

  const thumbnail = String(formData.get("thumbnail") || "").trim();
  const pdfUrl = String(formData.get("pdfUrl") || "").trim();
  const pdfFilename = String(formData.get("pdfFilename") || "").trim();

  // English PDF is only a link to a file; never deleted here, since the
  // same file may also be the Croatian PDF or in the PDF library.
  const pdfUrlEn = optionalText(formData, "pdfUrlEn");
  const pdfFilenameEn = pdfUrlEn
    ? optionalText(formData, "pdfFilenameEn")
    : null;

  const existing = await prisma.about.findUnique({ where: { id: ABOUT_ID } });
  if (existing?.pdfUrl && existing.pdfUrl !== pdfUrl) {
    await deleteFromR2(existing.pdfUrl);
  }

  await prisma.about.upsert({
    where: { id: ABOUT_ID },
    create: {
      id: ABOUT_ID,
      name,
      nameEn: optionalText(formData, "nameEn"),
      thumbnail: thumbnail || null,
      steps,
      pdfUrl: pdfUrl || null,
      pdfFilename: pdfFilename || null,
      pdfUrlEn,
      pdfFilenameEn,
    },
    update: {
      name,
      nameEn: optionalText(formData, "nameEn"),
      thumbnail: thumbnail || null,
      steps,
      pdfUrl: pdfUrl || null,
      pdfFilename: pdfFilename || null,
      pdfUrlEn,
      pdfFilenameEn,
    },
  });

  revalidatePath("/admin/about");
  revalidatePath("/about");
  return { success: true };
}
