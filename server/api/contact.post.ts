// Contact form: validates input, filters bots, limits repeat messages, saves the lead in Neon,
// then emails me through Resend. The visitor sees an error only if BOTH saving and emailing fail.
import { PERSON } from "#shared/data/site";
import { contactSchema } from "#shared/schemas/contact";
import type { ContactMessage } from "#shared/schemas/contact";
import type { H3Event } from "h3";
import { countRecentLeads, markLeadEmailed, saveLead } from "../services/leads";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = 5; // messages per IP...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

const fail = (statusCode: number, statusMessage: string) => createError({ statusCode, statusMessage });
const tooMany = () => fail(429, "Too many messages, please try again later");

/** Runs one step; logs a failure and carries on, so one broken service can't lose the message. */
async function attempt<T>(step: string, run: () => Promise<T>): Promise<T | null> {
  try {
    return await run();
  } catch (error) {
    console.error(`Contact form: ${step} failed:`, error);
    return null;
  }
}

async function notify(event: H3Event, message: ContactMessage) {
  const { resendApiKey, resendFrom, contactEmail: to } = useRuntimeConfig(event);
  if (!resendApiKey) throw new Error("NUXT_RESEND_API_KEY is not set");
  await sendEmail(resendApiKey, {
    ...contactEmail(message),
    from: resendFrom,
    to: to || PERSON.email,
    // Hitting Reply in my inbox goes straight to the visitor
    replyTo: `${`${message.name} ${message.lastName}`.replace(/[<>"\\,;]/g, "")} <${message.email}>`,
  });
  return true;
}

export default defineEventHandler(async (event) => {
  // Only accept posts from this site's own pages
  const origin = getHeader(event, "origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== getRequestHost(event))) throw fail(403, "Forbidden");
  if (!getHeader(event, "content-type")?.includes("application/json")) throw fail(415, "Unsupported content type");

  const raw = (await readRawBody(event)) ?? "";
  if (raw.length > MAX_BODY_BYTES) throw fail(413, "Message too long");

  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    throw fail(400, "Invalid request");
  }

  // Bots: filled the hidden field or sent impossibly fast. Pretend it worked.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if (body.company || (elapsed > 0 && elapsed < MIN_FILL_MS)) return { ok: true };

  // Cloudflare sets cf-connecting-ip itself, so visitors can't fake it.
  // The in-memory limit is a cheap first line that keeps floods away from the database.
  const ip = getHeader(event, "cf-connecting-ip") ?? "unknown";
  if (isRateLimited(ip, RATE_LIMIT, RATE_WINDOW_MS)) throw tooMany();

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) throw fail(400, "Please check the form and try again");
  const message = parsed.data;

  let leadId: string | null = null;
  if (hasDb(event)) {
    const secret = useRuntimeConfig(event).ipHashSecret;
    const ipHash = secret ? await hashIp(ip, secret) : null;
    if (ipHash) {
      const since = new Date(Date.now() - RATE_WINDOW_MS);
      const recent = await attempt("rate check", () => countRecentLeads(event, ipHash, since));
      if ((recent ?? 0) >= RATE_LIMIT) throw tooMany();
    }
    leadId = await attempt("saving the lead", () => saveLead(event, message, ipHash));
  }

  const emailed = await attempt("email", () => notify(event, message));
  if (!leadId && !emailed) throw fail(502, "Failed to send message");

  const savedId = leadId;
  if (savedId && emailed) await attempt("marking the lead", () => markLeadEmailed(event, savedId));
  return { ok: true };
});
