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
  onRemoveApplicant: (allocationId: number, applicantId: number) => void;
  applicantData: { id: number; name: string; bio?: string, user: any }[];
//   handleRemoveApplicant: (applicantId: number) => void;
}

const ViewApplicantsOnProccessModal: React.FC<ApplicantModalProps> = ({ open, onClose, applicantData, role, onRemoveApplicant, allocationId }) => {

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
                  <Typography>{applicant.user.name}</Typography>
                  <Box>
                     {role === 'manager' && (
                        <Tooltip title="Aprovar candidato" arrow>
                           <IconButton 
                              color="success" 
                              // onClick={onApprove}
                           >
                           <CheckCircleOutlineIcon />
                           </IconButton>
                        </Tooltip>
                     )}
                     <Tooltip title="Remover candidato do processo" arrow>
                        <IconButton
                           edge="end"
                           size="small"
                            onClick={(e) => {
                              e.stopPropagation();
                              onRemoveApplicant(allocationId, applicant.id);
                           }}
                        >
                           <DeleteIcon fontSize="small" />
                        </IconButton>
                     </Tooltip>
                  </Box>
               </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  {applicant.bio || "Sem bio disponível."}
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
