// // src/api/axiosInstance.js
// import axios from "axios";
// import { useSelector } from "react-redux";

// const BASE_URL = "https://echob.runasp.net/api"; // عدل دا للـ URL بتاعك

// const axiosInstance = axios.create({ baseURL: BASE_URL });

// // إضافة التوكن للـ Headers دايمًا
// axiosInstance.interceptors.request.use(
//   (config) => {
//     // const token = localStorage.getItem("token"); // أو من Redux
//   const token = useSelector((state) => state.auth.accessToken);
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default axiosInstance;

// src/api/axiosInstance.js
import axios from "axios";

const BASE_URL = "https://echob.runasp.net/api"; // عدّل دا للـ URL بتاعك

const axiosInstance = axios.create({ baseURL: BASE_URL });

axiosInstance.interceptors.request.use(
  (config) => {
    // ✅ خزن التوكن في localStorage وقت تسجيل الدخول
    const token = localStorage.getItem("token"); // خذه من localStorage بدل useSelector
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
