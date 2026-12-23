// Contact form: validates input, filters bots, limits requests per IP, then emails me via Resend.
import { PERSON } from "#shared/data/site";
import { contactSchema } from "#shared/schemas/contact";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = 5; // messages per IP...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

const fail = (statusCode: number, statusMessage: string) => createError({ statusCode, statusMessage });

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

  // Cloudflare sets cf-connecting-ip itself, so visitors can't fake it
  const ip = getHeader(event, "cf-connecting-ip") ?? "unknown";
  if (isRateLimited(ip, RATE_LIMIT, RATE_WINDOW_MS)) throw fail(429, "Too many messages, please try again later");

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) throw fail(400, "Please check the form and try again");
  const message = parsed.data;

  const config = useRuntimeConfig(event);
  if (!config.resendApiKey) {
    console.error("Contact form: NUXT_RESEND_API_KEY is not set");
    throw fail(500, "Email is not set up");
  }

  try {
    await sendEmail(config.resendApiKey, {
      ...contactEmail(message),
      from: config.resendFrom,
      to: config.contactEmail || PERSON.email,
      // Hitting Reply in my inbox goes straight to the visitor
      replyTo: `${`${message.name} ${message.lastName}`.replace(/[<>"\\,;]/g, "")} <${message.email}>`,
    });
  } catch (error) {
    console.error("Contact form:", error);
    throw fail(502, "Failed to send email");
  }
  return { ok: true };
});
