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

  removeApplicant: async (allocationId: number, applicantId: number) => {
    // Remove o applicant da tabela de ligação
    await prisma.allocationApplicant.deleteMany({
      where: {
        allocationId,
        applicantId,
      },
    });

    // Retorna a allocation atualizada com os applicants restantes
    return prisma.allocation.findUnique({
      where: { id: allocationId },
      include: { applicants: true },
    });
  },
};
