// Shared protection for the public forms (contact, store demo).
import type { H3Event } from "h3";

export const RATE_WINDOW_MS = 10 * 60 * 1000;

export const fail = (statusCode: number, statusMessage: string) => createError({ statusCode, statusMessage });
export const tooMany = () => fail(429, "Too many messages, please try again later");

/** Reads a JSON body, but only from this site's own pages and only up to a size limit. */
export async function readPublicForm(event: H3Event, maxBytes: number): Promise<Record<string, unknown>> {
  const origin = getHeader(event, "origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== getRequestHost(event))) throw fail(403, "Forbidden");
  if (!getHeader(event, "content-type")?.includes("application/json")) throw fail(415, "Unsupported content type");

  const raw = (await readRawBody(event)) ?? "";
  if (raw.length > maxBytes) throw fail(413, "Message too long");
  try {
    return Object(JSON.parse(raw));
  } catch {
    throw fail(400, "Invalid request");
  }
}

/** Cloudflare sets this header itself, so visitors can't fake it. */
export const visitorIp = (event: H3Event) => getHeader(event, "cf-connecting-ip") ?? "unknown";

export async function visitorHash(event: H3Event) {
  const secret = useRuntimeConfig(event).ipHashSecret;
  return secret ? hashIp(visitorIp(event), secret) : null;
}

/** Runs one step; logs a failure and carries on, so one broken service can't lose the message. */
export async function attempt<T>(step: string, run: () => Promise<T>): Promise<T | null> {
  try {
    return await run();
  } catch (error) {
    console.error(`${step} failed:`, error);
    return null;
  }
}
