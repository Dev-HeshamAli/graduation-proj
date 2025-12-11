import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://echob.runasp.net/api/Auth/login"; // رابط تسجيل الدخول

export const actAuthLogIn = createAsyncThunk(
  "auth/actAuthLogIn",
  async (credentials, thunkAPI) => {
    try {
      const response = await axios.post(
        BASE_URL,
        {
          userName: credentials.userName,
          password: credentials.password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      // 📍 بافترض إن الـ API بيرجع { accessToken: "...", user: { ... } }
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);
