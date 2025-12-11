import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const actAuthLogIn = createAsyncThunk(
  "auth/actAuthLogIn",
  async (formData, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      const response = await axios.post("http://localhost:5005/login", formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export default actAuthLogIn;
