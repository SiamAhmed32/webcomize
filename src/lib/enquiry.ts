import { z } from "zod";

/* Shared by the form and the server. Nothing here may import server code. */

export const pains = ["Too many messages", "Spreadsheets", "An old website", "Orders and stock", "Software nobody likes", "Something else"] as const;

export const slots: [time: string, label: string][] = [["10:00", "10:00 am"], ["12:00", "12:00 pm"], ["15:00", "3:00 pm"], ["16:30", "4:30 pm"]];

export const statuses = ["new", "replied", "booked", "closed"] as const;
export type Status = (typeof statuses)[number];
export const isStatus = (value: unknown): value is Status => statuses.includes(value as Status);

export const limits = { name: 100, email: 254, message: 5000, note: 5000 };

/** Name of the hidden trap field. Unusual on purpose, so browsers do not autofill it for a real person. */
export const TRAP = "wc_leave_empty";

export type EnquiryValues = { name: string; email: string; message: string; pains: string[]; day: string; time: string };
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;
export type EnquiryState = {
  status: "idle" | "error" | "sent";
  values: EnquiryValues;
  errors?: EnquiryErrors;
  /** General problem, shown above the button. */
  message?: string;
  /** The days the server offers, sent back when the chosen day was refused. */
  days?: string[];
  /** True only when the mail server accepted the confirmation. */
  emailed?: boolean;
};

export const emptyEnquiry: EnquiryState = { status: "idle", values: { name: "", email: "", message: "", pains: [], day: "", time: "" } };

/* Dhaka is GMT+6 all year. The working week is Sunday to Thursday. */

/** The date in Dhaka at a given moment, as YYYY-MM-DD. */
export const dhakaDate = (now: number) => new Date(now + 6 * 36e5).toISOString().slice(0, 10);

/** The next five working days after `today` (a Dhaka date). */
export function offeredDays(today: string): string[] {
  const start = Date.parse(`${today}T00:00:00Z`), days: string[] = [];
  for (let i = 1; days.length < 5; i++) {
    const day = new Date(start + i * 864e5);
    if (day.getUTCDay() < 5) days.push(day.toISOString().slice(0, 10));
  }
  return days;
}

export const slotStart = (day: string, time: string) => new Date(`${day}T${time}:00+06:00`);

export const dayLabel = (day: string, long = false) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: long ? "long" : "short", day: "numeric", month: long ? "long" : "short", timeZone: "UTC" });

/** "Sunday 4 January at 10:00 am, Dhaka time (GMT+6)", or an empty string when nothing was picked. */
export function slotLabel(day: string | null, time: string | null) {
  const at = slots.find(([value]) => value === time)?.[1];
  if (!day && !at) return "";
  return `${day ? dayLabel(day, true) : "Any day"} at ${at ?? "any time"}, Dhaka time (GMT+6)`;
}

export function readEnquiry(form: FormData): EnquiryValues {
  const text = (name: string) => { const value = form.get(name); return typeof value === "string" ? value.replace(/\r\n?/g, "\n") : ""; };
  return {
    name: text("name"), email: text("email"), message: text("message"), day: text("day"), time: text("time"),
    pains: [...new Set(form.getAll("pain").filter((value) => typeof value === "string"))],
  };
}

/** Drops control characters (PostgreSQL refuses some of them) but keeps line breaks and tabs. */
export const cleanText = (value: string) => value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim();
export const oneLine = (value: string) => value.replace(/[\s\p{Cc}]+/gu, " ").trim();

export const enquirySchema = (now: number) => {
  const days = offeredDays(dhakaDate(now));
  return z.object({
    name: z.string().transform(oneLine).pipe(z.string().min(1, "Please add your name.").max(limits.name, `Please keep your name under ${limits.name} characters.`)),
    email: z.string().trim().pipe(z.email("Please check the email address, so we can reply.").max(limits.email, "Please check the email address, so we can reply.")),
    message: z.string().transform(cleanText)
      .pipe(z.string().max(limits.message, `That is longer than ${limits.message} characters. Please shorten it, or email it to us instead.`)),
    pains: z.array(z.enum(pains, "Please pick from the list.")),
    day: z.string().refine((value) => !value || days.includes(value), "That day is no longer offered. Please pick another."),
    time: z.string().refine((value) => !value || slots.some(([slot]) => slot === value), "Please pick one of the times shown."),
  });
};

export type Enquiry = z.output<ReturnType<typeof enquirySchema>>;

export function checkEnquiry(values: EnquiryValues, now: number): { data: Enquiry; errors?: undefined } | { data?: undefined; errors: EnquiryErrors } {
  const result = enquirySchema(now).safeParse(values);
  if (result.success) return { data: result.data };
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) errors[issue.path[0] as keyof EnquiryValues] ??= issue.message;
  return { errors };
}
