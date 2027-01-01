import "server-only";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { oneLine, slotLabel } from "@/lib/enquiry";
import { site } from "@/lib/site";
import type { MailState, SavedEnquiry } from "./schema";

function settings() {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass, MAIL_FROM: from, MAIL_TO: to } = process.env;
  if (!host || !from || !to) {
    if (host || from || to) console.error("Mail is off: SMTP_HOST, MAIL_FROM and MAIL_TO must all be set.");
    return null;
  }
  const port = Number(process.env.SMTP_PORT) || 587;
  return { host, port, from, to, auth: user ? { user, pass: pass ?? "" } : undefined };
}

export const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function ownerMail(e: SavedEnquiry, from: string, to: string): SendMailOptions {
  const name = oneLine(e.name).slice(0, 120);
  const facts = [
    ["Name", e.name], ["Email", e.email], ["It is mostly", e.pains.join(", ")], ["A bad day", e.message], ["Asked to talk", slotLabel(e.day, e.time)],
  ].filter(([, value]) => value);
  // Without these two the inbox answers 404, so do not link to it.
  const link = process.env.ADMIN_PASSWORD_HASH && process.env.SESSION_SECRET ? `${site.url}/admin/${e.id}` : "";
  return {
    from, to,
    replyTo: { name, address: e.email },
    subject: `New enquiry from ${name}`,
    text: `${facts.map(([label, value]) => `${label}: ${value}`).join("\n\n")}\n\nReply to this email to answer them.${link && `\nInbox: ${link}`}`,
    html: `<table cellpadding="8" style="font:16px/1.5 sans-serif;border-collapse:collapse">${facts
      .map(([label, value]) => `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`)
      .join("")}</table><p style="font:16px/1.5 sans-serif">Reply to this email to answer them.${link && ` <a href="${escapeHtml(link)}">Open the inbox</a>`}</p>`,
  };
}

/**
 * Anyone can type anyone's address into the form, so this never repeats the
 * name or message. Otherwise the form could be used to send spam to strangers.
 */
export function visitorMail(e: SavedEnquiry, from: string): SendMailOptions {
  const slot = slotLabel(e.day, e.time);
  const lines = [
    "Hello,",
    `Your request to ${site.name} has been saved. We will read it and reply to this address.`,
    slot && `You asked to talk: ${slot}. This is a request. It is not booked until we confirm it with you.`,
    `Want to add something? Reply to this email or write to ${site.email}.`,
    "If you did not write to us, someone may have typed your address by mistake. You can ignore this email.",
    site.name,
  ].filter(Boolean);
  return {
    from, to: { name: "", address: e.email }, replyTo: site.email,
    subject: `We have your request, ${site.name}`,
    headers: { "Auto-Submitted": "auto-generated" },
    text: lines.join("\n\n"),
    html: lines.map((line) => `<p style="font:16px/1.5 sans-serif">${escapeHtml(line)}</p>`).join(""),
  };
}

export type MailResult = { sent: boolean; owner: MailState; visitor: MailState };

/** Never throws. `sent` is true only when both emails were accepted by the mail server. */
export async function sendEnquiryMail(enquiry: SavedEnquiry): Promise<MailResult> {
  const mail = settings();
  if (!mail) return { sent: false, owner: "off", visitor: "off" };
  const { host, port, auth, from, to } = mail;
  const deliver = async (who: string, message: () => SendMailOptions): Promise<MailState> => {
    try {
      const transport = nodemailer.createTransport({
        host, port, auth, secure: port === 465, requireTLS: Boolean(auth) && port !== 465,
        connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10_000,
      });
      await transport.sendMail(message());
      return "sent";
    } catch (error) {
      // The error text can hold addresses, so only its code is logged.
      console.error(`Enquiry ${enquiry.id}: ${who} email failed (${(error as { code?: string }).code ?? "unknown"}).`);
      return "failed";
    }
  };
  const [owner, visitor] = await Promise.all([
    deliver("owner", () => ownerMail(enquiry, from, to)),
    deliver("visitor", () => visitorMail(enquiry, from)),
  ]);
  return { sent: owner === "sent" && visitor === "sent", owner, visitor };
}
