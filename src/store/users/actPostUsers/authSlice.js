// features/userForm/userFormSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { pstUsersRedux } from "./actPostUsers";
import actAuthLogIn from "./actAuthLogIn";

const initialState = {
  user: [],
  status: "idle",
  error: null,
  accessToken: null,

};

const postUsers = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(pstUsersRedux.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(pstUsersRedux.fulfilled, (state, action) => {
      state.user = action.payload;
      state.status = "succeeded";
    });
    builder.addCase(pstUsersRedux.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    });
      // login
      builder.addCase(actAuthLogIn.pending, (state) => {
        state.loading = "pending";
        state.error = null;
      });
      builder.addCase(actAuthLogIn.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.accessToken = action.payload.accessToken;
        state.user = action.payload.user;
      });
      builder.addCase(actAuthLogIn.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message;
      });
  },
});

export const { logout } = postUsers.actions;
export default postUsers.reducer;
