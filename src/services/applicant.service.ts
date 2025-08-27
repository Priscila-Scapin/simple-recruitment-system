import { z } from "zod";
import { Applicant } from "@prisma/client";
import { prisma } from "../infrastruture/prisma/client";
import { AffirmativeActionGroup, Role } from "@prisma/client";
import { applicantSchema } from "../schemas/applicant.schema";

export type CreateApplicantInput = z.infer<typeof applicantSchema>;

export const applicantService = {
  createApplicantWithUser: async (data: CreateApplicantInput): Promise<Applicant> => {
    const validatedData = applicantSchema.parse(data);

    return await prisma.$transaction(async (tx) => {
      const existingUser = await tx.user.findUnique({ where: { email: validatedData.email } });
      if (existingUser) throw new Error("Email already exists.");

      const applicant = await tx.applicant.create({
        data: {
          recruiterId: validatedData.recruiterId || null,
          bio: validatedData.bio,
          phone: validatedData.phone,
          avatar: validatedData.avatar,
          genderIdentity: validatedData.genderIdentity,
          resumeFile: validatedData.resumeFile,
          medicalFiles: validatedData.medicalFiles,
          affirmativeActionGroup: validatedData.affirmativeActionGroup,
          createdAt: new Date(),
          user: {
            create: {
              name: validatedData.name,
              email: validatedData.email,
              password: validatedData.password,
              birthDate: validatedData.birthDate,
              role: Role.APPLICANT,
            },
          },
        },
        include: { user: true },
      });

      return applicant;
    });
  },

  getApplicantById: async (id: number): Promise<Applicant | null> => {
    return prisma.applicant.findUnique({
      where: { id },
      include: { user: true },
    });
  },

  getApplicants: async (
    page: number = 1,
    pageSize: number = 10,
    name?: string
  ): Promise<Applicant[]> => {
    const safePage = Number(page) || 1;
    const safePageSize = Number(pageSize) || 10;
    const skip = (safePage - 1) * safePageSize;

    return prisma.applicant.findMany({
      where: name
        ? {
            user: {
              name: {
                contains: name,
                mode: "insensitive",
              },
            },
          }
        : {},
      take: safePageSize,
      skip,
      orderBy: { createdAt: "desc" },
      include: { user: true },
    });
  },

  getApplicantsByRecruiter: async (
    recruiterId: number,
    page: number = 1,
    pageSize: number = 10
  ): Promise<Applicant[]> => {
    const safePage = Number(page) || 1;
    const safePageSize = Number(pageSize) || 10;
    const skip = (safePage - 1) * safePageSize;

    return prisma.applicant.findMany({
      where: {
        recruiterId,
      },
      take: safePageSize,
      skip,
      orderBy: {
        createdAt: "desc",
      },
      include: { user: true },
    });
  },

 updateApplicant: async (id: number, data: Partial<Applicant>): Promise<Applicant> => {
    try {
      if (!data || Object.keys(data).length === 0) {
        throw new Error("No fields provided to update");
      }

      const updatedApplicant = await prisma.applicant.update({
        where: { id },
        data,
        include: { user: true },
      });

      return updatedApplicant;
    } catch (err) {
      console.error(err);
      throw new Error("Applicant not found or update failed");
    }
  },
};
