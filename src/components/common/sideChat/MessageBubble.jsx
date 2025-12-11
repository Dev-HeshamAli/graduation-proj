import { Box, Typography } from "@mui/material";

// eslint-disable-next-line react/prop-types
const MessageBubble = ({ text, isMe, Icon, time }) => {
  return (
    <Box
      sx={{
        alignSelf: isMe ? "start" : "end",
        bgcolor: isMe ? "#61B4A9" : "#47A3D2",
        p: 1,
        borderRadius: isMe ? "0 10px 10px 10px" : "10px 0 10px 10px",
        maxWidth: "450px",
        display: "flex",
        alignItems: "center",
        gap: 1,
        position: "relative",
        mb:2
      }}
    >
      {Icon && <Icon />}
      <Typography
        sx={{
          color: "#FFFFFF",
          fontSize: "16px",
          fontWeight: 500,
          fontFamily: "Poppins",
        }}
      >
        {text}
      </Typography>
      <Box sx={{ position: "absolute", right: "10px", bottom: "-18px" }}>
        {/* عرض الوقت تحت الصور */}
        <Typography
          sx={{
            fontSize: "11px",
            color: "#70859C",
            opacity: 0.7,
          }}
        >
          {time}
        </Typography>
      </Box>
    </Box>
  );
};

export default MessageBubble;

