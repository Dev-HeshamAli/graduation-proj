// src/store/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { actVerifyOTP } from "./actVerifyOTP";

const initialState = {
  user: null,
  isAuthenticated: false,
  accessToken: null,       // لتخزين التوكن
  expirationTime: null,    // لتخزين تاريخ انتهاء التوكن
  otpLoading: false,
  otpError: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actVerifyOTP.pending, (state) => {
        state.otpLoading = true;
        state.otpError = null;
      })
      .addCase(actVerifyOTP.fulfilled, (state, action) => {
        state.otpLoading = false;
        state.isAuthenticated = true;

        // ✅ هنا بنخزن التوكن وتاريخ الإنتهاء من الـ payload
        state.accessToken = action.payload.token.token;
        state.expirationTime = action.payload.token.expirationTime;

        // ✅ ممكن تخزن بعض البيانات من claims زي اسم المستخدم
        const payload = JSON.parse(atob(action.payload.token.token.split('.')[1]));
        state.user = payload.FullName || payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
      })
      .addCase(actVerifyOTP.rejected, (state, action) => {
        state.otpLoading = false;
        state.otpError = action.payload || "Error verifying OTP.";
      });
  },
});

export default authSlice.reducer;
