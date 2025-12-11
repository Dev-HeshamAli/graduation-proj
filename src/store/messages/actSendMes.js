import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async (messageData) => {
    const response = await axios.post("http://localhost:3000/messages", messageData);
    return response.data;
  }
);
