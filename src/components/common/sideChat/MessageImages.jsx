import { Box, Typography } from "@mui/material";

// eslint-disable-next-line react/prop-types
const MessageImages = ({ images = [], time, isMe }) => {
  return (
    <Box
      sx={{
        alignSelf: isMe ? "start" : "end",
        bgcolor: isMe ? "#61B4A9" : "#47A3D2",
        p: 1,
        borderRadius: isMe ? "0 10px 10px 10px" : "10px 0 10px 10px",
        maxWidth: "450px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {images.length > 0 ? (
          images.map((img, index) => (
            <Box
              key={index}
              sx={{
                borderRadius: "10px",
                overflow: "hidden",
                height: "200px",
                width: "200px",
              }}
            >
              <img
                style={{ height: "100%" }}
                src={img}
                alt={`image-${index}`}
              />
            </Box>
          ))
        ) : (
          <Typography sx={{ color: "#fff", fontSize: "14px" }}>
            No images
          </Typography>
        )}
      </Box>
      {/* عرض الوقت تحت الصور */}
      <Typography
        sx={{
          fontSize: "12px",
          color: "#fff",
          opacity: 0.7,
          alignSelf: "flex-end",
        }}
      >
        {time}
      </Typography>
    </Box>
  );
};

export default MessageImages;
