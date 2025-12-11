/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
import img1 from "../../assets/images/image.png";
import img2 from "../../assets/images/image1.png";
import { Email } from "@mui/icons-material";
import { fetchUsersRedux } from "../users/actGetUsers/actGetUsers";
import { sendMessageAsync } from "./actSendMes";

const initialState = {
  activeUserId: null,
  selectedChat: {},
  chats: [],
  status: "idle",
  error: null,
  contactInfo: true,
};

const chatInfo = createSlice({
  name: "chatInfo",
  initialState,
  reducers: {
    setActiveUser: (state, action) => {
      state.activeUserId = action.payload; // ✅ تحديث المحادثة النشطة
    },
    sendMessage: (state, action) => {
      const { chatId, message } = action.payload;

      const chatIndex = state.chats.findIndex((chat) => chat.id === chatId);
      if (chatIndex !== -1) {
        const updatedChat = {
          ...state.chats[chatIndex],
          messages: [...state.chats[chatIndex].messages, message],
        };

        state.chats[chatIndex] = updatedChat;

        if (state.selectedChat?.id === chatId) {
          state.selectedChat = updatedChat;
        }
      } else {
        console.warn("Chat not found:", chatId);
      }
    },
    selectChat: (state, action) => {
      state.selectedChat = action.payload;
    },
    setContactInfo: (state, action) => {
      state.contactInfo = action.payload;
    },
    clearNotification: (state, action) => {
      const chatId = action.payload;
      const chat = state.chats.find((c) => c.id === chatId);
      if (chat) {
        chat.Notification = false; // أو 0 لو كانت رقم
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersRedux.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsersRedux.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.chats = action.payload; // ✅ حفظ الدردشات بعد التحميل
      })
      .addCase(fetchUsersRedux.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(sendMessageAsync.fulfilled, (state, action) => {
        const { updatedSender, updatedReceiver } = action.payload;

        const indexSender = state.chats.findIndex(
          (chat) => chat.id === updatedSender.id
        );
        if (indexSender !== -1) {
          state.chats[indexSender] = updatedSender;
        }

        const indexReceiver = state.chats.findIndex(
          (chat) => chat.id === updatedReceiver.id
        );
        if (indexReceiver !== -1) {
          state.chats[indexReceiver] = updatedReceiver;
        }

        // 🔁 حتى نحدث selectedChat برضو
        if (state.selectedChat?.id === updatedSender.id) {
          state.selectedChat = updatedSender; // ✅ كده هيتحدث وتظهر الرسالة مباشرة
        }
      });
  },
});

export const {
  sendMessage,
  setActiveUser,
  selectChat,
  setContactInfo,
  clearNotification,
} = chatInfo.actions;
export default chatInfo.reducer;
