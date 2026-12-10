import Link from "next/link";
import { prisma } from "@/lib/prisma";
import DeleteContactMessageButton from "@/components/DeleteContactMessageButton";
import CopyableEmail from "@/components/CopyableEmail";
import {
  MESSAGE_TYPES,
  parseMessage,
  type MessageType,
} from "@/lib/messageTypes";

const TIME_ZONE = "Europe/Zagreb";
const PAGE_SIZE = 10;

function dayKey(date: Date) {
  return date.toLocaleDateString("en-CA", { timeZone: TIME_ZONE }); // YYYY-MM-DD
}

function dayLabel(date: Date) {
  const key = dayKey(date);
  const now = new Date();
  if (key === dayKey(now)) return "Today";
  if (key === dayKey(new Date(now.getTime() - 86_400_000))) return "Yesterday";
  return date.toLocaleDateString("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function time(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Renders "Telefon: 091…" style detail lines with the label emphasised. */
function Body({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-0.5 text-neutral-700">
      {text.split("\n").map((line, i) => {
        const m = line.match(/^(Telefon|Adresa|Količina|Poruka): (.*)$/);
        if (m) {
          return (
            <div key={i}>
              <span className="text-neutral-500">{m[1]}:</span> {m[2]}
            </div>
          );
        }
        return (
          <div key={i} className="whitespace-pre-wrap">
            {line || " "}
          </div>
        );
      })}
    </div>
  );
}

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string; show?: string }>;
}) {
  const { type: typeParam, q: qParam, show: showParam } = await searchParams;
  const show = Math.max(PAGE_SIZE, parseInt(showParam ?? "", 10) || PAGE_SIZE);
  const activeType = MESSAGE_TYPES.some((t) => t.key === typeParam)
    ? (typeParam as MessageType)
    : null;
  const q = (qParam ?? "").trim();

  const all = (
    await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } })
  ).map((msg) => ({ ...msg, parsed: parseMessage(msg.topic, msg.message) }));

  const counts = Object.fromEntries(
    MESSAGE_TYPES.map((t) => [t.key, all.filter((m) => m.parsed.type === t.key).length])
  ) as Record<MessageType, number>;

  const needle = q.toLowerCase();
  const matching = all.filter(
    (m) =>
      (!activeType || m.parsed.type === activeType) &&
      (!needle ||
        [m.name, m.email, m.topic, m.message].some((s) =>
          s.toLowerCase().includes(needle)
        ))
  );

  const messages = matching.slice(0, show);
  const remaining = matching.length - messages.length;

  // Group by calendar day (Zagreb time), keeping newest first.
  const groups: { label: string; items: typeof messages }[] = [];
  for (const msg of messages) {
    const label = dayLabel(msg.createdAt);
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(msg);
    else groups.push({ label, items: [msg] });
  }

  const href = (type: MessageType | null) => {
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (q) params.set("q", q);
    const s = params.toString();
    return s ? `/admin/messages?${s}` : "/admin/messages";
  };

  const tabClass = (active: boolean) =>
    `rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
      active
        ? "bg-[var(--brand-yellow)] text-[var(--brand-text)]"
        : "bg-white/10 text-white/85 hover:bg-white/20"
    }`;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-xl font-semibold text-white">
          Messages{" "}
          <span className="text-base font-normal text-white/60">({all.length})</span>
        </h1>
        <form action="/admin/messages" className="flex gap-2">
          {activeType && <input type="hidden" name="type" value={activeType} />}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search name, email, text…"
            className="w-64 rounded-md border border-white/20 bg-white/95 px-3 py-1.5 text-sm focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-white/15 px-3 py-1.5 text-sm text-white hover:bg-white/25"
          >
            Search
          </button>
        </form>
      </div>

      <nav className="mb-6 flex flex-wrap gap-2">
        <Link href={href(null)} className={tabClass(!activeType)}>
          All {all.length}
        </Link>
        {MESSAGE_TYPES.map((t) => (
          <Link key={t.key} href={href(t.key)} className={tabClass(activeType === t.key)}>
            {t.label} {counts[t.key]}
          </Link>
        ))}
      </nav>

      {q && (
        <p className="mb-4 text-sm text-white/80">
          {matching.length} result{matching.length === 1 ? "" : "s"} for “{q}” ·{" "}
          <Link
            href={activeType ? `/admin/messages?type=${activeType}` : "/admin/messages"}
            className="underline"
          >
            clear search
          </Link>
        </p>
      )}

      {messages.length === 0 ? (
        <p className="text-neutral-200">No messages.</p>
      ) : (
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <section key={group.label}>
              <h2 className="mb-2 text-xs font-medium tracking-[0.14em] text-white/60 uppercase">
                {group.label}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((msg) => {
                  const p = msg.parsed;
                  const typeMeta = MESSAGE_TYPES.find((t) => t.key === p.type)!;
                  const related =
                    p.type === "order"
                      ? { href: "/admin/orders", label: "Open orders" }
                      : p.type === "event"
                        ? { href: "/admin/participants", label: "Open participants" }
                        : p.type === "free"
                          ? { href: "/admin/ebooks/downloads", label: "All downloads" }
                          : null;
                  return (
                    <li
                      key={msg.id}
                      className="rounded-md border border-neutral-200 bg-[var(--color-stone)] p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-xs font-medium ${typeMeta.badge}`}
                          >
                            {p.kind}
                          </span>
                          {p.subject && p.type !== "newsletter" && (
                            <span className="font-medium text-neutral-900">
                              {p.subject}
                            </span>
                          )}
                          {p.newsletter && (
                            <span className="rounded border border-lime-600/40 px-1.5 py-0.5 text-[11px] text-lime-800">
                              Newsletter ✓
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 text-xs text-neutral-500">
                          {time(msg.createdAt)}
                        </span>
                      </div>

                      <div className="mt-2 text-sm">
                        <span className="font-medium">{msg.name}</span> ·{" "}
                        <CopyableEmail email={msg.email} />
                      </div>

                      {p.body && !(p.automatic && p.type === "newsletter") && (
                        <div
                          className={`mt-2 text-sm ${
                            p.automatic ? "text-neutral-500" : ""
                          }`}
                        >
                          <Body text={p.body} />
                        </div>
                      )}

                      <div className="mt-3 flex items-center gap-4 text-sm">
                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(
                            `Re: ${msg.topic}`
                          )}`}
                          className="font-medium text-[var(--nav-bg)] hover:underline"
                        >
                          Reply
                        </a>
                        {related && (
                          <Link
                            href={related.href}
                            className="text-neutral-600 hover:underline"
                          >
                            {related.label}
                          </Link>
                        )}
                        <span className="ml-auto">
                          <DeleteContactMessageButton id={msg.id} />
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          {remaining > 0 && (
            <Link
              href={(() => {
                const params = new URLSearchParams();
                if (activeType) params.set("type", activeType);
                if (q) params.set("q", q);
                params.set("show", String(show + PAGE_SIZE));
                return `/admin/messages?${params}`;
              })()}
              scroll={false}
              className="self-center rounded-md bg-white/15 px-5 py-2 text-sm font-medium text-white hover:bg-white/25"
            >
              Load more ({remaining} remaining)
            </Link>
          )}
        </div>
      )}
    </>
  );
}
