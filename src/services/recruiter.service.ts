import { z } from "zod";
import { Role } from "@prisma/client";
import { prisma } from "../infrastruture/prisma/client";
import { recruiterSchema } from "../schemas/recruiter.schema";

export type CreateRecruiterInput = z.infer<typeof recruiterSchema>;

export const recruiterService = {
  createRecruiterWithUser: async (data: CreateRecruiterInput) => {
    const validatedData = recruiterSchema.parse(data);

    return await prisma.$transaction(async (tx) => {
      const existingUser = await tx.user.findUnique({ where: { email: validatedData.email } });

      if (existingUser) throw new Error("Email already exists.");

      const user = await tx.user.create({
        data: {
          name: validatedData.name,
          email: validatedData.email,
          password: validatedData.password,
          role: Role.RECRUITER,
          birthDate: validatedData.birthDate,
          recruiter: {
            create: {
              bio: validatedData.bio || null,
              phone: validatedData?.phone || "",
              avatar: validatedData.avatar || null,
              company: validatedData.company || null,
            },
          },
        },
        include: { recruiter: true },
      });

      return user;
    });
  },

  getRecruiterByRecruiterId: async (recruiterId: number) => {
    return await prisma.$transaction(async (tx) => {
      const recruiterFound = await tx.recruiter.findUnique({
        where: { id: recruiterId },
        include: { user: true, },     });

      if (!recruiterFound) return null;

      return { userFound: recruiterFound };
    })
  },

  getRecruiters: async () => {
    return prisma.recruiter.findMany({
      include: { user: true },
      orderBy: { id: "asc" },
    });
  },
};
