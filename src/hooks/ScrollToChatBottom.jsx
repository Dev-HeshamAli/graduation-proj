/* eslint-disable react/prop-types */
import { Box } from "@mui/material";
import ScrollToBottomIcon from "../assets/icons/ScrollToBottom";
import { useCallback, useEffect, useState } from "react";

const ScrollToChatBottom = ({ chatRef }) => {
  const [showButton, setShowButton] = useState(false);

  const handleScroll = useCallback(() => {
    if (!chatRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatRef.current;
    setShowButton(scrollHeight - scrollTop - clientHeight > 1000);
  }, [chatRef]);

  const handleClick = () => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
    setShowButton(false);
  };

  useEffect(() => {
    const chatElement = chatRef.current;
    if (!chatElement) return;
    chatElement.addEventListener("scroll", handleScroll);
    return () => chatElement.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    showButton && (
      <Box
        onClick={handleClick}
        sx={{
          width: 45,
          height: 45,
          bgcolor: "white",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          cursor: "pointer",
          bottom: 150,
          right: 60,
          boxShadow: 10,
        }}
      >
        <ScrollToBottomIcon />
      </Box>
    )
  );
};

export default ScrollToChatBottom;
