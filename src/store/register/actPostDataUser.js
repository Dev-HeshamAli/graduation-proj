// // actPostDataUser.js
// import { createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const BASE_URL = "https://echob.runasp.net/api/Account/profile"; // رابط الـ API

// export const actPostDataUser = createAsyncThunk(
//   "users/actPostDataUser",
//   async (userData, thunkAPI) => {
//     try {
//       const response = await axios.put(BASE_URL, userData, {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data || error.message
//       );
//     }
//   }
// );
// --------------------------------------------------------
// src/store/register/actPostDataUser.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const actPostDataUser = createAsyncThunk(
  "users/actPostDataUser",
  async (userData, thunkAPI) => {
    try {
      // استخرج التوكن من auth slice
      const state = thunkAPI.getState();
      const token = state.otp.accessToken; // ✅ جلب التوكن من الـ store
      console.log("Token:", token);
      

      const response = await axios.put(
        "https://echob.runasp.net/api/Account/profile",
        userData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ أضف التوكن
          },
        }
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

// --------------------------------------------------------

// // actPostDataUser.js
// import { createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const BASE_URL = "https://echob.runasp.net/api/Account/profile";

// export const actPostDataUser = createAsyncThunk(
//   "users/actPostDataUser",
//   async (userData, thunkAPI) => {
//     const state = thunkAPI.getState();
//     const token = state.auth.accessToken; // خد التوكن من الـ state

//     try {
//       const response = await axios.put(BASE_URL, userData, {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`, // أضفنا التوكن هنا ✅
//         },
//       });
//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data || error.message
//       );
//     }
//   }
// );



// // src/store/register/actPostDataUser.js
// import { createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const BASE_URL = "https://echob.runasp.net/api/Account/profile";

// export const actPostDataUser = createAsyncThunk(
//   "users/actPostDataUser",
//   async (userData, thunkAPI) => {
//     try {
//       const state = thunkAPI.getState();
//       const token = state.auth.accessToken; // توكن من سلايس auth
  
//       const response = await axios.put(
//         BASE_URL,
//         userData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`, // ⬅ أضف التوكن هنا
//           },
//         }
//       );

//       return response.data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data || error.message
//       );
//     }
//   }
// );

