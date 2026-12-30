"use server";

import { optionalText } from "@/lib/localized";
import { readSeoFields } from "@/lib/seoFields";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";
import { prisma } from "@/lib/prisma";
import { notifyAdmin, newsletterLine } from "@/lib/adminMessage";
import { verifyTurnstile } from "@/lib/turnstile";
import { getDictionary, getLocale } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import { ALLOWED_PDF_TYPE, MAX_PDF_BYTES, MAX_PDF_MB } from "@/lib/uploads";
import { uploadToR2, deleteFromR2 } from "@/lib/r2";
import { subscribeToNewsletter } from "@/lib/newsletter";

export type EbookFormState = { error?: string };

export type EbookDownloadState = {
  error?: string;
  success?: boolean;
  pdfUrl?: string;
  pdfFilename?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function requestEbookDownload(
  ebookId: string,
  _prevState: EbookDownloadState,
  formData: FormData,
): Promise<EbookDownloadState> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).forms;
  const firstName = String(formData.get("firstName") || "").trim();
  const lastName = String(formData.get("lastName") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();

  if (!firstName) {
    return { error: t.enterFirstName };
  }
  if (!lastName) {
    return { error: t.enterLastName };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: t.invalidEmail };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: t.botCheckFailed };
  }

  const ebook = await prisma.ebook.findUnique({ where: { id: ebookId } });
  if (!ebook || !ebook.published) {
    return { error: t.contentUnavailable };
  }

  await prisma.ebookDownload.create({
    data: { ebookId, firstName, lastName, email },
  });

  const name = `${firstName} ${lastName}`;
  const newsletter = formData.get("newsletter") === "on";
  await notifyAdmin({
    name,
    email,
    topic: `Besplatni sadržaj: ${ebook.title}`,
    lines: [
      `Preuzeo/la besplatni PDF „${ebook.title}“.`,
      newsletterLine(newsletter),
    ],
  });

  // GDPR: only add to the newsletter list if the visitor ticked the opt-in
  // (previously every download was subscribed automatically).
  if (newsletter) {
    await subscribeToNewsletter(email, name);
  }

  revalidatePath("/admin/ebooks/downloads");
  revalidatePath("/admin/messages");
  revalidatePath("/admin/subscribers");

  // The English site gets the English PDF when there is one.
  const english = locale === "en" && ebook.pdfUrlEn;
  return {
    success: true,
    pdfUrl: english ? ebook.pdfUrlEn! : ebook.pdfUrl,
    pdfFilename: english
      ? (ebook.pdfFilenameEn ?? ebook.pdfFilename)
      : ebook.pdfFilename,
  };
}

async function uniqueSlug(title: string, ignoreId?: string) {
  const base = slugify(title, { lower: true, strict: true }) || "ebook";
  let slug = base;
  let counter = 1;
  while (
    await prisma.ebook.findFirst({
      where: { slug, ...(ignoreId ? { NOT: { id: ignoreId } } : {}) },
    })
  ) {
    slug = `${base}-${counter++}`;
  }
  return slug;
}

async function savePdfFile(file: File) {
  const ext = path.extname(file.name) || ".pdf";
  const filename = `${crypto.randomUUID()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  return uploadToR2(
    `pdfs/${filename}`,
    buffer,
    "application/pdf",
    `attachment; filename="${encodeURIComponent(file.name)}"`,
  );
}

/** Validates an uploaded PDF: null when none was chosen, a message when
 * it's not acceptable. */
function checkPdf(file: FormDataEntryValue | null): File | null | string {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.type !== ALLOWED_PDF_TYPE) return "Only PDF files are allowed";
  if (file.size > MAX_PDF_BYTES)
    return `PDF must be smaller than ${MAX_PDF_MB}MB`;
  return file;
}

export async function createEbook(
  _prevState: EbookFormState,
  formData: FormData,
): Promise<EbookFormState> {
  await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  if (!title) {
    return { error: "Title is required" };
  }

  const thumbnail = String(formData.get("thumbnail") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const longDescription = String(formData.get("longDescription") || "").trim();

  const file = formData.get("pdf");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Please choose a PDF file" };
  }
  if (file.type !== ALLOWED_PDF_TYPE) {
    return { error: "Only PDF files are allowed" };
  }
  if (file.size > MAX_PDF_BYTES) {
    return { error: `PDF must be smaller than ${MAX_PDF_MB}MB` };
  }

  const fileEn = checkPdf(formData.get("pdfEn"));
  if (typeof fileEn === "string") return { error: fileEn };

  const pdfUrl = await savePdfFile(file);
  const pdfUrlEn = fileEn ? await savePdfFile(fileEn) : null;
  const slug = await uniqueSlug(title);

  await prisma.ebook.create({
    data: {
      title,
      slug,
      thumbnail: thumbnail || null,
      ...readSeoFields(formData),
      description: description || null,
      longDescription: longDescription || null,
      titleEn: optionalText(formData, "titleEn"),
      descriptionEn: optionalText(formData, "descriptionEn"),
      longDescriptionEn: optionalText(formData, "longDescriptionEn"),
      pdfUrl,
      pdfFilename: file.name,
      pdfUrlEn,
      pdfFilenameEn: fileEn ? fileEn.name : null,
    },
  });

  revalidatePath("/free-content");
  revalidatePath("/admin/ebooks");
  redirect("/admin/ebooks");
}

export async function updateEbook(
  id: string,
  _prevState: EbookFormState,
  formData: FormData,
): Promise<EbookFormState> {
  await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  if (!title) {
    return { error: "Title is required" };
  }

  const thumbnail = String(formData.get("thumbnail") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const longDescription = String(formData.get("longDescription") || "").trim();

  const existing = await prisma.ebook.findUnique({ where: { id } });
  if (!existing) {
    return { error: "Book not found" };
  }
  // Checked before any upload, so a bad English file can't leave the
  // Croatian PDF replaced while the save fails.
  const fileEn = checkPdf(formData.get("pdfEn"));
  if (typeof fileEn === "string") return { error: fileEn };

  let pdfUrl = existing.pdfUrl;
  let pdfFilename = existing.pdfFilename;

  const file = formData.get("pdf");
  if (file instanceof File && file.size > 0) {
    if (file.type !== ALLOWED_PDF_TYPE) {
      return { error: "Only PDF files are allowed" };
    }
    if (file.size > MAX_PDF_BYTES) {
      return { error: `PDF must be smaller than ${MAX_PDF_MB}MB` };
    }
    const newPdfUrl = await savePdfFile(file);
    await deleteFromR2(existing.pdfUrl);
    pdfUrl = newPdfUrl;
    pdfFilename = file.name;
  }

  // English PDF: a new upload replaces it, "remove" clears it, else kept.
  let pdfUrlEn = existing.pdfUrlEn;
  let pdfFilenameEn = existing.pdfFilenameEn;
  if (fileEn) {
    pdfUrlEn = await savePdfFile(fileEn);
    pdfFilenameEn = fileEn.name;
  } else if (formData.get("pdfEnRemove") === "on") {
    pdfUrlEn = null;
    pdfFilenameEn = null;
  }
  if (existing.pdfUrlEn && existing.pdfUrlEn !== pdfUrlEn) {
    await deleteFromR2(existing.pdfUrlEn);
  }

  const slug =
    existing.title === title ? existing.slug : await uniqueSlug(title, id);

  await prisma.ebook.update({
    where: { id },
    data: {
      title,
      slug,
      thumbnail: thumbnail || null,
      ...readSeoFields(formData),
      description: description || null,
      longDescription: longDescription || null,
      titleEn: optionalText(formData, "titleEn"),
      descriptionEn: optionalText(formData, "descriptionEn"),
      longDescriptionEn: optionalText(formData, "longDescriptionEn"),
      pdfUrl,
      pdfFilename,
      pdfUrlEn,
      pdfFilenameEn,
    },
  });

  revalidatePath("/free-content");
  revalidatePath(`/free-content/${slug}`);
  revalidatePath("/admin/ebooks");
  redirect("/admin/ebooks");
}

export async function deleteEbook(id: string) {
  await requireAdmin();
  const ebook = await prisma.ebook.delete({ where: { id } });
  await deleteFromR2(ebook.pdfUrl);
  if (ebook.pdfUrlEn) await deleteFromR2(ebook.pdfUrlEn);
  revalidatePath("/free-content");
  revalidatePath("/admin/ebooks");
}

export async function deleteEbookDownload(id: string) {
  await requireAdmin();
  await prisma.ebookDownload.delete({ where: { id } });
  revalidatePath("/admin/ebooks/downloads");
}

export async function toggleEbookPublished(id: string) {
  await requireAdmin();
  const ebook = await prisma.ebook.findUnique({ where: { id } });
  if (!ebook) return;

  const updated = await prisma.ebook.update({
    where: { id },
    data: { published: !ebook.published },
  });

  revalidatePath("/free-content");
  revalidatePath(`/free-content/${updated.slug}`);
  revalidatePath("/admin/ebooks");
}
