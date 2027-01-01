/* Read by drizzle-kit as well as the app, so: relative imports only, and no "server-only". */
import { date, index, integer, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { statuses } from "../lib/enquiry";

export const enquiryStatus = pgEnum("enquiry_status", statuses);
export const mailState = pgEnum("mail_state", ["pending", "sent", "failed", "off"]);
export const eventKind = pgEnum("enquiry_event_kind", ["status", "note"]);

export const enquiries = pgTable("enquiries", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  pains: text("pains").array().notNull(),
  /** Dhaka date and time the visitor asked for. A request, not a booking. */
  day: date("day", { mode: "string" }),
  time: text("time"),
  status: enquiryStatus("status").notNull().default("new"),
  ownerMail: mailState("owner_mail").notNull().default("pending"),
  visitorMail: mailState("visitor_mail").notNull().default("pending"),
}, (table) => [index("enquiries_status_idx").on(table.status, table.id)]);

/** What the owner did with an enquiry: status changes and private notes. Only ever added to. */
export const enquiryEvents = pgTable("enquiry_events", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  enquiryId: integer("enquiry_id").notNull().references(() => enquiries.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  kind: eventKind("kind").notNull(),
  fromStatus: enquiryStatus("from_status"),
  toStatus: enquiryStatus("to_status"),
  note: text("note"),
}, (table) => [index("enquiry_events_enquiry_idx").on(table.enquiryId, table.id)]);

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
  hits: integer("hits").notNull(),
});

export type MailState = (typeof mailState.enumValues)[number];
export type SavedEnquiry = typeof enquiries.$inferSelect;
export type EnquiryEvent = typeof enquiryEvents.$inferSelect;
