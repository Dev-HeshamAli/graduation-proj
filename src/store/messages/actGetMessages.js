// store/messages/actGetMessages.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getMessagesBetweenUsers = createAsyncThunk(
  "chat/getMessages",
  async ({ currentUserId, selectedUserId }) => {
    const res = await axios.get("http://localhost:3000/messages");

    // رجع الرسائل بين الطرفين فقط
    console.log(res.data);
    return res.data.filter(
      (msg) =>
        (msg.sender === currentUserId && msg.receiver === selectedUserId) ||
        (msg.sender === selectedUserId && msg.receiver === currentUserId)
    );
    
  }
);
