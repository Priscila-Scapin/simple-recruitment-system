import { prisma } from "../infrastruture/prisma/client";
import { allocationSchema } from "../schemas/allocation.schema";
import { Allocation, Workmode, AffirmativeActionGroup } from "@prisma/client";

type CreateAllocationInput = {
  roleName: string;
  managerId: number;
  workmode: Workmode;
  description: string;
  recruiterId?: number;
  deadline: string | Date;
  isAffirmativeAction: boolean;
  affirmativeActionGroup?: AffirmativeActionGroup;
};

type UpdateAllocationBody = Partial<Omit<Allocation, "id">> & { applicants?: number[] };

export const allocationService = {
 
  createAllocation: async (data: CreateAllocationInput): Promise<Allocation> => {
    const validatedData = allocationSchema.parse(data);

    const preparedData = {
      ...validatedData,
      deadline: validatedData.deadline instanceof Date ? validatedData.deadline : new Date(validatedData.deadline),
      managerId: data.managerId,
      recruiterId: data.recruiterId || null,
    };

    return prisma.allocation.create({ data: preparedData });
  },

  getAllocations: async (
  page: number = 1,
  pageSize: number = 10,
  roleName?: string
  ): Promise<Allocation[]> => {
  const safePage = Number(page) || 1;
  const safePageSize = Number(pageSize) || 10;
  const skip = (safePage - 1) * safePageSize;

  return prisma.allocation.findMany({
      where: roleName
      ? {
          roleName: {
              contains: roleName,
              mode: "insensitive",
          },
          }
      : {},
      take: safePageSize,
      skip,
      orderBy: {
      deadline: "desc",
      },
  });
  },

  getAllocationById: async (allocationId: number) => {
    return prisma.allocation.findUnique({
      where: { id: allocationId },
      include: {
        applicants: {
          include: {
            applicant: true,
          },
        },
      },
    });
  },

  getAllocationsByRecruiterId: async (
    recruiterId: number,
    page: number = 1,
    pageSize: number = 10,
    roleName?: string
  ): Promise<Allocation[]> => {
    const safePage = Number(page) || 1;
    const safePageSize = Number(pageSize) || 10;
    const skip = (safePage - 1) * safePageSize;

    return prisma.allocation.findMany({
      where: {
        recruiterId: recruiterId,
        ...(roleName
          ? {
              roleName: {
                contains: roleName,
                mode: "insensitive",
              },
            }
          : {}),
      },
      take: safePageSize,
      skip,
      orderBy: {
        deadline: "desc",
      },
       include: {
        applicants: {
          include: {
            applicant: {
              include: {
                user: true,
              }
            }
          }
        }, 
      },
    });
  },
  
  getAllocationsByManagerId: async (
    managerId: number,
    page: number = 1,
    pageSize: number = 10,
    roleName?: string
  ): Promise<Allocation[]> => {
    const safePage = Number(page) || 1;
    const safePageSize = Number(pageSize) || 10;
    const skip = (safePage - 1) * safePageSize;

    return prisma.allocation.findMany({
      where: {
        managerId: managerId,
        ...(roleName
          ? {
              roleName: {
                contains: roleName,
                mode: "insensitive",
              },
            }
          : {}),
      },
      take: safePageSize,
      skip,
      orderBy: {
        deadline: "desc",
      },
    });
  },

  updateAllocation: async (id: number, data: Partial<Allocation> & { applicants?: number[] }) => {
    const { applicants, ...restData } = data;

    try {
      const updated = await prisma.allocation.update({
        where: { id },
        data: {
          ...restData,
        },
      });

      return updated;
    } catch (err) {
      console.error(err);
      throw new Error("Allocation not found or update failed");
    }
  },

  addApplicantToAllocation: async (allocationId: number, applicantId: number) => {
    try {
      const added = await prisma.allocationApplicant.create({
        data: {
          allocationId,
          applicantId,
        },
        include: {
          applicant: {
            include: {
              user: true,
            },
          },
        },
      });
      return added;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to add applicant to allocation");
    }
  },

removeApplicantFromAllocation: async (allocationId: number, applicantId: number) => {
  try {
    const updatedAllocation = await prisma.allocation.update({
      where: { id: allocationId },
      data: {
        applicants: {
          disconnect: { id: applicantId },
        },
      },
    });

    if (!updatedAllocation) {
      throw new Error("Allocation not found after removal");
    }

    return updatedAllocation;
  } catch (err) {
    console.error(err);
    throw new Error("Failed to remove applicant");
  }
},

};
