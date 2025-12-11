import { Box, Typography } from "@mui/material";
import Logo from "../assets/icons/Logo";

const headingStyle = {
  fontSize: "35px",
  fontFamily: "Poppins",
  color: "black",
  fontWeight: "600",
};

const textStyle = {
  fontSize: "15px",
  fontFamily: "Poppins",
  color: "gray",
  textAlign: "center",
};

const sentences = [
  "Select Your chat now! Connect seamlessly with anyone.",
  "Making communication accessible for everyone.",
];

const SelectPage = () => {
  return (
    <Box
      sx={{
        bgcolor: "#F9FBFE",
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(255, 255, 255, 0)", // لون شفاف
          zIndex: 1000, // خلف المحتوى
        },
      }}
    >
      <Logo />
      <Typography sx={headingStyle}>Echo-B</Typography>
      {sentences.map((s, index) => (
        <Typography key={index} sx={{ ...textStyle, mt: 1, maxWidth: "80%" }}>
          {s}
        </Typography>
      ))}
    </Box>
  );
};

export default SelectPage;
