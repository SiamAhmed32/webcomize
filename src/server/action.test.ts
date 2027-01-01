import { beforeEach, expect, it, vi } from "vitest";
import { emptyEnquiry, TRAP } from "@/lib/enquiry";

const calls = vi.hoisted(() => ({ create: vi.fn(), record: vi.fn(), allow: vi.fn(), mail: vi.fn() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": "203.0.113.5" }) }));
vi.mock("./enquiries", () => ({ createEnquiry: calls.create, recordMail: calls.record }));
vi.mock("./limit", () => ({ allow: calls.allow, clientIp: () => "203.0.113.5" }));
vi.mock("./mail", () => ({ sendEnquiryMail: calls.mail }));
const { sendEnquiry } = await import("@/app/contact/actions");

const send = (extra: Record<string, string> = {}) => {
  const form = new FormData();
  for (const [name, value] of Object.entries({ name: "Rafi", email: "rafi@example.com", message: "Orders get lost", ...extra })) form.set(name, value);
  return sendEnquiry(emptyEnquiry, form);
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  calls.create.mockResolvedValue({ id: 7 });
  calls.allow.mockResolvedValue(true);
  calls.mail.mockResolvedValue({ sent: false, owner: "off", visitor: "off" });
});

it("saves, and does not claim an email that did not go", async () => {
  expect(await send()).toMatchObject({ status: "sent", emailed: false });
  expect(calls.create).toHaveBeenCalledOnce();
  expect(calls.record).toHaveBeenCalledWith(7, "off", "off");
});
it("claims the email when it went, even if the owner's copy failed", async () => {
  calls.mail.mockResolvedValue({ sent: false, owner: "failed", visitor: "sent" });
  expect(await send()).toMatchObject({ status: "sent", emailed: true });
});
it("answers the hidden field like a success and stores nothing", async () => {
  expect(await send({ [TRAP]: "https://spam.example" })).toMatchObject({ status: "sent", emailed: false });
  expect(calls.create).not.toHaveBeenCalled();
  expect(calls.mail).not.toHaveBeenCalled();
});
it("keeps the text when saving fails, and does not say it was sent", async () => {
  calls.create.mockRejectedValue(new Error("down"));
  const state = await send();
  expect(state).toMatchObject({ status: "error", values: { message: "Orders get lost" } });
  expect(state.message).toContain("not saved");
  expect(calls.mail).not.toHaveBeenCalled();
});
it("still counts as saved when the mail state cannot be written", async () => {
  calls.record.mockRejectedValue(new Error("down"));
  expect((await send()).status).toBe("sent");
});
it("stops at the limit without storing", async () => {
  calls.allow.mockResolvedValue(false);
  expect((await send()).status).toBe("error");
  expect(calls.create).not.toHaveBeenCalled();
});
it("does not spend an attempt on a typing mistake", async () => {
  expect((await send({ email: "rafi" })).errors?.email).toBeTruthy();
  expect(calls.allow).not.toHaveBeenCalled();
});
it("asks again after an instant send, but accepts no timestamp or a fast clock", async () => {
  expect((await send({ started: String(Date.now()) })).status).toBe("error");
  expect((await send({ started: String(Date.now() + 60_000) })).status).toBe("sent");
  expect((await send()).status).toBe("sent");
});
