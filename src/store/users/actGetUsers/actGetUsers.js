
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:5005";


// export const fetchUsersRedux = createAsyncThunk(
//   "users/fetchUsers",
//   async () => {
//     const res = await axios.get(`${BASE_URL}/users`);
//     return res.data;
//   }
// );

export const fetchUsersRedux = createAsyncThunk("users/fetchUsers", async (thunkAPI) => {
  try {
    const response = await axios.get(`${BASE_URL}/users`);
    return response.data;
  } catch (error) {
    console.error("Error details:", error.response?.data); // سجل تفاصيل الخطاء
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});
  

// export const pstUsersRedux = createAsyncThunk(
//   "users/postUsers", 
//   async (userData, thunkAPI) => {
//     const { rejectWithValue } = thunkAPI;
//     try {
//       // أرسل البيانات الأساسية فقط للتجربة
      
//       const response = await axios.post("http://localhost:5005/register", userData);
//       return response.data;
//     } catch (error) {
//       console.error("Error details:", error.response?.data); // سجل تفاصيل الخطأ
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );