"use client";

import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAllocations } from "../../../../../hooks/useAllocations";
import PrimarySearchAppBar from "../../../../../components/ui/pageHeader.component";
import AllocationProfileHeader from "../../../../../components/headers/allocationProfileHeader.component";

const AllocationPage = () => {
  const [managerData, setManagerData] = useState();
  const [recruiters, setRecruiters] = useState([]);
  const [allocation, setAllocation] = useState();
  const [isCreateAllocationModalOpen, setCreateAllocationModalOpen] = useState(false);

  const router = useRouter();
  const params = useParams();
  const managerId = params.id;
  const allocationId = params.allocationId;

  const { getAllocationById } = useAllocations();

  const getManagerData = async (id) => {
    try {
      const response = await fetch(`/api/managers?userId=${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Error");

      const data = await response.json();
      setManagerData(data.userFound);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!managerId) return;

    getManagerData(managerId);

    const user = JSON.parse(localStorage.getItem("userLoginData") || "{}");
    if (!user?.id || user.id.toString() !== managerId.toString()) {
    }
  }, [managerId, router]);

  useEffect(() => {
    if (!allocationId) return;

    const fetchAllocation = async () => {
      try {
        const allocationData = await getAllocationById(Number(allocationId));
        setAllocation(allocationData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchAllocation();
  }, [allocationId, getAllocationById]);
  console.log("TEST", allocation);
  return (
    <>
      <PrimarySearchAppBar userData={managerData} />

      <Box border={1} borderRadius='8px' margin='24px' padding='10px'>
        <AllocationProfileHeader allocation={allocation} />
        <Box padding='8px'>
          <Typography sx={{ fontWeight: "bold" }}>Descrição</Typography>
          <Box marginRight='16px'>
            <Typography sx={{ textAlign: "justify" }}>{allocation?.description}</Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default AllocationPage;
