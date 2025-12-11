import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: {
    fullName: "",
    country: "",
    phoneNumber: "",
    email: "",
    image: "",
    bio: "",
    userId: "",
    Notification: false,
    isFavorite: false,
    isOnline: false,
    messages: [],
  }
};

const userInfoSlice = createSlice({
  name: "userInfo",
  initialState,
  reducers: {
    setFormData: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const {
  setFormData,
  // setFormDataWithEmail,
  setFormSubmitted,
  resetForm,
} = userInfoSlice.actions;

export default userInfoSlice.reducer;
