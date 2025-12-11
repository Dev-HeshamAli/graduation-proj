import { Box, Typography } from "@mui/material";

// eslint-disable-next-line react/prop-types
const DateDivider = ({ dateLabel }) => (
  <Box sx={styleBoxLabel}>
    <Typography sx={styleLabel}>{dateLabel}</Typography>
  </Box>
);

export default DateDivider;
const styleBoxLabel = {
  bgcolor: "#ECF0F6",
  px: 2,
  py: 1,
  borderRadius: 2,
  width: "fit-content",
  mt: 2,
  mb: 3,
  mx: "auto",
};
const styleLabel = { fontWeight: 400, fontSize: 16, fontFamily: "Poppins" };
