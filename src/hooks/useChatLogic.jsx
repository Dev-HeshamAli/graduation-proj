import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

const useChatLogic = () => {
  const messages = useSelector(
    (state) => state.chatInfo.selectedChat?.messages || []
  );

  const messagesEndRef = useRef(null);
  const chatRef = useRef(null);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!chatRef.current) return;
    const chatElement = chatRef.current;

    if (isFirstLoad.current) {
      chatElement.scrollTop = chatElement.scrollHeight;
      isFirstLoad.current = false; // ✅ لازم تبقى false بعد أول مرة
    } else {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const messagesWithDate = messages.map((msg) => ({
    ...msg,
    date: msg.date || dayjs().format("YYYY-MM-DD"),
  }));

  const groupedMessages = messagesWithDate.reduce((groups, message) => {
    const messageDate = dayjs(message.date).format("YYYY-MM-DD");
    if (!groups[messageDate]) {
      groups[messageDate] = [];
    }
    groups[messageDate].push(message);
    return groups;
  }, {});

  const getDateLabel = (date) => {
    const today = dayjs().format("YYYY-MM-DD");
    const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");

    if (date === today) return "Today";
    if (date === yesterday) return "Yesterday";
    return dayjs(date).format("MMMM D, YYYY");
  };

  return {
    chatRef,
    messagesEndRef,
    groupedMessages,
    getDateLabel,
  };
};

export default useChatLogic;
