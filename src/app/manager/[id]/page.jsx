"use client";

import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useRouter, useParams } from "next/navigation";
import { useRecruiters } from "../../../hooks/useRecruiter";
import { useAllocations } from "../../../hooks/useAllocations";
import AllocationCard from "../../../components/cards/allocationCard";
import PrimarySearchAppBar from "../../../components/ui/pageHeader.component";
import CreateAllocationModal from "../../../components/modals/createAllocationModal.component";

const ManagerHomePage = () => {
  const [managerData, setManagerData] = useState();
  const [recruiters, setRecruiters] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [isCreateAllocationModalOpen, setCreateAllocationModalOpen] = useState(false);

  const router = useRouter();
  const params = useParams();
  const managerId = params.id;

  const handleOpenAllocationModal = () => setCreateAllocationModalOpen(true);
  const handleCloseAllocationModal = () => setCreateAllocationModalOpen(false);

  const { getAllRecruiters } = useRecruiters();
  const { getAllocationsByManager } = useAllocations();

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
      // router.push("/unauthorized");
    }
  }, [managerId, router]);

  useEffect(() => {
    const fetchRecruiters = async () => {
      try {
        const allRecruiters = await getAllRecruiters();
        setRecruiters(allRecruiters);
      } catch (err) {
        console.error("Erro ao carregar recruiters:", err);
      }
    };

    fetchRecruiters();
  }, []);

  useEffect(() => {
    if (!managerId) return;

    const fetchAllocations = async () => {
      try {
        const allocationsData = await getAllocationsByManager(Number(managerId));
        setAllocations(allocationsData);
      } catch (err) {
        console.error("Erro ao carregar allocations:", err);
      }
    };

    fetchAllocations();
  }, [managerId, getAllocationsByManager]);

  return (
    <>
      <PrimarySearchAppBar userData={managerData} />
      <CreateAllocationModal recruiters={recruiters} open={isCreateAllocationModalOpen} onClose={handleCloseAllocationModal} />
      <Box display='flex' justifyContent='space-between' paddingX={2}>
        <Typography variant='h6' sx={{ marginLeft: 5, marginTop: 3, fontWeight: "bold" }}>
          Minhas vagas
        </Typography>
        <Button
          size='small'
          variant='text'
          startIcon={<AddIcon />}
          onClick={handleOpenAllocationModal}
          sx={{
            color: "grey.700",
            "&:hover": {
              backgroundColor: "grey.100",
            },
          }}
        >
          Criar Vaga
        </Button>
      </Box>

      <Box
        sx={{
          gap: "20px",
          padding: 2,
          margin: "20px",
          paddingLeft: 5,
          display: "grid",
          maxWidth: "1200px",
          marginLeft: "70px",
          borderRadius: "8px",
          justifyContent: "center",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        }}
      >
        {allocations.map((allocation) => (
          <AllocationCard key={allocation.id} allocationData={allocation} role='manager' />
        ))}
      </Box>
    </>
  );
};

export default ManagerHomePage;
