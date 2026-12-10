import { prisma } from "@/lib/prisma";

/** Files an entry in Admin → Messages so Martina sees every form submission
 * in one place: `topic` says where it came from (e.g. "Program: …",
 * "Događaj: …"), `lines` are the details; empty lines are dropped.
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
  try {
    await prisma.contactMessage.create({
      data: {
        name,
        email,
        topic,
        message: lines.filter(Boolean).join("\n"),
      },
    });
  } catch (err) {
    console.error("notifyAdmin failed", err);
  }
}

export function newsletterLine(optedIn: boolean) {
  return `Newsletter: ${optedIn ? "da, prijavljen/a" : "ne"}`;
}
