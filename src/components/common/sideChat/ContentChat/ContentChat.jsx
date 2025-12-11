import { Box } from "@mui/material";
import MessageBubble from "../MessageBubble";
import MessageImages from "../MessageImages";
import SeenMark from "../../../../assets/icons/seenMark";
import SendMark from "../../../../assets/icons/SendMark";
import ScrollToChatBottom from "../../../../hooks/ScrollToChatBottom";
import DateDivider from "../DateDivider";
import useChatLogic from "../../../../hooks/useChatLogic";
// import { useSelector } from "react-redux";

const ContentChat = () => {
  const { chatRef, messagesEndRef, groupedMessages, getDateLabel } =
    useChatLogic();
  // const allData = useSelector((state) => state.userInfo.data);
  // console.log(allData);

  return (
    <Box ref={chatRef} sx={ContainerStyle}>
      {Object.keys(groupedMessages).map((date) => (
        <Box
          key={date}
          sx={{ display: "flex", flexDirection: "column", gap: 4 }}
        >
          <DateDivider dateLabel={getDateLabel(date)} />

          {groupedMessages[date].map((msg, idx) => (
            <Box
              key={idx}
              sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
            >
              <MessageBubble
                text={msg.text}
                isMe={msg.isMe}
                time={msg.time}
                Icon={msg.isMe ? (msg.status ? SeenMark : SendMark) : null}
              />
              {msg.images && (
                <MessageImages
                  images={msg.images}
                  isMe={msg.isMe}
                  time={msg.time}
                />
              )}
            </Box>
          ))}
        </Box>
      ))}

      <div ref={messagesEndRef} />
      <ScrollToChatBottom chatRef={chatRef} />
    </Box>
  );
};

export default ContentChat;

const ContainerStyle = {
  bgcolor: "#F9FBFE",
  px: 4,
  flex: 1,
  mx: 1,
  overflowY: "auto",
  "&::-webkit-scrollbar": { width: "8px" },
  "&::-webkit-scrollbar-track": {
    background: "#ECF0F6",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#8D9DB0",
    borderRadius: "10px",
  },
};
