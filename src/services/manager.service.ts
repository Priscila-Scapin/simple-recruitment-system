import { prisma } from "../infrastruture/prisma/client";
import { Role } from "@prisma/client";

export const managerService = {
  createManagerWithUser: async (data: any) => {
    return await prisma.$transaction(async (tx) => {
      
      const existantUser = await tx.user.findUnique({
        where: { email: data.email },
      });

      if (existantUser) {
        throw new Error("Já existe uma conta com esse email.");
      }


      const user = await tx.user.create({
        data: {
          name: data.name,
          email: data.email,
          role: Role.MANAGER,
          password: data.password,
          birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
        },
      });

      const manager = await tx.manager.create({
        data: {
          bio: data.bio,
          phone: data.phone,
          avatar: data.avatar,
          company: data.company,
          user: { connect: { id: user.id } },
        },
      });

      return { user, manager };
    });
  },
  
  getManagerByUserId: async (id: number) => {
      return await prisma.$transaction(async (tx) => {
      
      const userFound = await tx.user.findUnique({
        where: { id },
        include: { manager: true },
      });


      return { userFound };
    });
  }
};
