import { useState, useCallback } from "react";

export const useRecruiters = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAllRecruiters = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/recruiters", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData?.error || "Erro ao buscar recruiters");
      }

      const recruiters = await res.json();
      setLoading(false);
      return recruiters;
    } catch (err: any) {
      setError(err.message || "Erro desconhecido");
      setLoading(false);
      throw err;
    }
  }, []);

  return {
    getAllRecruiters,
    loading,
    error,
  };
};
