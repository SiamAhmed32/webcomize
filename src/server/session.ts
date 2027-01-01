import "server-only";
import { createHmac, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

const COOKIE = "wc_owner", PATH = "/admin", DAYS = 7;

export type OwnerConfig = { hash: string; secret: string };

/** scrypt:N:r:p:salt:hash. Colons, because Next expands "$" inside .env files. */
function readHash(line: string) {
  const [, n, r, p, salt, hash] = /^scrypt:(\d+):(\d+):(\d+):([\w-]{16,}):([\w-]{43,})$/.exec(line) ?? [];
  const N = Number(n);
  if (!hash || N < 16_384 || N > 1_048_576 || N & (N - 1) || Number(r) > 32 || Number(p) > 16) return null;
  return { N, r: Number(r), p: Number(p), salt: Buffer.from(salt, "base64url"), hash: Buffer.from(hash, "base64url") };
}

/** Null when the admin area is not set up. It then does not exist: every page answers 404. */
export function ownerConfig(): OwnerConfig | null {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim(), secret = process.env.SESSION_SECRET?.trim();
  if (!hash || !secret) return null;
  if (secret.length < 32 || !readHash(hash)) {
    console.error("Admin is off: SESSION_SECRET must have 32 characters or more, and ADMIN_PASSWORD_HASH must come from scripts/hash-password.mjs.");
    return null;
  }
  return { hash, secret };
}

export async function passwordMatches(password: string, line: string): Promise<boolean> {
  const stored = readHash(line);
  if (!stored || !password || password.length > 200) return false;
  const { N, r, p, salt, hash } = stored;
  const given = await new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, hash.length, { N, r, p, maxmem: 256 * N * r }, (error, key) => (error ? reject(error) : resolve(key))));
  return timingSafeEqual(given, hash);
}

// The password hash is part of the key, so a new password signs everyone out.
const sign = (expires: string, { hash, secret }: OwnerConfig) => createHmac("sha256", `${secret}|${hash}`).update(`owner:${expires}`).digest();

export function makeToken(config: OwnerConfig, now = Date.now()) {
  const expires = String(now + DAYS * 864e5);
  return `${expires}.${sign(expires, config).toString("base64url")}`;
}

export function tokenIsValid(token: string | undefined, config: OwnerConfig, now = Date.now()): boolean {
  const [, expires, signature] = /^(\d{1,15})\.([\w-]{43})$/.exec(token ?? "") ?? [];
  if (!expires) return false;
  const given = Buffer.from(signature, "base64url"), wanted = sign(expires, config);
  return given.length === wanted.length && timingSafeEqual(given, wanted) && Number(expires) > now;
}

export async function isOwner() {
  const config = ownerConfig();
  return Boolean(config && tokenIsValid((await cookies()).get(COOKIE)?.value, config));
}

/** First line of every admin page. */
export async function requireOwner() {
  if (!ownerConfig()) notFound();
  if (!(await isOwner())) redirect("/admin/login");
}

export async function startSession(config: OwnerConfig) {
  (await cookies()).set(COOKIE, makeToken(config), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: PATH, maxAge: DAYS * 86_400,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: PATH });
}
