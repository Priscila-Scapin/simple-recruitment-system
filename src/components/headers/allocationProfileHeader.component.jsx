import { Box, Typography, Tooltip, IconButton } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

const AllocationProfileHeader = ({ allocation }) => {
  return (
    <Box display='flex' justifyContent='space-between' alignItems='center' padding='8px'>
      <Typography sx={{ fontWeight: "bold", fontSize: "20px" }}>{allocation?.roleName}</Typography>
      <Box display='flex' gap={1}>
        <Tooltip title='Editar Vaga'>
          <IconButton size='small'>
            <Edit />
          </IconButton>
        </Tooltip>
        <Tooltip title='Excluir Vaga'>
          <IconButton size='small'>
            <Delete />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default AllocationProfileHeader;
