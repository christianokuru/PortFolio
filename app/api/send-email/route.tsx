// app/api/send-email/route.tsx
// Contact form: validates input, filters bots, limits requests per IP, then emails me via Resend.
import { NextResponse } from "next/server";
import { PERSON } from "@/data/site";
import { contactEmail } from "@/lib/contactEmail";

export const runtime = "nodejs";

// Sender on the domain verified in Resend; override with RESEND_FROM if needed
const DEFAULT_FROM = "Portfolio <portfolio@mail.kylva.com>";

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = 5; // messages per IP...
const RATE_WINDOW_MS = 10 * 60 * 1000; // ...per 10 minutes
const MIN_FILL_MS = 3000; // humans take longer than this to fill the form

// Best-effort, per server instance. Stops simple floods; a captcha would stop the rest.
const hits = new Map<string, number[]>();

function tooManyRequests(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    // Drop only stale entries so a flood of fake IPs can't reset everyone's limit
    hits.forEach((times, key) => {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
    });
  }
  return recent.length > RATE_LIMIT;
}

function clientIp(request: Request) {
  // Vercel sets x-real-ip itself; the first x-forwarded-for entry is the fallback
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}

/** Trimmed single-line text (no line breaks, so it can't inject email headers). */
const line = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

// Plain addresses only, so they are safe to use in mailto links and headers
const EMAIL_RE = /^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PHONE_RE = /^[0-9+()\-\s]{5,25}$/;

const fail = (status: number, message: string) => NextResponse.json({ message }, { status });

export async function POST(request: Request) {
  // Only accept posts from this site's own pages
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return fail(403, "Forbidden");

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return fail(415, "Unsupported content type");
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail(413, "Message too long");

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "Invalid request");
  }

  // Bots: filled the hidden field or sent impossibly fast. Pretend it worked.
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if (line(body.company, 100) || (elapsed > 0 && elapsed < MIN_FILL_MS)) {
    return NextResponse.json({ message: "Email sent successfully" });
  }

  if (tooManyRequests(clientIp(request))) {
    return fail(429, "Too many messages, please try again later");
  }

  const name = line(body.name, 60);
  const lastName = line(body.lastName, 60);
  const email = line(body.email, 200);
  const phone = line(body.phone, 25);
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 5000) : "";

  if (
    name.length < 1 ||
    lastName.length < 1 ||
    !EMAIL_RE.test(email) ||
    (phone && !PHONE_RE.test(phone)) ||
    message.length < 5
  ) {
    return fail(400, "Please check the form and try again");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return fail(500, "Email is not set up");
  }

  const mail = contactEmail({ name, lastName, email, phone, message });

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_EMAIL || PERSON.email],
        // Hitting Reply in my inbox goes straight to the visitor
        reply_to: `${`${name} ${lastName}`.replace(/[<>"\\,;]/g, "")} <${email}>`,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error:", res.status, await res.text());
      return fail(502, "Failed to send email");
    }
    return NextResponse.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return fail(502, "Failed to send email");
  }
}
