// Rules for the store demo (/demo): what a visitor may type, their colours and their share link.
// Used by the page and the API.

export const BRAND_MAX = 28;

export type BrandStyle = "elegant" | "modern";
export interface BrandDesign {
  /** What the visitor typed, cleaned. Empty until they type something. */
  name: string;
  /** Always "#rrggbb" */
  color: string;
  style: BrandStyle;
}

export const BRAND_COLORS = [
  { id: "forest", label: "Forest green", hex: "#2f5d46" },
  { id: "pink", label: "Pink", hex: "#c2447a" },
  { id: "plum", label: "Plum", hex: "#6b2d5c" },
  { id: "cocoa", label: "Cocoa", hex: "#6f4631" },
  { id: "ocean", label: "Ocean blue", hex: "#1f5673" },
  { id: "gold", label: "Gold", hex: "#d4a72c" },
] as const;

export const DEFAULT_DESIGN: BrandDesign = { name: "", color: BRAND_COLORS[0].hex, style: "elegant" };

/**
 * Names come from links anyone can write, so keep only what a business name needs.
 * A dot must be followed by a space ("Dr. Skin"), so a name can't show as a web address.
 */
export const cleanBrand = (value: unknown) =>
  (typeof value === "string" ? value : "")
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N} &'’+.-]/gu, " ")
    .replace(/\.(?=\S)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, BRAND_MAX)
    .trim();

/** Accepts "pink", "c2447a" or "#C2447A". */
export function parseColor(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().toLowerCase();
  const preset = BRAND_COLORS.find((c) => c.id === text);
  if (preset) return preset.hex;
  const hex = text.replace(/^#/, "");
  return /^[0-9a-f]{6}$/.test(hex) ? `#${hex}` : null;
}

export const parseDesign = (query: URLSearchParams): BrandDesign => ({
  name: cleanBrand(query.get("name")),
  color: parseColor(query.get("color")) ?? DEFAULT_DESIGN.color,
  style: query.get("style") === "modern" ? "modern" : "elegant",
});

/** Short link to a design: /demo?name=Tola+Skin&color=pink */
export function designPath({ name, color, style }: BrandDesign) {
  const query = new URLSearchParams();
  if (name) query.set("name", name);
  if (color !== DEFAULT_DESIGN.color) query.set("color", BRAND_COLORS.find((c) => c.hex === color)?.id ?? color.slice(1));
  if (style !== DEFAULT_DESIGN.style) query.set("style", style);
  const text = query.toString();
  return text ? `/demo?${text}` : "/demo";
}

export function whatsappMessage({ name }: BrandDesign, link: string) {
  const who = name ? `I want this store for ${name}` : "I want a store like this";
  return `Hi Christian, I tried your store demo. ${who}.\n\nMy design: ${link}`;
}

// ---------- Colour ----------

type Rgb = [number, number, number];
const toRgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (rgb: Rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const mix = (from: string, to: string, amount: number) => {
  const target = toRgb(to);
  return toHex(toRgb(from).map((v, i) => v + (target[i]! - v) * amount) as Rgb);
};

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio: 4.5 or more is readable at any size. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** Builds a readable palette from any colour, even pale yellow or black. */
export function brandPalette(color: string) {
  const dark = "#000000";
  const onBrand = contrast("#ffffff", color) >= 4.5 ? "#ffffff" : dark;
  const tint = mix("#ffffff", color, 0.1);
  let text = color;
  while (contrast(text, tint) < 4.5) text = mix(text, dark, 0.15);
  return { brand: color, onBrand, tint, text };
}
