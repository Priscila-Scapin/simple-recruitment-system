import { prisma } from "../infrastruture/prisma/client";
import { Role } from "@prisma/client";

export const recruiterService = {
  createRecruiterWithUser: async (data: any) => {
    return await prisma.$transaction(async (tx) => {

      const existingUser = await tx.user.findUnique({
        where: { email: data.email },
      });

      if (existingUser) {
        throw new Error("Já existe uma conta com esse email.");
      }

      const user = await tx.user.create({
        data: {
          name: data.name,
          email: data.email,
          role: Role.RECRUITER,
          password: data.password,
          birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
        },
      });

      const recruiter = await tx.recruiter.create({
        data: {
          bio: data.bio || null,
          phone: data.phone || null,
          avatar: data.avatar || null,
          company: data.company || null,
          user: { connect: { id: user.id } }, 
        },
      });

      return { user, recruiter };
    });
  },

  getRecruiterByUserId: async (id: number) => {
    return await prisma.$transaction(async (tx) => {
    
    const userFound = await tx.user.findUnique({
      where: { id },
      include: { manager: true },
    });


    return { userFound };
  });
}
};
