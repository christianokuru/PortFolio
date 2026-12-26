// Contact form: validates input, filters bots, limits repeat messages, saves the lead in Neon,
// then emails me through Resend. The visitor sees an error only if BOTH saving and emailing fail.
import { PERSON } from "#shared/data/site";
import { contactSchema } from "#shared/schemas/contact";
import type { ContactMessage } from "#shared/schemas/contact";
import type { H3Event } from "h3";
import { countRecentLeads, markLeadEmailed, saveLead } from "../services/leads";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = 5; // messages per visitor in RATE_WINDOW_MS
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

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
  const body = await readPublicForm(event, MAX_BODY_BYTES);

  // Bots: filled the hidden field or sent impossibly fast. Pretend it worked.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if (body.company || (elapsed > 0 && elapsed < MIN_FILL_MS)) return { ok: true };

  // The in-memory limit is a cheap first line that keeps floods away from the database
  if (isRateLimited(visitorIp(event), RATE_LIMIT, RATE_WINDOW_MS)) throw tooMany();

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) throw fail(400, "Please check the form and try again");
  const message = parsed.data;

  let leadId: string | null = null;
  if (hasDb(event)) {
    const ipHash = await visitorHash(event);
    if (ipHash) {
      const since = new Date(Date.now() - RATE_WINDOW_MS);
      const recent = await attempt("Contact form: rate check", () => countRecentLeads(event, ipHash, since));
      if ((recent ?? 0) >= RATE_LIMIT) throw tooMany();
    }
    leadId = await attempt("Contact form: saving the lead", () => saveLead(event, message, ipHash));
  }

  const emailed = await attempt("Contact form: email", () => notify(event, message));
  if (!leadId && !emailed) throw fail(502, "Failed to send message");

  const savedId = leadId;
  if (savedId && emailed) await attempt("Contact form: marking the lead", () => markLeadEmailed(event, savedId));
  return { ok: true };
});
