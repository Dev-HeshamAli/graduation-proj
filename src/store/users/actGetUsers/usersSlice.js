import { createSlice } from "@reduxjs/toolkit";
import { fetchUsersRedux } from "./actGetUsers";

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersRedux.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsersRedux.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsersRedux.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
