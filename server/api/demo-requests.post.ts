// "I want this store" on /demo: saves the business name and design, then emails me.
// WhatsApp opens at the same time, so the visitor never waits for this or sees it fail.
import { PERSON } from "#shared/data/site";
import { demoRequestSchema } from "#shared/schemas/demo";
import { designPath } from "#shared/utils/brand";
import { recentDemoNames, saveDemoRequest } from "../services/demoRequests";

const MAX_BODY_BYTES = 1_000;
const RATE_LIMIT = 5; // requests per visitor in RATE_WINDOW_MS

export default defineEventHandler(async (event) => {
  const body = await readPublicForm(event, MAX_BODY_BYTES);
  if (isRateLimited(`demo:${visitorIp(event)}`, RATE_LIMIT, RATE_WINDOW_MS)) throw tooMany();

  const parsed = demoRequestSchema.safeParse(body);
  if (!parsed.success) throw fail(400, "Invalid request");
  const design = parsed.data;

  if (hasDb(event)) {
    const ipHash = await visitorHash(event);
    if (ipHash) {
      const since = new Date(Date.now() - RATE_WINDOW_MS);
      const names = (await attempt("Store demo: rate check", () => recentDemoNames(event, ipHash, since))) ?? [];
      if (names.includes(design.name)) return { ok: true }; // tapped twice
      if (names.length >= RATE_LIMIT) throw tooMany();
    }
    await attempt("Store demo: saving the request", () => saveDemoRequest(event, design, ipHash));
  }

  const { resendApiKey, resendFrom, contactEmail } = useRuntimeConfig(event);
  if (resendApiKey) {
    const link = getRequestURL(event).origin + designPath(design);
    await attempt("Store demo: email", () =>
      sendEmail(resendApiKey, { ...demoEmail(design, link), from: resendFrom, to: contactEmail || PERSON.email }),
    );
  }
  return { ok: true };
});
