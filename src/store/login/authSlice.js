import { createSlice } from "@reduxjs/toolkit";
import { actAuthLogIn } from "./actAuthLogIn"; // لو عندك ثنك للمصادقة

const initialState = {
  accessToken: null,
  user: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.accessToken = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(actAuthLogIn.pending, (state) => {
        state.status = "loading";
      })
      .addCase(actAuthLogIn.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.accessToken = action.payload.accessToken; // استخرج التوكن من الريسبونس
        state.user = action.payload.user; // استخرج بيانات المستخدم
      })
      .addCase(actAuthLogIn.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
