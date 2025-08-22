"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import PrimarySearchAppBar from "../../components/ui/pageHeader.component";

const ManagerHomePage = () => {
  const [managerData, setManagerData] = useState();
  const router = useRouter();
  const params = useParams();
  const managerId = params.id;

  const getManagerData = async (id) => {
    try {
      const response = await fetch(`/api/managers?userId=${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      console.log(response);

      if (!response.ok) {
        throw new Error("Error");
      }
      const data = await response.json();
      console.log("RES", data);
      setManagerData(data);
    } catch (err) {
      console.error(err);
      //router.push("/unauthorized");
    }
  };
  console.log("mana", managerData);
  console.log("MANAD", managerId);
  const user = JSON.parse(localStorage.getItem("userLoginData") || "{}");
  useEffect(() => {
    if (!managerId) return;

    getManagerData(managerId);

    const user = JSON.parse(localStorage.getItem("userLoginData") || "{}");
    if (!user?.id || user.id.toString() !== managerId.toString()) {
      //router.push("/unauthorized");
    }
  }, [router, managerId]);

  return <PrimarySearchAppBar userData={managerData} />;
};

export default ManagerHomePage;
