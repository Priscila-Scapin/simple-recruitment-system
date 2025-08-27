"use client";

import { useRouter } from "next/navigation";
import React, { Fragment, useState } from "react";
import { Box, Typography, Button, Menu, MenuItem } from "@mui/material";
import ViewApplicantsOnProccessModal from '../../components/modals/viewApplicantsOnAllocationModal.component'

interface AllocationCardProps {
  allocationData: {
    id: number;
    role: string;
    roleName: string;
    deadline?: string;
    description?: string;
    recruiterName?: string;
  };
  applicants: { applicantId: number; name: string }[];
  handleAddApplicant: (allocationId: number, applicantId: number) => void;
}

const AllocationCard: React.FC<AllocationCardProps> = ({ allocationData, applicants, role }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAllocationId, setSelectedAllocationId] = useState<number | null>(null);

  const router = useRouter();
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  console.log("NO SELEXT", allocationData)

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAddApplicant = async (allocationId: number, applicantId: number) => {
    try {
      const response = await fetch(`/api/allocations?id=${allocationId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ applicants: [applicantId] }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error);
      }

      const updatedAllocation = await response.json();
      console.log("Allocation updated:", updatedAllocation);
      router.refresh();
    } catch (err) {
      console.error("Failed to add applicant:", err);
    }
  };


const handleRemoveApplicant = async (allocationId: number, applicantId: number) => {
  try {
    const response = await fetch(`/api/allocations/removeApplicant`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ allocationId, applicantId }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }

    const updatedAllocation = await response.json();
    console.log("Allocation updated:", updatedAllocation);


  } catch (err) {
    console.error("Failed to remove applicant:", err);
  }
};



  const handleSelectApplicant = (applicantId: number) => {
    handleClose();
    handleAddApplicant(allocationData.applicants);
  };
const allocationApplicants = allocationData.applicants
console.log("applicants",allocationApplicants)
  return (
    <Box sx={{ maxWidth: 400, margin: 0.5, padding: 2, border: '1px solid #ddd', borderRadius: 2 }}>
      <Typography variant='h6' component='div'>
        {allocationData.roleName}
      </Typography>

      {allocationData.description && (
        <>
          <Typography variant='subtitle2' fontWeight="bold" sx={{ mt: 2, mb: 1 }}>
            Descrição
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {allocationData.description}
          </Typography>
        </>
      )}

      {allocationData.recruiterName && (
        <>
          <Typography variant='subtitle2' fontWeight="bold" sx={{ mt: 2, mb: 1 }}>
            Recruiter
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {allocationData.recruiterName}
          </Typography>
        </>
      )}

      {allocationData.deadline && (
        <>
          <Typography variant='subtitle2' fontWeight="bold" sx={{ mt: 2, mb: 1 }}>
            Prazo para encerramento
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {new Date(allocationData.deadline).toLocaleDateString("pt-BR")}
          </Typography>
        </>
      )}
      {role === "recruiter" && (
        <Fragment>
            <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={handleClick}>
              Adicionar Candidato ao Processo
            </Button>

            <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
              {applicants?.map((applicant) => (
                <MenuItem key={applicant.id} onClick={() => handleSelectApplicant(applicant.id)}>
                  {applicant.user.name}
                </MenuItem>
              ))}
            </Menu>
        </Fragment>
      )}
      {role === "manager" && (
        <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={handleClick}>
          Avaliar Candidatos
        </Button>
      )}
      <ViewApplicantsOnProccessModal
        role={role}
        open={isModalOpen}
        applicantData={applicants} 
        allocationId={allocationData.id}
        onClose={() => setIsModalOpen(false)}
        onRemoveApplicant={(allocationId, applicantId) => {
          void handleRemoveApplicant(allocationId, applicantId);
        }}
      />
      <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => setIsModalOpen(!isModalOpen)}>          
        Visualizar candidatos no processo
      </Button>
      
    </Box>
  );
};

export default AllocationCard;
