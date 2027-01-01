import { isStatus } from "@/lib/enquiry";

/** Reads what the inbox takes from the address bar. Anything unexpected is ignored. */
export type Query = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export function readFilter(query: Query) {
  const status = one(query.status);
  return { status: isStatus(status) ? status : undefined, search: one(query.q).trim().slice(0, 100), page: Number(one(query.page)) || 1 };
}

export function filterQuery({ status, search, page }: { status?: string; search?: string; page?: number }) {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (search) params.set("q", search);
  if (page && page > 1) params.set("page", String(page));
  return params.size ? `?${params}` : "";
}

/** A row id, or 0. The upper limit is the largest number the column holds. */
export function readId(value: unknown) {
  const id = typeof value === "string" && /^\d{1,10}$/.test(value) ? Number(value) : 0;
  return id <= 2_147_483_647 ? id : 0;
}

export const when = (date: Date) =>
  date.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Dhaka" });
