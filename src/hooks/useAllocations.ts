import { z } from "zod";
import { useState, useCallback } from "react";
import { allocationSchema } from "../schemas/allocation.schema"; 

export const useAllocations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAllocation = useCallback(
    async (formData: z.infer<typeof allocationSchema>) => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/allocations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData?.error || "Erro ao criar allocation");
        }

        const allocation = await res.json();
        setLoading(false);
        return allocation;
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
        setLoading(false);
        throw err;
      }
    },
    []
  );

const getAllocationById = useCallback(
  async (allocationId: number) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/allocations/${allocationId}`);

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData?.error || "Error");
      }

      const allocation = await res.json();
      setLoading(false);
      return allocation;
    } catch (err: any) {
      setError(err.message || "Error");
      setLoading(false);
      throw err;
    }
  },
  []
);


  const getAllocationsByRecruiter = useCallback(
    async (recruiterId: number, page: number = 1, pageSize: number = 10) => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/allocations/getByRecruiter?recruiterId=${recruiterId}&page=${page}&pageSize=${pageSize}`
        );

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData?.error || "Erro ao buscar allocations");
        }

        const allocations = await res.json();
        setLoading(false);
        return allocations;
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
        setLoading(false);
        throw err;
      }
    },
    []
  );

   const getAllocationsByManager = useCallback(
    async (recruiterId: number, page: number = 1, pageSize: number = 10) => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/allocations/getByRecruiter?recruiterId=${recruiterId}&page=${page}&pageSize=${pageSize}`
        );

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData?.error || "Erro ao buscar allocations");
        }

        const allocations = await res.json();
        setLoading(false);
        return allocations;
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
        setLoading(false);
        throw err;
      }
    },
    []
  );

  const updateAllocation = useCallback(
  async (allocationId: number, data: Partial<z.infer<typeof allocationSchema>>) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/allocations?id=${allocationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData?.error || "Erro ao atualizar allocation");
      }

      const updatedAllocation = await res.json();
      setLoading(false);
      return updatedAllocation;
    } catch (err: any) {
      setError(err.message || "Erro desconhecido");
      setLoading(false);
      throw err;
    }
  },
  []
);


  return {
    error,
    loading,
    updateAllocation,
    createAllocation,
    getAllocationById,
    getAllocationsByManager,
    getAllocationsByRecruiter,
  };
};
