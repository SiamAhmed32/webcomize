import { describe, expect, it } from "vitest";
import { checkEnquiry, dhakaDate, offeredDays, readEnquiry, slotLabel, slotStart } from "./enquiry";

const now = Date.parse("2027-01-01T06:00:00Z"); // Friday noon in Dhaka
const good = { name: "Rafi", email: "rafi@example.com", message: "", pains: [], day: "", time: "" };

describe("days", () => {
  it("changes date at midnight in Dhaka, which is 18:00 UTC", () => {
    expect(dhakaDate(Date.parse("2027-01-07T17:59:59Z"))).toBe("2027-01-07");
    expect(dhakaDate(Date.parse("2027-01-07T18:00:00Z"))).toBe("2027-01-08");
  });
  it("offers the next five days from Sunday to Thursday, never today", () => {
    expect(offeredDays("2027-01-01")).toEqual(["2027-01-03", "2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07"]);
    expect(offeredDays("2027-01-06")).toEqual(["2027-01-07", "2027-01-10", "2027-01-11", "2027-01-12", "2027-01-13"]);
  });
  it("refuses a day once it has started in Dhaka", () => {
    const values = { ...good, day: "2027-01-07", time: "10:00" };
    expect(checkEnquiry(values, Date.parse("2027-01-06T17:59:59Z")).errors).toBeUndefined();
    expect(checkEnquiry(values, Date.parse("2027-01-06T18:00:00Z")).errors?.day).toBeTruthy();
  });
  it("reads the slot as Dhaka time", () => {
    expect(slotStart("2027-01-03", "10:00").toISOString()).toBe("2027-01-03T04:00:00.000Z");
    expect(slotLabel("2027-01-03", "15:00")).toBe("Sunday 3 January at 3:00 pm, Dhaka time (GMT+6)");
    expect(slotLabel(null, null)).toBe("");
  });
});

describe("validation", () => {
  it("needs only a name and an email", () => expect(checkEnquiry(good, now).data).toEqual(good));
  it("says what is wrong with each field", () => {
    const { errors } = checkEnquiry({ ...good, name: "  ", email: "rafi@", message: "x".repeat(5001) }, now);
    expect(Object.keys(errors!).sort()).toEqual(["email", "message", "name"]);
  });
  it.each([["a weekend", "2027-01-02", "10:00"], ["too far ahead", "2027-01-10", "10:00"], ["not a date", "soon", "10:00"], ["an odd time", "2027-01-03", "03:00"]])(
    "refuses %s", (_, day, time) => expect(checkEnquiry({ ...good, day, time }, now).errors).toBeTruthy());
  it("refuses a problem that is not in the list", () => expect(checkEnquiry({ ...good, pains: ["<b>"] }, now).errors?.pains).toBeTruthy());
  it("refuses two addresses or a line break in the email", () => {
    for (const email of ["a@example.com,b@example.com", "a@example.com\nBcc: b@example.com"]) expect(checkEnquiry({ ...good, email }, now).errors?.email).toBeTruthy();
  });
  it("cleans control characters and keeps Bangla and line breaks", () => {
    const { data } = checkEnquiry({ ...good, name: "Rafi\r\nBcc: x", message: "অর্ডার\u0000\nহারিয়ে যায়" }, now);
    expect(data).toMatchObject({ name: "Rafi Bcc: x", message: "অর্ডার\nহারিয়ে যায়" });
  });
  it("ignores files sent in place of text", () => {
    const form = new FormData();
    form.set("name", new Blob(["x"]));
    form.append("pain", "Spreadsheets");
    form.append("pain", "Spreadsheets");
    expect(readEnquiry(form)).toMatchObject({ name: "", pains: ["Spreadsheets"] });
  });
});
