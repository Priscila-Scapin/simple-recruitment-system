"use client";

import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useRecruiters } from "../../../hooks/useRecruiter";
import { useAllocations } from "../../../hooks/useAllocations";
import { useApplicants } from "../../../hooks/useApplicants";
import AllocationCard from "../../../components/cards/allocationCard";
import PrimarySearchAppBar from "../../../components/ui/pageHeader.component";
import CreateApplicantModal from "../../../components/modals/createApplicantModal.component";

const RecruiterHomePage = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [recruiterData, setRecruiterData] = useState();
  const [isCreateApplicantModalOpen, setCreateApplicantModalOpen] = useState(false);

  const router = useRouter();
  const params = useParams();
  const recruiterId = params.id;
  console.log(recruiterId);
  const handleOpenApplicantModal = () => setCreateApplicantModalOpen(true);
  const handleCloseApplicantModal = () => setCreateApplicantModalOpen(false);

  const { getAllRecruiters } = useRecruiters();
  const { getAllocationsByRecruiter } = useAllocations();
  const { getApplicantsByRecruiterId } = useApplicants();
  console.log(applicants);
  const getRecruiterData = async (id) => {
    try {
      const response = await fetch(`/api/recruiters?userId=${id}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Error: recruiter not found");
      }

      const data = await response.json();
      setRecruiterData(data[0]);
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
          const allocationsData = await getAllocationsByRecruiter(Number(recruiterId));
          setAllocations(allocationsData);
        }
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchRecruiters();
  }, [recruiterId, getAllRecruiters, getAllocationsByRecruiter]);

  useEffect(() => {
    if (!recruiterId) return;
    console.log("rec", recruiterId);
    const fetchApplicants = async () => {
      try {
        const applicantsData = await getApplicantsByRecruiterId(Number(recruiterId));
        console.log(applicantsData);
        setApplicants(applicantsData);
      } catch (err) {
        console.error("Erro ao carregar applicants:", err);
      }
    };

    fetchApplicants();
  }, [recruiterId, getApplicantsByRecruiterId]);
  console.log("ALLLL", allocations);
  return (
    <>
      <PrimarySearchAppBar userData={recruiterData} />
      <CreateApplicantModal recruiterId={recruiterData?.id} open={isCreateApplicantModalOpen} onClose={handleCloseApplicantModal} />
      <Button onClick={handleOpenApplicantModal}>Novo Applicant</Button>

      {allocations.map((allocation) => (
        <AllocationCard key={allocation.id} allocationData={allocation} applicants={applicants} role={"recruiter"} />
      ))}
    </>
  );
};

export default RecruiterHomePage;
