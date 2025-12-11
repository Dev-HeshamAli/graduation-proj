import { Box, Typography } from "@mui/material";
import { useState, useCallback, useMemo } from "react";
import Bubble from "../../chat/Bubble";
import ChatList from "./ChatList";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchUsersRedux } from "../../../store/users/actGetUsers/actGetUsers";

const ChatTabs = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsersRedux());
  }, [dispatch]);

  const [selectedTab, setSelectedTab] = useState("all");
  const chatInfo = useSelector((state) => state.chatInfo.chats);
  const currentUser = useSelector((state) => state.auth.user);

  const handleSelect = useCallback((key) => setSelectedTab(key), []);

  const filteredChats = useMemo(() => {
    // تصفية المحادثات استثناءً للمحادثة الخاصة بالمستخدم الحالي
    const chatsExcludingCurrentUser = chatInfo.filter(
      (chat) => chat.id !== currentUser.id
    );
    return selectedTab === "fav"
      ? chatsExcludingCurrentUser.filter((chat) => chat.isFavorite)
      : chatsExcludingCurrentUser;
  }, [selectedTab, chatInfo, currentUser]);

  const tabs = useMemo(
    () => [
      {
        key: "all",
        label: "All Chats",
        count: chatInfo.filter(
          (chat) => chat.Notification && chat.userId !== currentUser.id
        ).length,
      },
      {
        key: "fav",
        label: "Favorite",
        count: chatInfo.filter(
          (chat) => chat.isFavorite && chat.userId !== currentUser.id
        ).length,
      },
    ],
    [chatInfo, currentUser]
  );

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          backgroundColor: "white",
          width: "100%",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid #ECF0F6",
          gap: 3,
          px: 3,
          pt: 3,
        }}
      >
        {tabs.map(({ key, label, count }) => (
          <Box
            key={key}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer",
              borderBottom: selectedTab === key ? "2px solid #4EB3E7" : "none",
              color: selectedTab === key ? "#4EB3E7" : "#8D9DB0",
              pb: 1,
            }}
            onClick={() => handleSelect(key)}
          >
            <Typography sx={{ fontFamily: "Poppins" }}>{label}</Typography>
            {selectedTab === key && <Bubble num={count} />}
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          overflow: "auto",
          "&::-webkit-scrollbar": { width: "8px" },
          "&::-webkit-scrollbar-track": {
            background: "#ECF0F6",
            borderRadius: "10px",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#8D9DB0",
            borderRadius: "10px",
          },
          height: "calc(100vh - 100px)",
        }}
      >
        <ChatList filteredChats={[...filteredChats]} />
      </Box>
    </Box>
  );
};

export default ChatTabs;
