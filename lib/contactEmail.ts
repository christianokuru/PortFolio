// HTML + plain-text email for new contact form messages.
// Table layout with inline styles so it renders well in Gmail, Outlook and Apple Mail.
import { SITE_URL } from "@/data/site";

export interface ContactMessage {
  name: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

const C = {
  ink: "#111111",
  text: "#3f3f46",
  quiet: "#8a8a8a",
  line: "#e8e8e8",
  paper: "#f5f5f4",
  card: "#ffffff",
  green: "#189e48",
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

/** Make visitor text safe to put inside HTML. */
const esc = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:12px 0;border-top:1px solid ${C.line};width:84px;vertical-align:top;font:13px/1.5 ${SANS};color:${C.quiet};">${label}</td>
    <td style="padding:12px 0;border-top:1px solid ${C.line};vertical-align:top;font:15px/1.5 ${SANS};color:${C.ink};word-break:break-word;">${value}</td>
  </tr>`;

const link = (href: string, text: string) =>
  `<a href="${href}" style="color:${C.ink};text-decoration:underline;text-underline-offset:3px;">${text}</a>`;

export function contactEmail(d: ContactMessage) {
  const fullName = `${d.name} ${d.lastName}`.trim();
  const firstName = esc(d.name);
  const subject = `New enquiry from ${fullName}`;
  const preview = d.message.replace(/\s+/g, " ").slice(0, 110);
  const site = SITE_URL.replace(/^https?:\/\//, "");
  const tel = d.phone.replace(/[^\d+]/g, "");
  const wa = d.phone.replace(/\D/g, "").replace(/^0/, "234");
  // Keep the address as-is: Gmail leaves "To" empty if the @ is encoded as %40.
  // Safe because the route only accepts plain addresses (no spaces, ?, & or #).
  const replyHref = `mailto:${d.email}?subject=${encodeURIComponent("Re: your message on my portfolio")}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.paper};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preview)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper};">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${C.card};border:1px solid ${C.line};border-radius:16px;">
        <tr><td style="padding:32px 28px 8px;">
          <p style="margin:0 0 20px;font:12px/1 ${SANS};letter-spacing:.08em;text-transform:uppercase;color:${C.quiet};">
            <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${C.green};margin-right:8px;vertical-align:1px;"></span>New enquiry · Portfolio
          </p>
          <h1 style="margin:0 0 6px;font:400 30px/1.2 ${SERIF};color:${C.ink};">${esc(fullName)} <em style="color:${C.quiet};">wrote in.</em></h1>
          <p style="margin:0 0 24px;font:14px/1.5 ${SANS};color:${C.quiet};">Reply to this email to answer them directly.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row("Email", link(`mailto:${esc(d.email)}`, esc(d.email)))}
            ${row("Phone", d.phone ? link(`tel:${tel}`, esc(d.phone)) : `<span style="color:${C.quiet};">Not given</span>`)}
          </table>
        </td></tr>
        <tr><td style="padding:8px 28px 0;">
          <p style="margin:0 0 10px;font:13px/1.5 ${SANS};color:${C.quiet};">Message</p>
          <div style="padding:18px 20px;background:${C.paper};border-radius:12px;font:15px/1.65 ${SANS};color:${C.text};white-space:pre-wrap;word-break:break-word;">${esc(d.message)}</div>
        </td></tr>
        <tr><td style="padding:24px 28px 32px;">
          <a href="${replyHref}" style="display:inline-block;padding:13px 22px;background:${C.ink};color:#ffffff;border-radius:999px;font:500 14px/1 ${SANS};text-decoration:none;">Reply to ${firstName}</a>
          ${wa.length >= 10 ? `<a href="https://wa.me/${wa}" style="display:inline-block;margin-left:8px;padding:12px 21px;border:1px solid ${C.line};color:${C.ink};border-radius:999px;font:500 14px/1 ${SANS};text-decoration:none;">WhatsApp</a>` : ""}
        </td></tr>
      </table>
      <p style="margin:20px 0 0;font:12px/1.5 ${SANS};color:${C.quiet};">Sent from the contact form on ${link(SITE_URL, esc(site))}</p>
    </td></tr>
  </table>
</body>
</html>`;

  const text = `New enquiry from ${fullName}

Email: ${d.email}
Phone: ${d.phone || "Not given"}

Message:
${d.message}

Reply to this email to answer them directly.
Sent from the contact form on ${site}`;

  return { subject, html, text };
}
