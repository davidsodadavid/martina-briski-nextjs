/** Admin → Messages groups entries by where they came from. The type is
 * derived from the topic prefix the server actions write (see
 * src/lib/adminMessage.ts callers), so no extra column is needed and old
 * messages are classified too. */
export const MESSAGE_TYPES = [
  { key: "contact", label: "Contact", badge: "bg-sky-100 text-sky-800" },
  { key: "program", label: "Programs", badge: "bg-violet-100 text-violet-800" },
  { key: "about", label: "About PDF", badge: "bg-amber-100 text-amber-800" },
  { key: "free", label: "Free content", badge: "bg-emerald-100 text-emerald-800" },
  { key: "event", label: "Events", badge: "bg-rose-100 text-rose-800" },
  { key: "order", label: "Orders", badge: "bg-orange-100 text-orange-800" },
  { key: "newsletter", label: "Newsletter", badge: "bg-lime-100 text-lime-800" },
] as const;

export type MessageType = (typeof MESSAGE_TYPES)[number]["key"];

const PREFIXES: [string, MessageType][] = [
  ["Program: ", "program"],
  ["O meni: PDF", "about"],
  ["Besplatni sadržaj: ", "free"],
  ["Događaj: ", "event"],
  ["Narudžba: ", "order"],
  ["Newsletter", "newsletter"],
];

export type ParsedMessage = {
  type: MessageType;
  /** Badge text, e.g. "Program PDF", "Event", "Contact". */
  kind: string;
  /** What it's about: program/event/product name, or the contact topic. */
  subject: string;
  /** Message body without the trailing "Newsletter: …" line. */
  body: string;
  /** null = the form had no newsletter question (old messages). */
  newsletter: boolean | null;
  /** Automatic notification (download, signup) vs. a written message. */
  automatic: boolean;
};

export function parseMessage(topic: string, message: string): ParsedMessage {
  const match = PREFIXES.find(([prefix]) => topic.startsWith(prefix));
  const type: MessageType = match?.[1] ?? "contact";
  const subject = match ? topic.slice(match[0].length).trim() : topic;

  const nl = message.match(/\n*Newsletter: (da|ne)[^\n]*\s*$/);
  const body = (nl ? message.slice(0, nl.index) : message).trim();
  const newsletter = nl ? nl[1] === "da" : type === "newsletter" ? true : null;

  const isDownload = /^Preuzeo\/la /.test(body);
  const kind =
    type === "program"
      ? isDownload
        ? "Program PDF"
        : "Program inquiry"
      : type === "contact"
        ? "Contact"
        : MESSAGE_TYPES.find((t) => t.key === type)!.label.replace(/s$/, "");

  return {
    type,
    kind,
    subject,
    body,
    newsletter,
    automatic: isDownload || type === "newsletter",
  };
}
