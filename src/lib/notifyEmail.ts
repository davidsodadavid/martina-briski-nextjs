import { after } from "next/server";
import nodemailer from "nodemailer";
import { SITE_URL } from "@/lib/seo";

/** Emails Martina a copy of every new Admin → Messages entry, through the
 * site's own mailbox over SMTP (Domainfactory). Configured with
 *   SMTP_HOST, SMTP_PORT (465 = SSL, 587 = STARTTLS), SMTP_USER, SMTP_PASS,
 *   NOTIFY_EMAIL_TO   (defaults to SMTP_USER),
 *   NOTIFY_EMAIL_FROM (defaults to SMTP_USER).
 * Without SMTP_HOST/USER/PASS it does nothing, so the code can ship before
 * the credentials exist. Sending happens after the response (`after`), so
 * the visitor never waits on SMTP, and a failure only logs — the message
 * itself is already saved in the database. */

type Notification = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

function config() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT) || 465;
  return {
    transport: { host, port, secure: port === 465, auth: { user, pass } },
    from: process.env.NOTIFY_EMAIL_FROM || user,
    to: process.env.NOTIFY_EMAIL_TO || user,
  };
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendNotificationEmail(n: Notification) {
  const cfg = config();
  if (!cfg) return;

  const adminUrl = `${SITE_URL}/admin/messages`;
  const topic = oneLine(n.topic);
  const name = oneLine(n.name);

  const text = [
    `${topic}`,
    "",
    `Od: ${name} <${n.email}>`,
    "",
    n.message,
    "",
    `Sve poruke: ${adminUrl}`,
    "(Odgovori na ovaj mail i odgovor ide izravno pošiljatelju.)",
  ].join("\n");

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.55;color:#2E332F;max-width:560px">
  <p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#6b746f">Nova poruka sa stranice</p>
  <h2 style="margin:0 0 16px;font-size:20px;font-weight:normal">${escapeHtml(topic)}</h2>
  <p style="margin:0 0 16px"><strong>${escapeHtml(name)}</strong> · <a href="mailto:${escapeHtml(n.email)}">${escapeHtml(n.email)}</a></p>
  <div style="white-space:pre-wrap;background:#f4f1ea;padding:14px 16px;border-radius:6px">${escapeHtml(n.message)}</div>
  <p style="margin:20px 0 0;font-size:13px;color:#6b746f">Odgovori na ovaj mail i odgovor ide izravno pošiljatelju.<br><a href="${adminUrl}">Otvori sve poruke u adminu</a></p>
</div>`;

  try {
    await nodemailer.createTransport(cfg.transport).sendMail({
      from: { name: "martina-briski.com", address: cfg.from },
      to: cfg.to,
      replyTo: { name, address: n.email },
      subject: `Nova poruka: ${topic}`,
      text,
      html,
    });
  } catch (err) {
    console.error("Notification email failed", err);
  }
}

/** Queue the email to go out after the response has been sent. */
export function queueNotificationEmail(n: Notification) {
  after(() => sendNotificationEmail(n));
}
