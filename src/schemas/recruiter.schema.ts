import { z } from "zod";

export const recruiterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  birthDate: z.preprocess(
    (arg) => (typeof arg === "string" ? new Date(arg) : arg),
    z.date()
  ).optional(),
  bio: z.string().optional(),
  phone: z.string().min(8).optional(),
  company: z.string().optional(),
  avatar: z.string().url().optional(),
});
