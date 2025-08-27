import { z } from "zod";
import { useState, useCallback } from "react";
import { applicantSchema } from "../schemas/applicant.schema";

export const useApplicants = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createApplicant = useCallback(
    async (formData: z.infer<typeof applicantSchema>) => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/applicants", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData?.error || "Erro ao criar applicant");
        }

        const applicant = await res.json();
        setLoading(false);
        return applicant;
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
        setLoading(false);
        throw err;
      }
    },
    []
  );

  const getApplicantsByRecruiterId = useCallback(
    async (recruiterId: number, page: number = 1, pageSize: number = 10) => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/applicants/getByRecruiter?recruiterId=${recruiterId}&page=${page}&pageSize=${pageSize}`
        );

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData?.error || "Erro ao buscar applicants");
        }

        const data = await res.json();
        setLoading(false);
        return data;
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
    createApplicant,
    getApplicantsByRecruiterId,
  };
};
