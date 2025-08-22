import prisma from "../prisma/client";

export const managerRepository = {
  create: async (data: {
    userId: number;
    bio?: string;
    phone: string;
    company?: string;
  }) => prisma.recruiter.create({ data }),

  findByUserId: async (userId: number) =>
    prisma.manager.findUnique({ where: { userId } }),
};
