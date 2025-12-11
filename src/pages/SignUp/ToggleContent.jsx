/* eslint-disable react/prop-types */
import { Box, Typography } from "@mui/material";

const ToggleContent = ({ icon, text }) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {icon}
      <Typography sx={{ fontFamily: "Poppins", textTransform: "none" }}>
        {text}
      </Typography>
    </Box>
  );
};

export default ToggleContent;
