import { randomBytes, scryptSync } from "node:crypto";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { afterEach, describe, expect, it, vi } from "vitest";
import { toCsv } from "./csv";
import { clientIp, limitKey } from "./limit";
import { escapeHtml, ownerMail, sendEnquiryMail, visitorMail } from "./mail";
import type { SavedEnquiry } from "./schema";
import { makeToken, ownerConfig, passwordMatches, tokenIsValid } from "./session";

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

const enquiry: SavedEnquiry = {
  id: 1, createdAt: new Date(), updatedAt: new Date(), name: "Rafi\r\nBcc: victim@example.com", email: "rafi@example.com",
  message: `<img src=x onerror="alert('1')">`, pains: ["Spreadsheets"], day: "2027-01-03", time: "10:00", status: "new", ownerMail: "pending", visitorMail: "pending",
};
const raw = async (message: SendMailOptions) => {
  const info = await nodemailer.createTransport({ streamTransport: true, buffer: true }).sendMail(message);
  return { text: String((info as unknown as { message: Buffer }).message), to: info.envelope.to };
};

describe("mail", () => {
  it("escapes what the visitor typed", () => {
    expect(escapeHtml(`<a href="x">'&`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
    const { html } = ownerMail(enquiry, "site@example.com", "owner@example.com");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });
  it("cannot be given extra headers or receivers", async () => {
    const { text, to } = await raw(ownerMail(enquiry, "site@example.com", "owner@example.com"));
    expect(to).toEqual(["owner@example.com"]);
    expect(text.split("\r\n\r\n")[0]).not.toMatch(/^bcc:/im);
    expect(text).toMatch(/^Reply-To: .*<rafi@example\.com>/m);
  });
  it("never repeats the visitor's own words to the address they typed", async () => {
    const { text, to } = await raw(visitorMail(enquiry, "site@example.com"));
    expect(to).toEqual(["rafi@example.com"]);
    expect(text).not.toMatch(/Bcc|onerror|Rafi/);
    expect(text).toContain("not booked");
  });
  it("says so when mail is not set up, or fails", async () => {
    vi.stubEnv("SMTP_HOST", "");
    vi.stubEnv("MAIL_FROM", "");
    vi.stubEnv("MAIL_TO", "");
    expect(await sendEnquiryMail(enquiry)).toEqual({ sent: false, owner: "off", visitor: "off" });
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("SMTP_HOST", "127.0.0.1");
    vi.stubEnv("SMTP_PORT", "1");
    vi.stubEnv("MAIL_FROM", "site@example.com");
    vi.stubEnv("MAIL_TO", "owner@example.com");
    expect(await sendEnquiryMail(enquiry)).toEqual({ sent: false, owner: "failed", visitor: "failed" });
  });
});

describe("session", () => {
  const salt = randomBytes(16);
  const hash = `scrypt:16384:8:1:${salt.toString("base64url")}:${scryptSync("correct horse battery", salt, 32, { N: 16384, r: 8, p: 1 }).toString("base64url")}`;
  const config = { hash, secret: "s".repeat(32) }, now = 1_800_000_000_000, token = makeToken(config, now), days = 864e5;

  it("accepts its own token until it expires", () => {
    expect(tokenIsValid(token, config, now)).toBe(true);
    expect(tokenIsValid(token, config, now + 7 * days - 1)).toBe(true);
    expect(tokenIsValid(token, config, now + 7 * days)).toBe(false);
  });
  it("refuses a changed token", () => {
    const [expires, signature] = token.split(".");
    for (const bad of [undefined, "", "x", `${Number(expires) + days}.${signature}`, `${expires}.${"A".repeat(43)}`, `${expires}.`, `${token}x`]) expect(tokenIsValid(bad, config, now)).toBe(false);
  });
  it("ends when the secret or the password changes", () => {
    expect(tokenIsValid(token, { ...config, secret: "t".repeat(32) }, now)).toBe(false);
    expect(tokenIsValid(token, { ...config, hash: `${hash}A` }, now)).toBe(false);
  });
  it("checks the password", async () => {
    expect(await passwordMatches("correct horse battery", hash)).toBe(true);
    expect(await passwordMatches("correct horse batterY", hash)).toBe(false);
    expect(await passwordMatches("", hash)).toBe(false);
  });
  it("is off unless both settings are present and sound", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const set = (password: string, secret: string) => { vi.stubEnv("ADMIN_PASSWORD_HASH", password); vi.stubEnv("SESSION_SECRET", secret); return ownerConfig(); };
    expect(set(hash, "")).toBeNull();
    expect(set("", config.secret)).toBeNull();
    expect(set(hash, "short")).toBeNull();
    expect(set("plain password", config.secret)).toBeNull();
    expect(set(hash, config.secret)).toEqual(config);
  });
});

describe("addresses", () => {
  it("trusts only the entry the nearest proxy added", () =>
    expect(clientIp(new Headers({ "x-forwarded-for": "1.1.1.1, 203.0.113.5" }))).toBe("203.0.113.5"));
  it("keeps no readable address and treats one IPv6 network as one visitor", () => {
    expect(limitKey("login", "203.0.113.5")).not.toContain("203");
    expect(limitKey("login", "2001:db8::1")).toBe(limitKey("login", "2001:db8:0:0:ffff::2"));
    expect(limitKey("login", "2001:db8:0:1::1")).not.toBe(limitKey("login", "2001:db8::1"));
    expect(limitKey("login", "::ffff:203.0.113.5")).toBe(limitKey("login", "203.0.113.5"));
  });
});

describe("csv", () => {
  it("turns formulas into text and quotes the rest", () => {
    expect(toCsv([['=HYPERLINK("http://x")', "+1", "-1", "@a", "  =1", "\t=1", 'say "hi", ok', "a@b.com"]]))
      .toBe(`\uFEFF"'=HYPERLINK(""http://x"")","'+1","'-1","'@a","'  =1","'\t=1","say ""hi"", ok","a@b.com"\r\n`);
  });
});
