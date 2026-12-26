import type { BrandDesign } from "#shared/utils/brand";
import { escapeHtml } from "./escapeHtml";

/** Tells me who tapped "I want this store", in case they never send the WhatsApp message. */
export function demoEmail(design: BrandDesign, link: string) {
  const text = `${design.name} tapped “I want this store” on your demo.

If they don’t message you on WhatsApp, look them up and send them their design:
${link}`;
  const html = `<div style="font:15px/1.6 -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#111;max-width:480px;padding:16px">
  <p><span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${design.color};vertical-align:-2px"></span>
  <strong>${escapeHtml(design.name)}</strong> tapped “I want this store” on your demo.</p>
  <p>If they don’t message you on WhatsApp, look them up and send them their design:</p>
  <p><a href="${escapeHtml(link)}" style="color:#111">Open their design</a></p>
</div>`;
  return { subject: `${design.name} wants your demo store`, html, text };
}
