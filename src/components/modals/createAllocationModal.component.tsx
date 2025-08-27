"use client";

import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Box, IconButton, Modal, Typography } from "@mui/material";
import AllocationForm from "../forms/createAllocationForm.component";

const style = {
  p: 4,
  top: "50%",
  left: "50%",
  width: 600,
  boxShadow: 24,
  borderRadius: 2,
  display: "flex",
  alignItems: 'center',
  position: "absolute",
  flexDirection: 'column',
  justifyContent: 'center',
  bgcolor: "background.paper",
  transform: "translate(-50%, -50%)",
};


interface CreateAllocationModalProps {
  open: boolean;
  recruiters: [],
  onClose: () => void;
}

const CreateAllocationModal: React.FC<CreateAllocationModalProps> = ({ open, onClose, recruiters }) => {

  return (
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="create-allocation-modal-title"
        aria-describedby="create-allocation-modal-description"
      >
        <Box sx={style}>
            <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{ position: "absolute", right: 8, top: 8 }}
            >
            <CloseIcon />
            </IconButton>
          <Typography
            id="create-allocation-modal-title"
            variant="h6"
            component="h2"
            sx={{ mb: 2 }}
          >
            Nova Allocation
          </Typography>

          <AllocationForm recruiters={recruiters}/>

        </Box>
      </Modal>
  );
};

export default CreateAllocationModal;
