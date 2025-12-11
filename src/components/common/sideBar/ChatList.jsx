/* eslint-disable react/prop-types */
import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  Typography,
} from "@mui/material";
import Bubble from "../../chat/Bubble";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveUser,
  selectChat,
  setContactInfo,
} from "../../../store/ChatInfo/chatInfo";
import { useMemo } from "react";
const styles = {
  listItem: { height: "77px" },
  userName: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#010101",
    fontFamily: "Poppins",
  },
  message: { fontSize: "13px", color: "#010101", fontFamily: "Poppins" },
  time: {
    fontSize: "12px",
    color: "#9FADBD",
    alignSelf: "start",
    fontFamily: "Poppins",
  },
  notificationContainer: { display: "flex", justifyContent: "end", mt: 1 },
};

const ChatList = ({ filteredChats }) => {
  const dispatch = useDispatch();
  const activeUserId = useSelector((state) => state.chatInfo.activeUserId);
  const chats = useSelector((state) => state.chatInfo.chats);

  // استخدم useMemo بدلاً من useState + useEffect
  const updatedChats = useMemo(() => {
    return [...filteredChats];
  }, [filteredChats]);

  const handleShow = () => {
    dispatch(setContactInfo(true));
  };

  return (
    <List>
      {updatedChats?.length > 0 &&
        updatedChats.map(({ id, username, image, Notification }) => {
          const chat = chats.find((c) => c.id === id);
          const lastMessage =
            chat?.messages?.length > 0
              ? chat.messages[chat.messages.length - 1]
              : null;

          const isSelected = activeUserId === id;

          return (
            <ListItem
              sx={{
                ...styles.listItem,
                backgroundColor: isSelected ? "#EDF7FD" : "transparent",
                borderRadius: "10px",
              }}
              key={id}
              disablePadding
              onClick={() => {
                dispatch(selectChat(chat));
                dispatch(setActiveUser(id));
                handleShow();
              }}
            >
              <ListItemButton>
                <ListItemIcon>
                  <Avatar alt={username} src={image} />
                </ListItemIcon>

                <Box sx={{ flexGrow: 1 }}>
                  <Typography sx={styles.userName}>{username}</Typography>
                  <Typography
                    sx={{
                      ...styles.message,
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                      maxWidth: "200px",
                    }}
                  >
                    {lastMessage ? lastMessage.text : "No messages yet"}
                  </Typography>
                </Box>

                <Box>
                  <Typography sx={styles.time}>
                    {lastMessage ? lastMessage.time : ""}
                  </Typography>
                  {Notification && (
                    <Box sx={styles.notificationContainer}>
                      <Bubble num={5} color={"#FBFBFB"} bgcolor={"#4EB3E7"} />
                    </Box>
                  )}
                </Box>
              </ListItemButton>
            </ListItem>
          );
        })}
    </List>
  );
};

export default ChatList;
