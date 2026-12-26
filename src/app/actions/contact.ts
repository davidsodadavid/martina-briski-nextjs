"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { newsletterLine } from "@/lib/adminMessage";
import { queueNotificationEmail } from "@/lib/notifyEmail";
import { getDictionary, getDefaultDictionary, getLocale } from "@/lib/i18n";
import { subscribeToNewsletter } from "@/lib/newsletter";
import { requireAdmin } from "@/lib/auth";
import { verifyTurnstile } from "@/lib/turnstile";

export type ContactFormState = { error?: string; success?: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const t = (await getDictionary(await getLocale())).forms;
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const topic = String(formData.get("topic") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name) {
    return { error: t.enterName };
  }
  if (!EMAIL_RE.test(email)) {
    return { error: t.invalidEmail };
  }
  if (!message) {
    return { error: t.enterMessage };
  }
  if (!(await verifyTurnstile(formData.get("cf-turnstile-response")))) {
    return { error: t.botCheckFailed };
  }

  // Came from a program's "Javi se" button: the topic is the program's name,
  // looked up here rather than trusting text sent by the browser.
  const programSlug = String(formData.get("program") || "").trim();
  const program = programSlug
    ? await prisma.program.findFirst({
        where: { slug: programSlug, published: true },
        select: { name: true },
      })
    : null;

  const newsletter = formData.get("newsletter") === "on";
  // Only accept the dropdown's own topics, so the stored topic (and the
  // notification email subject) can't be arbitrary text.
  const topics: readonly string[] = getDefaultDictionary("hr").forms.contact.topics.map(
    (t) => t.value
  );
  const data = {
    name,
    email,
    topic: program
      ? `Program: ${program.name}`
      : topics.includes(topic)
        ? topic
        : "Opće pitanje",
    message: `${message}\n\n${newsletterLine(newsletter)}`,
  };
  await prisma.contactMessage.create({ data });
  queueNotificationEmail(data);

  // GDPR: only add to the newsletter list if the visitor ticked the opt-in.
  if (newsletter) {
    await subscribeToNewsletter(email, name);
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/subscribers");

  return { success: true };
}

export async function deleteContactMessage(id: string) {
  await requireAdmin();
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
