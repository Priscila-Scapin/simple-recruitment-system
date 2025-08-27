import { z } from "zod";
import { Workmode, AffirmativeActionGroup } from "@prisma/client";

export const allocationSchema = z.object({
  roleName: z.string().min(2),
  description: z.string().min(70),
  deadline: z.preprocess(
  (arg) => {
    if (typeof arg === "string" && arg) return new Date(arg);
    if (arg instanceof Date) return arg;
    return undefined;
  },
  z.date()
),
  workmode: z.nativeEnum(Workmode),
  isAffirmativeAction: z.boolean(),
  managerId: z.number().int().positive(),
  recruiterId: z.number().int().positive().optional(),
  affirmativeActionGroup: z.nativeEnum(AffirmativeActionGroup).optional(),
});