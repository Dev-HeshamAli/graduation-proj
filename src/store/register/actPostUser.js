// src/store/users/actPostUser.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://echob.runasp.net/api/Auth/register"; 

export const actPostUser = createAsyncThunk(
  "users/actPostUser",
  async (userData, thunkAPI) => {
    try {
      const response = await axios.post(`${BASE_URL}`, userData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);
