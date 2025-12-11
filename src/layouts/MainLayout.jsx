import { Box } from "@mui/material";
import SideBar from "../components/common/SideBar/SideBar";
import SideChat from "../components/common/sideChat/SideChat";
import ContactInfo from "../pages/ContactInfo/ContactInfo";
const drawerWidth = 374;

function MainLayout() {
    
  return (
    <Box display={"flex"}>
      {/* SideBar */}
      <Box sx={{ width: drawerWidth, height: "100vh" }}>
        <SideBar drawerWidth={drawerWidth} />
      </Box>
      {/* Chat */}
      <Box flex={1} display={"flex"}>
        <SideChat />
        <ContactInfo />
      </Box>
    </Box>
  );
}

export default MainLayout;
