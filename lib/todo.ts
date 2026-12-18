// Placeholders: "TODO" (or null) means "not filled in yet".
// They show up while developing so they're easy to spot, and stay hidden on the live site.
export const SHOW_TODOS = process.env.NODE_ENV !== "production";

export const isTodo = (v: unknown) => v == null || v === "" || v === "TODO";
