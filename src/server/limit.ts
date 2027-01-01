import "server-only";
import { createHmac } from "node:crypto";
import { isIPv6 } from "node:net";
import { eq, lte, sql } from "drizzle-orm";
import { db } from "./db";
import { rateLimits } from "./schema";

/**
 * The visitor's address as seen by the nearest proxy. Earlier entries of
 * X-Forwarded-For are written by the visitor, so only the last one counts.
 */
export function clientIp(headers: Pick<Headers, "get">) {
  const forwarded = headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  return (process.env.VERCEL && headers.get("x-real-ip")?.trim()) || forwarded || "unknown";
}

/** One IPv6 customer holds a whole /64, so the last half of the address is ignored. */
function network(ip: string) {
  if (!isIPv6(ip) || /^::ffff:[\d.]+$/i.test(ip)) return ip.replace(/^::ffff:/i, "");
  const [head, tail] = ip.toLowerCase().split("%")[0].split("::");
  const left = head ? head.split(":") : [], right = tail ? tail.split(":") : [];
  const parts = tail === undefined ? left : [...left, ...Array<string>(Math.max(0, 8 - left.length - right.length)).fill("0"), ...right];
  return parts.slice(0, 4).map((part) => part.replace(/^0+(?=.)/, "")).join(":");
}

export type Bucket = "enquiry" | "login";

/** The salt is made of secrets every instance already shares and the database does not hold. */
export function limitKey(bucket: Bucket, ip: string) {
  const salt = `${process.env.SESSION_SECRET ?? ""}|${process.env.DATABASE_URL ?? ""}`;
  return `${bucket}:${createHmac("sha256", salt).update(network(ip)).digest("base64url")}`;
}

const MAX = 5, WINDOW = 10 * 60_000;

/** Counts one attempt and says whether it is allowed: 5 in 10 minutes for each address. */
export async function allow(bucket: Bucket, ip: string, now = Date.now()): Promise<boolean> {
  const startedAt = new Date(now), expired = new Date(now - WINDOW);
  const over = sql`${rateLimits.startedAt} <= ${expired.toISOString()}::timestamptz`;
  // One statement, so two requests at the same moment cannot both read the old count.
  const [{ hits }] = await db().insert(rateLimits).values({ key: limitKey(bucket, ip), startedAt, hits: 1 })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        hits: sql`case when ${over} then 1 else ${rateLimits.hits} + 1 end`,
        startedAt: sql`case when ${over} then excluded.started_at else ${rateLimits.startedAt} end`,
      },
    })
    .returning({ hits: rateLimits.hits });
  if (hits === 1) await db().delete(rateLimits).where(lte(rateLimits.startedAt, expired));
  return hits <= MAX;
}

export async function forget(bucket: Bucket, ip: string) {
  await db().delete(rateLimits).where(eq(rateLimits.key, limitKey(bucket, ip)));
}
