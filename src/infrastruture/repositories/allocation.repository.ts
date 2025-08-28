import { z } from "zod";
import prisma from "../prisma/client";
import { Allocation } from "@prisma/client";
import { allocationSchema } from "@/schemas/allocation.schema";

export type CreateAllocationInput = z.infer<typeof allocationSchema>;

export const allocationRepository = {
  create: async (data: CreateAllocationInput): Promise<Allocation> => {
    return prisma.allocation.create({ data });
  },

  getAllocationByRoleName: async (roleName: string): Promise<Allocation[]> => {
    return prisma.allocation.findMany({ 
      where: {
        roleName: {
          contains: roleName,
          mode: "insensitive", 
        },
      },
    });
  }, 

  async addApplicant(allocationId: number, applicantId: number) {
    return prisma.allocation.update({
      where: { id: allocationId },
      data: {
        applicants: {
          connect: { id: applicantId },
        },
      },
      include: {
        applicants: { include: { user: true } },
      },
    });
  },

removeApplicant: async (allocationId: number, applicantId: number) => {
  return prisma.allocation.update({
    where: { id: allocationId },
    data: {
      applicants: {
        disconnect: { id: applicantId },
      },
    },
    include: {
      applicants: {
        include: {
          user: true,
        },
      },
    },
  });
},


};
