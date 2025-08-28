"use client";

import { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useRouter, useParams } from "next/navigation";
import { Box, Button, Typography } from "@mui/material";
import { useRecruiters } from "../../../hooks/useRecruiter";
import { useApplicants } from "../../../hooks/useApplicants";
import { useAllocations } from "../../../hooks/useAllocations";
import AllocationCard from "../../../components/cards/allocationCard";
import PrimarySearchAppBar from "../../../components/ui/pageHeader.component";
import CreateApplicantModal from "../../../components/modals/createApplicantModal.component";

const RecruiterHomePage = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [recruiterData, setRecruiterData] = useState();
  const [isCreateApplicantModalOpen, setCreateApplicantModalOpen] = useState(false);
  const [allocationChanged, setAllocationChanged] = useState(false);

  const router = useRouter();
  const params = useParams();
  const recruiterId = params.id;
  const handleOpenApplicantModal = () => setCreateApplicantModalOpen(true);
  const handleCloseApplicantModal = () => setCreateApplicantModalOpen(false);

  const { getAllRecruiters } = useRecruiters();
  const { getAllocationsByRecruiter } = useAllocations();
  const { getApplicantsByRecruiterId } = useApplicants();

  const getRecruiterData = async (id) => {
    try {
      const response = await fetch(`/api/recruiters/${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Error: recruiter not found");
      }

      const data = await response.json();
      setRecruiterData(data.userFound);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!recruiterId) return;

    getRecruiterData(recruiterId);

    const user = JSON.parse(localStorage.getItem("userLoginData") || "{}");
    if (!user?.id || user.id.toString() !== recruiterId.toString()) {
    }
  }, [router, recruiterId]);

  useEffect(() => {
    const fetchRecruiters = async () => {
      try {
        const allRecruiters = await getAllRecruiters();
        setRecruiters(allRecruiters);
        if (recruiterId) {
          const allocationsData = await getAllocationsByRecruiter(Number(recruiterData.user.id));
          setAllocations(allocationsData);
        }
        console.log(allocationsData);
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchRecruiters();
  }, [recruiterId, getAllRecruiters, getAllocationsByRecruiter, allocationChanged]);
  console.log("test", recruiterData?.id);
  useEffect(() => {
    const fetchAllocations = async () => {
      const allocationsData = await getAllocationsByRecruiter(Number(recruiterData?.id));
      setAllocations(allocationsData);
    };
    fetchAllocations();
  }, []);

  useEffect(() => {
    if (!recruiterId) return;

    const fetchApplicants = async () => {
      try {
        const applicantsData = await getApplicantsByRecruiterId(Number(userData.id));
        setApplicants(applicantsData);
      } catch (err) {
        console.error("Erro ao carregar applicants:", err);
      }
    };

    fetchApplicants();
  }, [recruiterId, getApplicantsByRecruiterId]);

  return (
    <>
      <PrimarySearchAppBar userData={recruiterData} />
      <CreateApplicantModal recruiterId={recruiterData?.id} open={isCreateApplicantModalOpen} onClose={handleCloseApplicantModal} />

      <Box display='flex' justifyContent='space-between' paddingX={2}>
        <Typography variant='h6' sx={{ marginLeft: 5, marginTop: 3, fontWeight: "bold" }}>
          Minhas vagas
        </Typography>
        <Button
          size='small'
          variant='text'
          startIcon={<AddIcon />}
          onClick={handleOpenApplicantModal}
          sx={{
            color: "grey.700",
            "&:hover": {
              backgroundColor: "grey.100",
            },
          }}
        >
          Criar candidato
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
          <AllocationCard role='recruiter' key={allocation.id} applicants={applicants} allocationData={allocation} setAllocationChanged={setAllocationChanged} />
        ))}
      </Box>
    </>
  );
};

export default RecruiterHomePage;
