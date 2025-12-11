import { Box, IconButton, Typography } from "@mui/material";
import AccountMenu from "../../../chat/AccountMenu";
import ChatIcon from "../../../../assets/icons/ChatIcon";

const HeaderTitle = () => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: "32px",
          flexGrow: 1,
          fontFamily: "Poppins",
        }}
        component="h1"
      >
        Messages
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton sx={{ p: 0 }}>
          <ChatIcon />
        </IconButton>
        <AccountMenu />
      </Box>
    </Box>
  );
};

export default HeaderTitle;
