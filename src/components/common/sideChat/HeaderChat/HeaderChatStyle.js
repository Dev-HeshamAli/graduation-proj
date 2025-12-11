import { styled } from "@mui/material/styles";
import { Box, Badge, Typography } from "@mui/material";

export const HeaderContainerChat  = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "24px",
  height: "100px",
});

export const UserInfoContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
});

export const UsernameText = styled(Typography)({
  fontSize: "19px",
  fontWeight: 500,
  fontFamily: "Poppins",
  color: "#010101",
});

export const StatusText = styled(Typography)({
  fontSize: "14px",
  fontWeight: 500,
  fontFamily: "Poppins",
  color: "#8D9DB0",
});

export const IconsContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "25px",
});

export const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#44b700",
    color: "#44b700",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
  },
}));
