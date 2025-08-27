import { z } from "zod";
import prisma from "../prisma/client";
import { Applicant } from "@prisma/client";
import { applicantSchema } from "@/schemas/applicant.schema";

export type CreateApplicantInput = z.infer<typeof applicantSchema>;

export const CreateApplicantInput = {
   create: async (data: CreateApplicantInput): Promise<Applicant> => {
     return prisma.applicant.create({
    data: {
      user: {
          create: {
            name: data.name,
            email: data.email,
            password: data.password,
            birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
            role: "APPLICANT",
          },
        },
        recruiterId: data.recruiterId,
        bio: data.bio,
        phone: data.phone,
        avatar: data.avatar,
        genderIdentity: data.genderIdentity,
        affirmativeActionGroup: data.affirmativeActionGroup,
        resumeFile: data.resumeFile,
        medicalFiles: data.medicalFiles,
      },
    });
  },

  getApplicantById: async (id: number): Promise<Applicant | null> => {
    return prisma.applicant.findUnique({
      where: { id },
      include: { user: true },
    });
  },

  deleteApplicant: async (id: number): Promise<Applicant> => {
    try {
      const deleted = await prisma.applicant.delete({ where: { id } });
      return deleted;
    } catch (err) {
      throw new Error("Applicant not found");
    }
  },
}