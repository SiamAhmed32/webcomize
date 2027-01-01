import "server-only";
import { and, asc, count, desc, eq, exists, ilike, or } from "drizzle-orm";
import { statuses, type Enquiry, type Status } from "@/lib/enquiry";
import { db } from "./db";
import { enquiries, enquiryEvents, type MailState } from "./schema";

export async function createEnquiry(enquiry: Enquiry) {
  const [saved] = await db().insert(enquiries).values({ ...enquiry, day: enquiry.day || null, time: enquiry.time || null }).returning();
  return saved;
}

export async function recordMail(id: number, ownerMail: MailState, visitorMail: MailState) {
  await db().update(enquiries).set({ ownerMail, visitorMail }).where(eq(enquiries.id, id));
}

export type Filter = { status?: Status; search?: string };

function matches(search = "") {
  const term = search.replace(/\p{Cc}/gu, " ").trim().slice(0, 100);
  if (!term) return undefined;
  const like = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
  return or(
    ilike(enquiries.name, like), ilike(enquiries.email, like), ilike(enquiries.message, like),
    exists(db().select({ id: enquiryEvents.id }).from(enquiryEvents).where(and(eq(enquiryEvents.enquiryId, enquiries.id), ilike(enquiryEvents.note, like)))),
  );
}

const PAGE_SIZE = 20;

export async function listEnquiries({ status, search, page = 1 }: Filter & { page?: number }) {
  const found = matches(search);
  const grouped = await db().select({ status: enquiries.status, n: count() }).from(enquiries).where(found).groupBy(enquiries.status);
  const counts = Object.fromEntries(statuses.map((name) => [name, grouped.find((row) => row.status === name)?.n ?? 0])) as Record<Status, number>;
  const all = grouped.reduce((sum, row) => sum + row.n, 0);

  const pages = Math.max(1, Math.ceil((status ? counts[status] : all) / PAGE_SIZE));
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), pages);
  const items = await db().select().from(enquiries).where(and(found, status && eq(enquiries.status, status)))
    .orderBy(desc(enquiries.id)).limit(PAGE_SIZE).offset((current - 1) * PAGE_SIZE);
  return { items, counts, all, page: current, pages };
}

/** Everything that matches, newest first, with its notes. Used for the CSV export. */
export async function exportEnquiries({ status, search }: Filter) {
  const items = await db().select().from(enquiries).where(and(matches(search), status && eq(enquiries.status, status))).orderBy(desc(enquiries.id));
  const written = await db().select({ id: enquiryEvents.enquiryId, note: enquiryEvents.note }).from(enquiryEvents)
    .where(eq(enquiryEvents.kind, "note")).orderBy(asc(enquiryEvents.id));
  const notes = new Map<number, string[]>();
  for (const { id, note } of written) notes.set(id, [...(notes.get(id) ?? []), note ?? ""]);
  return items.map((item) => ({ ...item, notes: notes.get(item.id) ?? [] }));
}

export async function getEnquiry(id: number) {
  const [enquiry] = await db().select().from(enquiries).where(eq(enquiries.id, id));
  if (!enquiry) return null;
  const events = await db().select().from(enquiryEvents).where(eq(enquiryEvents.enquiryId, id)).orderBy(desc(enquiryEvents.id));
  return { ...enquiry, events };
}

/** Removes an enquiry and its history for good. False when there is no such enquiry. */
export async function deleteEnquiry(id: number) {
  return (await db().delete(enquiries).where(eq(enquiries.id, id)).returning({ id: enquiries.id })).length > 0;
}

/** Sets the status, adds a note if there is one, and writes both to the history. False when there is no such enquiry. */
export function updateEnquiry(id: number, { status, note }: { status: Status; note: string }) {
  return db().transaction(async (tx) => {
    const [before] = await tx.select({ status: enquiries.status }).from(enquiries).where(eq(enquiries.id, id)).for("update");
    if (!before) return false;
    if (before.status !== status) await tx.insert(enquiryEvents).values({ enquiryId: id, kind: "status", fromStatus: before.status, toStatus: status });
    if (note) await tx.insert(enquiryEvents).values({ enquiryId: id, kind: "note", note });
    await tx.update(enquiries).set({ status, updatedAt: new Date() }).where(eq(enquiries.id, id));
    return true;
  });
}
