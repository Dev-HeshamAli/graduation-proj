import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// const BASE_URL = "http://localhost:5005";

// export const pstUsersRedux = createAsyncThunk(
//   "users/postUsers",
//   async (userData) => {
//     const res = await axios.post(`${BASE_URL}/users`, userData);
//     console.log(res);
//     return res.data.users;
//   }
// );


// export const pstUsersRedux = createAsyncThunk(
// "users/postUsers",  async (userData, thunkAPI) => {
//     const { rejectWithValue } = thunkAPI;
//     try {
//       const response = await axios.post("http://localhost:5005/register", userData);
//       return response.data;

//     } catch (error) {
//       return rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

// عدّل الدالة لتسجيل البيانات الأساسية فقط أولاً
export const pstUsersRedux = createAsyncThunk(
  "users/postUsers", 
  async (userData, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      // أرسل البيانات الأساسية فقط للتجربة
      
      const response = await axios.post("http://localhost:5005/register", userData);
      return response.data;
    } catch (error) {
      console.error("Error details:", error.response?.data); // سجل تفاصيل الخطأ
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// import { createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";
// import { resetForm } from "./postUsers";

// const BASE_URL = "http://localhost:5005";

// export const postUserData = createAsyncThunk(
//   "userForm/postUserData",
//   async (userData, { dispatch }) => {
//     const res = await axios.post(`${BASE_URL}/users`, userData);
//     dispatch(resetForm()); // امسح البيانات بعد الإرسال
//     return res.data;
//   }
// );
