/** Sends one email through Resend. Throws if Resend refuses it. */
export async function sendEmail(
  apiKey: string,
  mail: { from: string; to: string; replyTo?: string; subject: string; html: string; text: string },
) {
  const { replyTo, ...rest } = mail;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ ...rest, reply_to: replyTo }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
