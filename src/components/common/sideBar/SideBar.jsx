/* eslint-disable react/prop-types */
import { Box, Drawer } from "@mui/material";
import ChatTabs from "./ChatTabs";
import SideBarHeader from "./SideBarHeader";

const SideBar = ({ drawerWidth }) => {
  return (
    <Box>
      <Drawer
        variant="permanent"
        sx={{
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: drawerWidth,
            display: "flex",
            flexDirection: "column",
            height: "100vh",
          },
        }}
        open
      >
        <SideBarHeader />

        <Box
          sx={{
            flexGrow: 1,
            overflow: "auto",
          }}
        >
          <ChatTabs />
        </Box>
      </Drawer>
    </Box>
  );
};

export default SideBar;
