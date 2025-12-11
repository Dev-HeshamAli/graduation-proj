import { createSlice } from "@reduxjs/toolkit";
import { sendMessage } from "./actSendMes";
import { getMessagesBetweenUsers } from "./actGetMessages";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
      })
      .addCase(getMessagesBetweenUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getMessagesBetweenUsers.fulfilled, (state, action) => {
        state.messages = action.payload;
        state.status = "succeeded";
      })
      .addCase(getMessagesBetweenUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default chatSlice.reducer;
