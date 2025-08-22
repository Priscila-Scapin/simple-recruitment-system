import prisma from "../prisma/client";

export const userRepository = {
  create: async (data: {
    name: string;
    email: string;
    password: string;
    birthDate: Date;
    role: string;
  }) => prisma.user.create({ data }),

  findByEmail: async (email: string) =>
    prisma.user.findUnique({ where: { email } }),

  findByUserId: async (userId: number) =>
    prisma.recruiter.findUnique({ where: { userId } }),
};