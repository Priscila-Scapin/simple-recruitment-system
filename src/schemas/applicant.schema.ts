import { z } from "zod";
import { AffirmativeActionGroup } from "@prisma/client";

export const applicantSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  birthDate: z.preprocess(
    (arg) => (typeof arg === "string" || arg instanceof Date ? new Date(arg) : undefined),
    z.date()
  ).optional(),
  phone: z.string().min(8),
  bio: z.string().optional(),
  password: z.string().min(6),
  avatar: z.string().url().optional(),
  genderIdentity: z.string().optional(),
  resumeFile: z.string().url().optional(),
  medicalFiles: z.string().url().optional(),
  recruiterId: z.number().int().positive().optional(),
  affirmativeActionGroup: z.nativeEnum(AffirmativeActionGroup).optional(),
});
