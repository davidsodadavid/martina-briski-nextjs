import { prisma } from "@/lib/prisma";
import { addMailerliteSubscriber } from "@/lib/mailerlite";

/** Splits a single "Ime" field ("Ana Marija Horvat") into first name and
 * the rest as last name. */
function splitName(fullName: string) {
  const [firstName = "", ...rest] = fullName.trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
}

/** Opt-in from the newsletter checkbox on the contact, order and event forms:
 * saves the subscriber on the site's list and adds them to MailerLite (the
 * Newsletter group, which sends the welcome email). Only call this when the
 * visitor ticked the checkbox. Never throws — a newsletter hiccup must not
 * break the form submission itself. */
export async function subscribeToNewsletter(email: string, fullName: string) {
  const { firstName, lastName } = splitName(fullName);

  try {
    await prisma.subscriber.create({
      data: { email, firstName: firstName || null, lastName: lastName || null },
    });
  } catch {
    // Already on the list — that's fine.
  }

  await addMailerliteSubscriber(
    email,
    firstName ? { firstName, lastName } : undefined
  );
}
