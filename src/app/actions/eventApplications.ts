"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { notifyAdmin, newsletterLine } from "@/lib/adminMessage";
import { verifyTurnstile } from "@/lib/turnstile";
import { getDictionary, getLocale } from "@/lib/i18n";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { requireAdmin } from "@/lib/auth";

export type ApplyState = { error?: string; success?: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function applyToEvent(
  eventId: string,
  _prevState: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  const t = (await getDictionary(await getLocale())).forms;
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name) {
    return { error: t.enterName };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: t.invalidEmail };
  }
  if (!phone) {
    return { error: t.enterPhone };
  }
  if (!message) {
    return { error: t.enterMessage };
  }

  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: t.botCheckFailed };
  }

  const event = await prisma.event.findUnique({ where: { id: eventId } });
  if (!event || !event.published) {
    return { error: t.eventUnavailable };
  }

  await prisma.eventApplication.create({
    data: {
      eventId,
      name,
      email,
      phone,
      message,
    },
  });

  const newsletter = formData.get("newsletter") === "on";
  await notifyAdmin({
    name,
    email,
    topic: `Događaj: ${event.title}`,
    lines: [
      "Nova prijava na događaj.",
      `Telefon: ${phone}`,
      `Poruka: ${message}`,
      newsletterLine(newsletter),
    ],
  });

  // GDPR: only add to the newsletter list if the visitor ticked the opt-in.
  if (newsletter) {
    await subscribeToNewsletter(email, name);
  }

  revalidatePath(`/admin/events/${eventId}/edit`);
  revalidatePath("/admin/messages");
  revalidatePath("/admin/participants");
  revalidatePath("/admin/subscribers");

  return { success: true };
}

export async function deleteEventApplication(id: string) {
  await requireAdmin();
  const application = await prisma.eventApplication.delete({ where: { id } });
  revalidatePath(`/admin/events/${application.eventId}/edit`);
  revalidatePath("/admin/participants");
}
