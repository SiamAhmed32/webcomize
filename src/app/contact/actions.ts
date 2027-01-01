"use server";

import { headers } from "next/headers";
import { checkEnquiry, dhakaDate, offeredDays, readEnquiry, TRAP, type EnquiryState } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { createEnquiry, recordMail } from "@/server/enquiries";
import { allow, clientIp } from "@/server/limit";
import { sendEnquiryMail } from "@/server/mail";
import type { SavedEnquiry } from "@/server/schema";

export async function sendEnquiry(_: EnquiryState, form: FormData): Promise<EnquiryState> {
  const now = Date.now(), values = readEnquiry(form);
  const problem = (message: string): EnquiryState => ({ status: "error", values, message });

  // Hidden field: only a bot fills it. It gets the same answer and nothing is stored.
  if (form.get(TRAP)) return { status: "sent", values, emailed: false };

  const { data, errors } = checkEnquiry(values, now);
  if (errors) return { status: "error", values, errors, days: errors.day ? offeredDays(dhakaDate(now)) : undefined };

  // Absent without JavaScript. A clock that runs ahead gives a negative number, which is let through.
  const taken = now - Number(form.get("started") || 0);
  if (taken >= 0 && taken < 2000) return problem("That was very quick, so nothing has been sent yet. Please press the button once more.");

  let saved: SavedEnquiry;
  try {
    if (!(await allow("enquiry", clientIp(await headers()), now)))
      return problem(`This was not sent. There have been several requests from your connection. Please try again in 10 minutes, or email ${site.email}.`);
    saved = await createEnquiry(data);
  } catch (error) {
    // Drizzle puts the query values in its message, so log only the cause.
    const cause = error instanceof Error && error.cause instanceof Error ? error.cause : null;
    console.error("Enquiry could not be saved.", (cause as { code?: string } | null)?.code ?? (error instanceof Error ? error.name : "unknown"));
    return problem(`Something went wrong on our side and this was not saved. Your text is still here. Please try again, or email it to ${site.email}.`);
  }

  const mail = await sendEnquiryMail(saved);
  try {
    await recordMail(saved.id, mail.owner, mail.visitor);
  } catch {
    console.error(`Enquiry ${saved.id}: mail state could not be recorded.`);
  }
  return { status: "sent", values: { ...data }, emailed: mail.visitor === "sent" };
}
