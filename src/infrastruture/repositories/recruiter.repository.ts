import prisma from "../prisma/client";

export const recruiterRepository = {
  create: async (data: {
    userId: number;
    bio?: string;
    phone: string;
    company?: string;
  }) => prisma.recruiter.create({ data }),
};
