/* eslint-disable react/jsx-key */
import { Avatar } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AccountMenuForChat from "../../../chat/AccountMenuForChat.jsx";
import SearchIconForChat from "../../../../assets/icons/SearchIconForChat.jsx";
import CallIcon from "../../../../assets/icons/CallIcon.jsx";
import {
  HeaderContainerChat,
  UserInfoContainer,
  UsernameText,
  StatusText,
  IconsContainer,
  StyledBadge,
} from "./HeaderChatStyle.js";
import VideoCall from "./VideoCall.jsx";
import { setContactInfo } from "../../../../store/ChatInfo/chatInfo.js";

const HeaderChat = () => {
  const dispatch = useDispatch();
  const show = useSelector((state) => state.chatInfo.contactInfo);
  const selectedChat = useSelector((state) => state.chatInfo.selectedChat); // ✅ جلب المحادثة النشطة من Redux
  if (!selectedChat) return null; // حماية من الأخطاء لو لم يتم تحميل الدردشة

  const icons = [
    <SearchIconForChat />,
    <CallIcon />,
    <VideoCall name={selectedChat.fullName} id={selectedChat.id} />,
    <AccountMenuForChat />,
  ];

  return (
    <HeaderContainerChat>
      <UserInfoContainer>
        <StyledBadge
          overlap="circular"
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          variant={selectedChat.isOnline ? "dot" : "standard"}
        >
          <Avatar
            alt={selectedChat.username}
            src={selectedChat.image}
            onClick={() => {
              dispatch(setContactInfo(!show));
            }}
            sx={{ cursor: "pointer" }}
          />
        </StyledBadge>

        <div>
          <UsernameText>{selectedChat.username}</UsernameText>
          {selectedChat.isOnline && <StatusText>Online</StatusText>}
        </div>
      </UserInfoContainer>

      <IconsContainer>
        {icons.map((icon, index) => (
          <div key={index}>{icon}</div>
        ))}
      </IconsContainer>
    </HeaderContainerChat>
  );
};

export default HeaderChat;
