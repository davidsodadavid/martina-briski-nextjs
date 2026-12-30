"use server";

import path from "path";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { optionalHtml, optionalText, readEnglishFields } from "@/lib/localized";
import { B2B_SETTINGS_ID, readB2bCards } from "@/lib/b2b";
import { ALLOWED_PDF_TYPE, MAX_PDF_BYTES, MAX_PDF_MB } from "@/lib/uploads";
import { uploadToR2, deleteFromR2 } from "@/lib/r2";

export type B2bSettingsFormState = { error?: string; success?: boolean };

/** Uploads the Book PDF; served inline so "Open the Book" shows it in the
 * browser instead of downloading it. */
async function saveBookFile(file: File) {
  const ext = path.extname(file.name) || ".pdf";
  const buffer = Buffer.from(await file.arrayBuffer());
  return uploadToR2(
    `pdfs/b2b-${crypto.randomUUID()}${ext}`,
    buffer,
    "application/pdf",
    `inline; filename="${encodeURIComponent(file.name)}"`,
  );
}

function validatePdf(file: FormDataEntryValue | null): File | null | string {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.type !== ALLOWED_PDF_TYPE) return "Only PDF files are allowed";
  if (file.size > MAX_PDF_BYTES)
    return `PDF must be smaller than ${MAX_PDF_MB}MB`;
  return file;
}

export async function saveB2bSettings(
  _prevState: B2bSettingsFormState,
  formData: FormData,
): Promise<B2bSettingsFormState> {
  await requireAdmin();

  const existing = await prisma.b2bSettings.findUnique({
    where: { id: B2B_SETTINGS_ID },
  });

  // Book PDFs (Croatian and optional English): a new upload replaces the
  // old file, the "remove" checkbox clears it, otherwise it's kept.
  const books = {
    hr: {
      url: existing?.bookUrl ?? null,
      name: existing?.bookFilename ?? null,
    },
    en: {
      url: existing?.bookUrlEn ?? null,
      name: existing?.bookFilenameEn ?? null,
    },
  };
  const toDelete: string[] = [];
  for (const lang of ["hr", "en"] as const) {
    const field = lang === "hr" ? "book" : "bookEn";
    const file = validatePdf(formData.get(field));
    if (typeof file === "string") return { error: file };
    const old = books[lang].url;
    if (file) {
      books[lang] = { url: await saveBookFile(file), name: file.name };
      if (old) toDelete.push(old);
    } else if (formData.get(`${field}Remove`) === "on") {
      books[lang] = { url: null, name: null };
      if (old) toDelete.push(old);
    }
  }

  const textFields = [
    "label",
    "title",
    "intro",
    "bookButton",
    "talkButton",
    "offersTitle",
    "stepsTitle",
    "ctaTitle",
    "ctaText",
  ] as const;

  const data = {
    heroImage: optionalText(formData, "heroImage"),
    ...(Object.fromEntries(
      textFields.map((f) => [f, optionalText(formData, f)]),
    ) as Record<(typeof textFields)[number], string | null>),
    ...readEnglishFields(formData, [...textFields]),
    body: optionalHtml(formData, "body"),
    bodyEn: optionalHtml(formData, "bodyEn"),
    offers: readB2bCards(formData, "offer"),
    steps: readB2bCards(formData, "step"),
    bookUrl: books.hr.url,
    bookFilename: books.hr.name,
    bookUrlEn: books.en.url,
    bookFilenameEn: books.en.name,
  };

  await prisma.b2bSettings.upsert({
    where: { id: B2B_SETTINGS_ID },
    create: { id: B2B_SETTINGS_ID, ...data },
    update: data,
  });
  // Only after the new state is saved, so a failed save never leaves the
  // page pointing at a deleted file.
  await Promise.all(toDelete.map((url) => deleteFromR2(url)));

  revalidatePath("/admin/b2b");
  revalidatePath("/b2b");
  return { success: true };
}
