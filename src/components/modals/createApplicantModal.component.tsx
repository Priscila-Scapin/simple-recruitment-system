"use client";

import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Box, IconButton, Modal, Typography } from "@mui/material";
import { ModalContainer, ModalContent } from "./createAllocationApplicantModal.style";
import ApplicantForm from "../forms/createApplicantForm.component";


interface CreateApplicantModalProps {
  open: boolean;
  recruiters: [];
  recruiterId: any;
  onClose: () => void;
}

const CreateApplicantModal: React.FC<CreateApplicantModalProps> = ({ open, onClose, recruiterId }) => {
 
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="create-applicant-modal-title"
      aria-describedby="create-applicant-modal-description"
    >
    <ModalContainer>
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
          <CloseIcon />
      </IconButton>

      <Typography
        id="create-applicant-modal-title"
        variant="h6"
        component="h2"
        sx={{ mb: 2 }}
      >
      Criar candidato
      </Typography>
      <ModalContent>
          <ApplicantForm recruiterId={recruiterId} />
      </ModalContent>
        </ModalContainer>
    </Modal>
  );
};

export default CreateApplicantModal;
