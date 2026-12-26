import { describe, expect, it } from "vitest";
import { demoRequestSchema } from "#shared/schemas/demo";
import { BRAND_MAX, brandPalette, cleanBrand, contrast, designPath, parseDesign, whatsappMessage } from "#shared/utils/brand";
import { demoEmail } from "../server/utils/demoEmail";

const read = (path: string) => parseDesign(new URL(path, "https://x.test").searchParams);

describe("cleanBrand", () => {
  it.each([
    ["  Tola   Skin ", "Tola Skin"],
    ["Ṣadé & Co.", "Ṣadé & Co."],
    ["Mama's 2-in-1", "Mama's 2-in-1"],
    ["<script>alert(1)</script>", "script alert 1 script"],
    ["win at evil.com/x", "win at evil com x"],
    ["a\r\nBcc: b", "a Bcc b"],
    [null, ""],
  ])("%j becomes %j", (input, output) => expect(cleanBrand(input)).toBe(output));

  it("limits the length", () => expect(cleanBrand("x".repeat(100))).toHaveLength(BRAND_MAX));
});

describe("design links", () => {
  it.each([
    { name: "Tola Skin", color: "#c2447a", style: "elegant" },
    { name: "Ṣadé & Co", color: "#123abc", style: "modern" },
    { name: "", color: "#2f5d46", style: "elegant" },
  ] as const)("survive a round trip: %j", (design) => expect(read(designPath(design))).toEqual(design));

  it("stay short", () => {
    expect(designPath({ name: "Tola Skin", color: "#c2447a", style: "elegant" })).toBe("/demo?name=Tola+Skin&color=pink");
  });

  it("ignore bad values", () => {
    expect(read("/demo?color=url(x)&style=<b>")).toEqual({ name: "", color: "#2f5d46", style: "elegant" });
  });
});

describe("brandPalette", () => {
  it.each(["#ffffff", "#000000", "#ffff00", "#ff7a00", "#777777", "#d4a72c", "#00ff88", "#c2447a"])("%s stays readable", (color) => {
    const p = brandPalette(color);
    expect(contrast(p.onBrand, p.brand)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(p.text, p.tint)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("demo requests", () => {
  it("rejects a missing name, colour or style", () => {
    const good = { name: "Tola Skin", color: "#c2447a", style: "elegant" };
    expect(demoRequestSchema.safeParse(good).success).toBe(true);
    for (const bad of [{ name: "<>" }, { color: "red;x" }, { style: "x" }]) {
      expect(demoRequestSchema.safeParse({ ...good, ...bad }).success).toBe(false);
    }
  });

  it("writes safe messages", () => {
    const design = { name: "Mama's & Co", color: "#c2447a", style: "elegant" } as const;
    expect(demoEmail(design, "https://x.test/demo?a=1&b=2").html).toContain("Mama&#39;s &amp; Co");
    expect(whatsappMessage(design, "L")).toContain("I want this store for Mama's & Co.");
  });
});
