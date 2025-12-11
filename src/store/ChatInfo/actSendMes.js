// // sendMessage.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:5005";
// export const sendMessageAsync = createAsyncThunk(
//   "messages/sendMessage",
//   async ({ chatId, message }, thunkAPI) => {
//     try {
//       const response = await axios.get(`${BASE_URL}/users/${chatId}`);
//       const user = response.data;
//       const updatedMessages = [...user.messages, message];

//       const updatedUser = {
//         ...user,
//         messages: updatedMessages,
//       };

//       await axios.patch(`${BASE_URL}/users/${chatId}`, {
//         messages: updatedMessages,
//       });

//       return updatedUser; // ✅ رجّع المستخدم المعدل
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const sendMessageAsync = createAsyncThunk(
  "messages/sendMessage",
  async ({ senderId, receiverId, message }, thunkAPI) => {
    try {
      const timestamp = {
        ...message,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // 1. هات بيانات الطرفين
      const senderRes = await axios.get(`${BASE_URL}/users/${senderId}`);
      const receiverRes = await axios.get(`${BASE_URL}/users/${receiverId}`);

      const sender = senderRes.data;
      const receiver = receiverRes.data;

      // 2. عدل رسايل كل طرف
      const newSenderMsg = { ...timestamp, isMe: true, status: false };
      const newReceiverMsg = { ...timestamp, isMe: false };

      const updatedSender = {
        ...sender,
        messages: [...sender.messages, newSenderMsg],
      };

      const updatedReceiver = {
        ...receiver,
        messages: [...receiver.messages, newReceiverMsg],
      };

      // 3. ابعت الـ patch للطرفين
      await axios.patch(`${BASE_URL}/users/${senderId}`, {
        messages: updatedSender.messages,
      });
      await axios.patch(`${BASE_URL}/users/${receiverId}`, {
        messages: updatedReceiver.messages,
      });

      return{ updatedSender, updatedReceiver};
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);
