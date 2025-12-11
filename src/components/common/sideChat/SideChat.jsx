import { Box } from "@mui/material";
import ContentChat from "./ContentChat/ContentChat";
import HeaderChat from "./HeaderChat/HeaderChat";
import Sender from "./sender/Sender";
import SelectPage from "../../../pages/SelectPage";
import { useSelector } from "react-redux";

const SideChat = () => {
  const selectedChat = useSelector((state) => state.chatInfo.selectedChat);

  const hasData = selectedChat && Object.keys(selectedChat).length > 0;
  return hasData ? (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        flex: 1,
      }}
    >
      <HeaderChat />
      <ContentChat />
      <Sender />
    </Box>
  ) : (
    <SelectPage />
  );
};

export default SideChat;
