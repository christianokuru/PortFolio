import { z } from "zod";
import { cleanBrand, parseColor } from "../utils/brand";

z.config({ jitless: true });

export const demoRequestSchema = z.object({
  name: z.string().max(200).transform(cleanBrand).pipe(z.string().min(1)),
  color: z.string().max(20).transform((v) => parseColor(v) ?? "").pipe(z.string().min(1)),
  style: z.enum(["elegant", "modern"]),
});
