import { prisma } from "@/lib/prisma";
import { queueNotificationEmail } from "@/lib/notifyEmail";

/** Files an entry in Admin → Messages so Martina sees every form submission
 * in one place: `topic` says where it came from (e.g. "Program: …",
 * "Događaj: …"), `lines` are the details; empty lines are dropped.
 * Also emails Martina a copy (see notifyEmail.ts).
 * Never throws — a notification hiccup must not break the form itself. */
export async function notifyAdmin({
  name,
  email,
  topic,
  lines,
}: {
  name: string;
  email: string;
  topic: string;
  lines: (string | null | undefined | false)[];
}) {
  const data = { name, email, topic, message: lines.filter(Boolean).join("\n") };
  try {
    await prisma.contactMessage.create({ data });
    queueNotificationEmail(data);
  } catch (err) {
    console.error("notifyAdmin failed", err);
  }
}

export function newsletterLine(optedIn: boolean) {
  return `Newsletter: ${optedIn ? "da, prijavljen/a" : "ne"}`;
}
