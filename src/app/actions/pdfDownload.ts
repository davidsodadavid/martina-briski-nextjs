"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notifyAdmin, newsletterLine } from "@/lib/adminMessage";
import { getDictionary, getLocale } from "@/lib/i18n";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { verifyTurnstile } from "@/lib/turnstile";
import { ABOUT_ID } from "@/lib/about";

export type PdfDownloadState = {
  error?: string;
  success?: boolean;
  pdfUrl?: string;
  pdfFilename?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type PdfSource = { kind: "program"; id: string } | { kind: "about" };

/** Looks up the PDF behind a gated download button and how to label the
 * resulting Admin → Messages entry. Null if it's gone/unpublished. */
async function findPdf(source: PdfSource) {
  if (source.kind === "program") {
    const program = await prisma.program.findUnique({ where: { id: source.id } });
    if (!program || !program.published || !program.pdfUrl) return null;
    return {
      pdfUrl: program.pdfUrl,
      pdfFilename: program.pdfFilename,
      showFilename: true,
      topic: `Program: ${program.name}`,
      what: `PDF vodič programa „${program.name}“`,
    };
  }
  const about = await prisma.about.findUnique({ where: { id: ABOUT_ID } });
  if (!about?.pdfUrl) return null;
  return {
    pdfUrl: about.pdfUrl,
    pdfFilename: about.pdfFilename,
    // The About PDF's stored filename is a UUID — meaningless in a message.
    showFilename: false,
    topic: "O meni: PDF",
    what: "PDF sa stranice O meni",
  };
}

/** Gated PDF download (program guide, About page PDF): the visitor leaves
 * their name and email, which lands in Admin → Messages, and only then gets
 * the PDF link. Newsletter only if they opted in. */
export async function requestPdfDownload(
  source: PdfSource,
  _prevState: PdfDownloadState,
  formData: FormData
): Promise<PdfDownloadState> {
  const t = (await getDictionary(await getLocale())).forms;
  const firstName = String(formData.get("firstName") || "").trim();
  const lastName = String(formData.get("lastName") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const newsletter = formData.get("newsletter") === "on";

  if (!firstName) return { error: t.enterFirstName };
  if (!lastName) return { error: t.enterLastName };
  if (!EMAIL_RE.test(email)) return { error: t.invalidEmail };
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: t.botCheckFailed };
  }

  const pdf = await findPdf(source);
  if (!pdf) return { error: t.contentUnavailable };

  const name = `${firstName} ${lastName}`;
  await notifyAdmin({
    name,
    email,
    topic: pdf.topic,
    lines: [
      `Preuzeo/la ${pdf.what}${pdf.showFilename && pdf.pdfFilename ? ` (${pdf.pdfFilename})` : ""}.`,
      newsletterLine(newsletter),
    ],
  });

  // GDPR: only add to the newsletter list if the visitor ticked the opt-in.
  if (newsletter) {
    await subscribeToNewsletter(email, name);
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/subscribers");

  return {
    success: true,
    pdfUrl: pdf.pdfUrl,
    pdfFilename: pdf.pdfFilename ?? undefined,
  };
}
