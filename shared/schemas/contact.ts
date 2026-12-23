import { z } from "zod";

// One set of rules for the contact form, used by the browser and the API.

// Zod speeds itself up with eval, which the site's security policy blocks
z.config({ jitless: true });

/** Single-line text: line breaks are removed so it can't inject email headers. */
const line = (max: number) =>
  z
    .string()
    .max(max * 2)
    .transform((v) => v.replace(/[\r\n]+/g, " ").trim().slice(0, max));

export const contactSchema = z.object({
  name: line(60).pipe(z.string().min(1, "Please enter your first name")),
  lastName: line(60).pipe(z.string().min(1, "Please enter your last name")),
  // Plain addresses only, so they are safe to use in mailto links and headers
  email: line(200).pipe(
    z.string().regex(/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, "Please enter a valid email address"),
  ),
  phone: line(25).pipe(z.string().regex(/^[0-9+()\-\s]{5,25}$/, "Please enter a valid phone number")),
  message: z.string().trim().min(5, "Please tell me a little about your project").max(5000),
});

export type ContactMessage = z.infer<typeof contactSchema>;
