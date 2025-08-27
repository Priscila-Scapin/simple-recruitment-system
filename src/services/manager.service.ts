import { z } from "zod";
import { Role } from "@prisma/client";
import { managerSchema } from "@/schemas/manager.schema";
import { prisma } from "../infrastruture/prisma/client";

export type CreateManagerInput = z.infer<typeof managerSchema>;

export const managerService = {
  createManagerWithUser: async (data: CreateManagerInput) => {
    return await prisma.$transaction(async (tx) => {
      
      const existantUser = await tx.user.findUnique({
        where: { email: data.email },
      });

      if (existantUser) {
        throw new Error("Email already exists.");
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
  

  getManagerByManagerId: async (managerId: number) => {
    return await prisma.$transaction(async (tx) => {
      const managerFound = await tx.manager.findUnique({
        where: { id: managerId },
        include: { user: true, },     });

      if (!managerFound) return null;

      return { userFound: managerFound };
    })
  }
}