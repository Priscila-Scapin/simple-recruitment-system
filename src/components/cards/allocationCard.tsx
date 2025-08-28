"use client";

import { useRouter } from "next/navigation";
import React, { Fragment, useState } from "react";
import { Box, Typography, Button, Menu, MenuItem } from "@mui/material";
import ViewApplicantsOnProccessModal from "../../components/modals/viewApplicantsOnAllocationModal.component";

interface AllocationCardProps {
  allocationData: {
    id: number;
    role: string;
    roleName: string;
    status?: boolean;
    deadline?: string;
    description?: string;
    recruiterName?: string;
    applicants?: { applicantId: number; name: string }[];
  };
  applicants: { applicantId: number; name: string }[];
  role: string;
  setAllocationChanged?: React.Dispatch<React.SetStateAction<boolean>>;
}

const AllocationCard: React.FC<AllocationCardProps> = ({
  role,
  applicants,
  allocationData,
  setAllocationChanged,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const router = useRouter();
  const open = Boolean(anchorEl);

  const allocationApplicants = allocationData.applicants || [];
  const approvedApplicant = allocationData?.applicants.find(
  (applicant) => applicant.applicantId === allocationData.approvedApplicantId
);

console.log("APPROVED", approvedApplicant?.applicant.user.name)
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAddApplicant = async (
    allocationId: number,
    applicantId: number
  ) => {

    try {
      const response = await fetch(`/api/allocations/addApplicant`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ allocationId, applicantId }),
      });

       if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      } else {
        
      }

      const updatedAllocation = await response.json();
      console.log("Allocation updated:", updatedAllocation);
      setAllocationChanged(prev => !prev);
      window.location.reload();
    } catch (err) {
      console.error("Failed to add applicant:", err);
    }
  };

   const handleSelectApplicant = (allocationId: number, applicantId: number) => {
      handleClose();
      handleAddApplicant(allocationId, applicantId);
  };




  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: 0.5,
        padding: 2,
        border: "1px solid #ddd",
        borderRadius: 2,
      }}
    >
      <Typography variant="h6" component="div">
        {allocationData.roleName}
      </Typography>

      {allocationData.description && (
        <>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            sx={{ mt: 2, mb: 1 }}
          >
            Descrição
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {allocationData.description}
          </Typography>
        </>
      )}

      {allocationData.recruiterName && (
        <>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            sx={{ mt: 2, mb: 1 }}
          >
            Recruiter
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {allocationData.recruiterName}
          </Typography>
        </>
      )}

      {allocationData.deadline && (
        <>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            sx={{ mt: 2, mb: 1 }}
          >
            Prazo para encerramento
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {new Date(allocationData.deadline).toLocaleDateString("pt-BR")}
          </Typography>
        </>
      )}

      {role === "recruiter" && allocationData.status === "ACTIVE" &&(
        <Fragment>
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            onClick={handleClick}
          >
            Adicionar Candidato ao Processo
          </Button>

          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
            {applicants?.map((applicant) => (
              <MenuItem
                key={applicant.applicantId}
                onClick={() =>
                  handleSelectApplicant(allocationData.id, applicant.id)
                }
              >
                {applicant.user.name}
              </MenuItem>
            ))}
          </Menu>
        </Fragment>
      )}

      <ViewApplicantsOnProccessModal
        role={role}
        open={isModalOpen}
        applicantData={allocationApplicants}
        allocationId={allocationData.id}
        onClose={() => setIsModalOpen(false)}
      />

     {allocationData.status === "DONE" ? (
        <Box
          sx={{
            mt: 2,
            p: 2,
            border: "1px solid #ddd",
            borderRadius: 2,
            maxWidth: "100%",
          }}
        >         
          <Typography variant="body2" color="text.secondary">
              <Box component="span" fontWeight="bold" marginRight="8px">
                Vaga encerrada em:
              </Box>
            {new Date(allocationData.updatedAt).toLocaleDateString("pt-BR")}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            <Box component="span" fontWeight="bold" marginRight="8px">
              Candidato aprovado:
            </Box>
            {approvedApplicant.applicant.user.name}
          </Typography>
        </Box>
      ) : (
      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={() => setIsModalOpen(!isModalOpen)}
      >
        Visualizar candidatos no processo
      </Button>
      )}
    </Box>
  );
};

export default AllocationCard;
