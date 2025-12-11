// src/store/users/usersSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { actPostUser } from "./actPostUser";

const initialState = {
  users: [],
  status: "idle",
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actPostUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(actPostUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users.push(action.payload); // أضف المستخدم الناجح للآري
      })
      .addCase(actPostUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default usersSlice.reducer;
