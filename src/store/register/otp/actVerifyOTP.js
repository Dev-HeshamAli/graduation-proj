// src/store/auth/actVerifyOTP.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const actVerifyOTP = createAsyncThunk(
  "auth/actVerifyOTP",
  async ({ userName, otp }, thunkAPI) => {
    try {
      const response = await axios.post(
        "https://echob.runasp.net/api/Auth/verify-account", // ⬅ رابط الـ API
        { userName, otp }, // الجسم حسب ما الـ API محتاجه بالضبط
        { headers: { "Content-Type": "application/json" } }
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);
