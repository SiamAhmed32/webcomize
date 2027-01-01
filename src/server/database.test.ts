import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { closeDb, db } from "./db";
import { createEnquiry, deleteEnquiry, exportEnquiries, getEnquiry, listEnquiries, recordMail, updateEnquiry } from "./enquiries";
import { allow, forget } from "./limit";
import { rateLimits } from "./schema";

const url = process.env.TEST_DATABASE_URL;
// Every run empties the tables, so refuse anything that does not call itself a test database.
if (url && !new URL(url).pathname.endsWith("_test")) throw new Error("TEST_DATABASE_URL must name a database ending in _test.");

const sample = { name: "Rafi", email: "rafi@example.com", message: "Orders get lost", pains: ["Spreadsheets" as const], day: "2027-01-03", time: "10:00" };

describe.skipIf(!url)("database", () => {
  beforeAll(async () => {
    process.env.DATABASE_URL = url;
    await migrate(db(), { migrationsFolder: "drizzle" });
  });
  beforeEach(() => db().execute(sql`truncate enquiries, enquiry_events, rate_limits restart identity`));
  afterAll(closeDb);

  it("saves an enquiry and gives it back", async () => {
    const { id } = await createEnquiry(sample);
    await recordMail(id, "sent", "failed");
    expect(await getEnquiry(id)).toMatchObject({ ...sample, status: "new", ownerMail: "sent", visitorMail: "failed", events: [] });
    expect(await getEnquiry((await createEnquiry({ ...sample, day: "", time: "" })).id)).toMatchObject({ day: null, time: null });
    expect(await getEnquiry(999)).toBeNull();
  });

  it("stores SQL as plain text", async () => {
    const name = "'); DROP TABLE enquiries; --";
    const { id } = await createEnquiry({ ...sample, name });
    expect((await getEnquiry(id))?.name).toBe(name);
    expect((await listEnquiries({ search: "' OR 1=1 --" })).items).toHaveLength(0);
    expect((await listEnquiries({ search: name })).items).toHaveLength(1);
  });

  it("writes status changes and notes to the history", async () => {
    const { id } = await createEnquiry(sample);
    expect(await updateEnquiry(id, { status: "replied", note: "Called them" })).toBe(true);
    expect(await updateEnquiry(id, { status: "replied", note: "" })).toBe(true);
    const saved = await getEnquiry(id);
    expect(saved?.status).toBe("replied");
    expect(saved?.events.map(({ kind, fromStatus, toStatus, note }) => [kind, fromStatus, toStatus, note])).toEqual([
      ["note", null, null, "Called them"], ["status", "new", "replied", null],
    ]);
    expect(await updateEnquiry(999, { status: "closed", note: "x" })).toBe(false);
  });

  it("deletes one enquiry with its history and leaves the rest", async () => {
    const { id } = await createEnquiry(sample), other = await createEnquiry(sample);
    await updateEnquiry(id, { status: "closed", note: "Asked us to delete it" });
    expect(await deleteEnquiry(id)).toBe(true);
    expect(await getEnquiry(id)).toBeNull();
    expect(await getEnquiry(other.id)).not.toBeNull();
    expect((await db().execute(sql`select 1 from enquiry_events`)).rowCount).toBe(0);
    expect(await deleteEnquiry(id)).toBe(false);
  });

  it("filters, counts, searches and pages", async () => {
    for (let i = 0; i < 23; i++) await createEnquiry({ ...sample, name: `Person ${i}`, message: i === 5 ? "100% of it" : "" });
    await updateEnquiry(1, { status: "closed", note: "Met at the fair" });
    const first = await listEnquiries({});
    expect(first).toMatchObject({ all: 23, page: 1, pages: 2, counts: { new: 22, replied: 0, booked: 0, closed: 1 } });
    expect(first.items[0].name).toBe("Person 22");
    expect((await listEnquiries({ page: 99 })).items).toHaveLength(3);
    expect((await listEnquiries({ status: "closed" })).items.map((item) => item.id)).toEqual([1]);
    expect((await listEnquiries({ search: "%" })).items.map((item) => item.name)).toEqual(["Person 5"]);
    expect((await listEnquiries({ search: "THE FAIR" })).items.map((item) => item.id)).toEqual([1]);
    expect(await exportEnquiries({ status: "closed" })).toMatchObject([{ id: 1, notes: ["Met at the fair"] }]);
  });

  it("allows five in ten minutes, also when they arrive together", async () => {
    const now = Date.now(), ip = "203.0.113.5";
    const answers = await Promise.all(Array.from({ length: 12 }, () => allow("enquiry", ip, now)));
    expect(answers.filter(Boolean)).toHaveLength(5);
    expect(await allow("enquiry", "203.0.113.6", now)).toBe(true);
    expect(await allow("login", ip, now)).toBe(true);
    expect(await allow("enquiry", ip, now + 599_000)).toBe(false);
    expect(await allow("enquiry", ip, now + 601_000)).toBe(true);
    expect(JSON.stringify(await db().select().from(rateLimits))).not.toContain("203.0.113");
    await forget("login", ip);
  });
});
