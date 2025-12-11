import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { sendMessageAsync } from "../store/ChatInfo/actSendMes";

const useSender = () => {
  const dispatch = useDispatch();

  // ✅ جلب البيانات مباشرة من Redux
  const selectedChat = useSelector((state) => state.chatInfo.selectedChat);
  const authUser = useSelector((state) => state.auth.user);

  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat || !selectedChat.id) return;

    const now = new Date();
    const messageData = {
      text: newMessage,
      isMe: true,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      status: false,
    };

    dispatch(
      sendMessageAsync({
        senderId: selectedChat.id,
        receiverId: authUser.id,
        message: messageData,
      })
    );

    setNewMessage("");
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSendMessage();
    }
  };

  const inputRef = useRef(null);

  // ✅ Focus على input لما تتغير المحادثة
  useEffect(() => {
    if (selectedChat && inputRef.current) {
      inputRef.current.focus();
    }
  }, [selectedChat]);

  return {
    newMessage,
    setNewMessage,
    handleSendMessage,
    handleKeyPress,
    inputRef,
    selectedChat, // ✅ تحديث تلقائي من Redux
  };
};

export default useSender;
