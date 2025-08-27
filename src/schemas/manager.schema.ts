import { z } from "zod";

export const managerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  birthDate: z.preprocess(
    (arg) => (typeof arg === "string" ? new Date(arg) : arg),
    z.date()
  ).optional(),

  bio: z.string().optional(),
  phone: z.string().min(8),
  company: z.string().optional(),
  avatar: z.string().url().optional(),

  role: z.literal("MANAGER").optional()
});
