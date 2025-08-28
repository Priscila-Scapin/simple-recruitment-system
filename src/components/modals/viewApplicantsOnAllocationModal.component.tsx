"use client";

import React from "react";
import { 
  Accordion, 
  AccordionDetails, 
  AccordionSummary, 
  Box,
  Dialog, 
  DialogContent, 
  DialogTitle, 
  IconButton, 
  Tooltip, 
  Typography 
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

interface ApplicantModalProps {
  role: string;
  open: boolean;
  onClose: () => void;
  allocationId: number;
  applicantData: { id: number; name: string; bio?: string, user: any }[];
}

const ViewApplicantsOnProccessModal: React.FC<ApplicantModalProps> = ({ open, onClose, applicantData, role, allocationId }) => {

  const handleApproveApplicant = async (
  allocationId: number,
  applicantId: number
) => {
  if (!allocationId || !applicantId) {
    console.log("Dados ausentes:", { allocationId, applicantId });
    return;
  }

  console.log("Aprovando candidato:", { allocationId, applicantId });

  try {
      const response = await fetch(`/api/allocations/finishAllocation`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allocationId, applicantId }),
      });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }

    const updatedAllocation = await response.json();
    console.log("Allocation atualizada:", updatedAllocation);

    setAllocationChanged?.((prev) => !prev);
  } catch (err) {
    console.error("Falha ao aprovar candidato:", err);
  }
};

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        Candidatos no processo
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {applicantData.length === 0 ? (
          <Typography variant="body2">Nenhum candidato no processo.</Typography>
        ) : (
          applicantData.map((applicant) => (
            <Accordion key={applicant.id}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
               <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography>{applicant?.applicant?.user?.name}</Typography>
                  <Box>
                     {role === 'manager' && (
                        <Tooltip title="Aprovar candidato" arrow>
                           <IconButton 
                              color="success" 
                              onClick={() => handleApproveApplicant(allocationId, applicant?.applicant?.id)}
                           >
                           <CheckCircleOutlineIcon />
                           </IconButton>
                        </Tooltip>
                     )}
                  </Box>
               </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  {applicant?.applicant?.bio || "Sem bio disponível."}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ViewApplicantsOnProccessModal;
