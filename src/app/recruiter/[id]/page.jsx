"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import PrimarySearchAppBar from "../../components/ui/pageHeader.component";

const RecruiterHomePage = () => {
  const [recruiterData, setRecruiterData] = useState();
  const router = useRouter();
  const params = useParams();
  const recruiterId = params.id;

  const getRecruiterData = async (id) => {
    try {
      const response = await fetch(`/api/recruiters?userId=${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      console.log(response.json());

      if (!response.ok) {
        throw new Error("Erro ao buscar recruiter");
      }
      const data = await response.json();
      console.log("RES", data);
      setRecruiterData(data);
    } catch (err) {
      console.error(err);
      //router.push("/unauthorized");
    }
  };

  useEffect(() => {
    if (!recruiterId) return;

    getRecruiterData(recruiterId);

    const user = JSON.parse(localStorage.getItem("userLoginData") || "{}");
    if (!user?.id || user.id.toString() !== recruiterId.toString()) {
      // router.push("/unauthorized");
    }
  }, [router, recruiterId]);

  return <PrimarySearchAppBar recruiterData={recruiterData} />;
};

export default RecruiterHomePage;
