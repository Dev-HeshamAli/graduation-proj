import { Box, Typography } from "@mui/material";

// eslint-disable-next-line react/prop-types
const Bubble = ({ num, color = "#394858", bgcolor = "#E1F8FB" }) => {
  return (
    <Box
      sx={{
        bgcolor: bgcolor,
        height: "23px",
        width: "23px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography
        sx={{
          fontSize: "13px",
          fontWeight: 500,
          color: color,
          fontFamily: "Poppins",
        }}
      >
        {num}
      </Typography>
    </Box>
  );
};

export default Bubble;
