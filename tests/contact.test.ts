import { describe, expect, it } from "vitest";
import { contactSchema } from "#shared/schemas/contact";
import { contactEmail } from "../server/utils/contactEmail";
import { isRateLimited } from "../server/utils/rateLimit";

const valid = {
  name: "Ada",
  lastName: "Obi",
  email: "ada@example.com",
  phone: "+234 801 234 5678",
  message: "I need an online store.",
};

describe("contactSchema", () => {
  it("accepts a normal message", () => {
    expect(contactSchema.parse(valid)).toEqual(valid);
  });

  it.each([
    ["name", "   "],
    ["email", "ada@example"],
    ["email", "ada@example.com?bcc=x@y.com"],
    ["phone", "call me"],
    ["message", "hi"],
    ["message", "x".repeat(5001)],
  ])("rejects a bad %s: %s", (key, value) => {
    expect(contactSchema.safeParse({ ...valid, [key]: value }).success).toBe(false);
  });

  it("strips line breaks so names can't inject email headers", () => {
    expect(contactSchema.parse({ ...valid, name: "Ada\r\nBcc: x@y.com" }).name).toBe("Ada Bcc: x@y.com");
  });
});

describe("contactEmail", () => {
  it("escapes visitor text in the HTML", () => {
    const { html } = contactEmail({ ...valid, message: "<img src=x onerror=alert(1)>" });
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });

  it("turns a local phone number into a WhatsApp link", () => {
    expect(contactEmail({ ...valid, phone: "08012345678" }).html).toContain("https://wa.me/2348012345678");
  });
});

describe("isRateLimited", () => {
  it("blocks after the limit, then allows again once the window passes", () => {
    const hit = (now: number) => isRateLimited("ip-1", 2, 1000, now);
    expect([hit(0), hit(1), hit(2)]).toEqual([false, false, true]);
    expect(hit(2000)).toBe(false);
  });
});
