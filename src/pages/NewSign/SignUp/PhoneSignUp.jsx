// /* eslint-disable react/prop-types */
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as Yup from "yup";
// import { styles } from "./signUp.styles";
// import {
//   CallRounded,
//   EmailRounded,
//   LockOpenOutlined,
//   PersonOutlineOutlined,
// } from "@mui/icons-material";
// import { Box, Button, TextField } from "@mui/material";
// import { useEffect, useState } from "react";
// import UserData from "./UserData";
// import { pstUsersRedux } from "../../../store/users/actPostUsers/actPostUsers";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const phoneSchema = Yup.object().shape({
//   username: Yup.string()
//     .required("Full name is required")
//     .matches(/^[A-Za-z\s]+$/, "Must be only letters and spaces")
//     .min(6, "Too short Name!"),
//   phoneNumber: Yup.string()
//     .required("Phone number is required")
//     .matches(/^[0-9]+$/, "Must be only digits")
//     .min(8, "Must be at least 8 digits"),
//   password: Yup.string()
//     .required("Password is required")
//     .min(8, "Password must be at least 8 characters"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
// });

// const PhoneSignUp = ({ phoneOremail }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [open, setOpen] = useState(false);
//   const [baseData, setBaseData] = useState(null); // بيانات المرحلة الأولى
//   const { loading, error, accessToken } = useSelector((state) => state.auth);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(phoneSchema),
//   });

//   // بعد إدخال المرحلة الأولى
//   const onSubmitHandler = (data) => {
//     console.log(data);
//     setBaseData(data);
//     setOpen(true);
//     try {
//       dispatch(pstUsersRedux(data))
//         .unwrap()
//         .then(() => navigate("/mainLayout", { replace: true }));
//     } catch (error) {
//       console.error("Error submitting data:", error);
//       // يمكنك إضافة عرض رسالة خطأ للمستخدم هنا
//     }
//   };

//   // const handleNext = async (additionalData) => {
//   //   const fullData = {
//   //     ...baseData,
//   //     ...additionalData,
//   //   };

//   //   try {
//   //     await dispatch(pstUsersRedux(fullData))
//   //       .unwrap()
//   //       .then(() => navigate("/mainLayout", { replace: true }));
//   //   } catch (error) {
//   //     console.error("Error submitting data:", error);
//   //     // يمكنك إضافة عرض رسالة خطأ للمستخدم هنا
//   //   }
//   // };

//   useEffect(() => {
//     if (accessToken) {
//       navigate("/mainLayout", { replace: true });
//     }
//   }, [accessToken, navigate]);
//   return (
//     <Box component="form" onSubmit={handleSubmit(onSubmitHandler)}>
//       {/* Input Name */}
//       <Box sx={styles.inputContainer}>
//         <PersonOutlineOutlined sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           variant="outlined"
//           placeholder="Full Name"
//           sx={styles.textField}
//           {...register("username")}
//           error={!!errors.username}
//           helperText={errors.username?.message}
//         />
//       </Box>

//       {/* Input Phone */}
//       <Box
//         sx={{
//           ...styles.inputContainer,
//           display: phoneOremail === "email" ? "none" : "flex",
//         }}
//       >
//         <CallRounded sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           variant="outlined"
//           placeholder="Phone Number"
//           sx={styles.textField}
//           {...register("phoneNumber")}
//           error={!!errors.phoneNumber}
//           helperText={errors.phoneNumber?.message}
//         />
//       </Box>
//       {/* Input Phone */}
//       <Box
//         sx={{
//           ...styles.inputContainer,
//           display: phoneOremail === "phone" ? "none" : "flex",
//         }}
//       >
//         <EmailRounded sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           variant="outlined"
//           placeholder="Email"
//           sx={styles.textField}
//           {...register("email")}
//           error={!!errors.email}
//           helperText={errors.email?.message}
//         />
//       </Box>

//       {/* Password */}
//       <Box sx={styles.inputContainer}>
//         <LockOpenOutlined sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           type="password"
//           variant="outlined"
//           placeholder="Password"
//           sx={styles.textField}
//           {...register("password")}
//           error={!!errors.password}
//           helperText={errors.password?.message}
//         />
//       </Box>

//       {/* Submit Button */}
//       <Button type="submit" sx={styles.buttonSignup}>
//         {loading === "pending" ? "Loading..." : "Sign Up"}
//       </Button>
//       {error && <p>{error}</p>}

//       {/* UserData Dialog */}
//       <UserData
//         open={open}
//         onClose={() => {
//           setOpen(false);
//         }}
//         // onNext={handleNext}
//       />
//     </Box>
//   );
// };

// export default PhoneSignUp;

// /* eslint-disable react/prop-types */
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as Yup from "yup";
// import { styles } from "./signUp.styles";
// import {
//   CallRounded,
//   EmailRounded,
//   LockOpenOutlined,
//   PersonOutlineOutlined,
// } from "@mui/icons-material";
// import { Box, Button, TextField, Typography } from "@mui/material";
// import { useEffect, useState } from "react";
// import UserData from "./UserData";
// import { actPostUser } from "../../../store/register/actPostUser";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const phoneSchema = Yup.object().shape({
//   username: Yup.string()
//     .required("Full name is required")
//     .matches(/^[A-Za-z\s]+$/, "Must be only letters and spaces")
//     .min(6, "Too short Name!"),
//   phoneNumber: Yup.string()
//     .required("Phone number is required")
//     .matches(/^[0-9]+$/, "Must be only digits")
//     .min(8, "Must be at least 8 digits"),
//   password: Yup.string()
//     .required("Password is required")
//     .min(8, "Password must be at least 8 characters")
//     .matches(/[A-Z]/, "Must contain at least one uppercase letter")
//     .matches(/[a-z]/, "Must contain at least one lowercase letter")
//     .matches(/\d/, "Must contain at least one number")
//     .matches(/[@$!%*?&#]/, "Must contain at least one special character"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
// });

// const PhoneSignUp = ({ phoneOremail }) => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [open, setOpen] = useState(false);
//   // const [baseData, setBaseData] = useState(null); // بيانات المرحلة الأولى
//   const { loading, error, accessToken } = useSelector((state) => state.auth);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(phoneSchema),
//   });

//   const onSubmitHandler = (data) => {
//     // فلترة الحقول بحسب النوع المختار
//     const finalData =
//       phoneOremail === "phone"
//         ? {
//             fullName: data.username,
//             userName: data.phoneNumber,
//             password: data.password,
//           }
//         : {
//             fullName: data.username,
//             userName: data.email,
//             password: data.password,
//           };

//     // setBaseData(finalData); // نحتفظ بالداتا للطباعة
//     // setOpen(true); // نفتح المودال إذا محتاجه

//     // نطبع الداتا
//     console.log("Submitted Data:", finalData); // ✅ الطباعة في الكونسول

//     dispatch(actPostUser(finalData))
//       .unwrap()
//       .then(() => {
//         setOpen(true); // يتنفّذ بعد ما الـ request تنجح
//         navigate("/mainLayout", { replace: true }); // ثم نروح للصفحة
//       })
//       .catch((error) => {
//         console.error("Error submitting data:", error);
//         // ممكن تعرض رسالة للمستخدم زي ما اتفقنا
//       });
//   };

//   useEffect(() => {
//     if (accessToken) navigate("/mainLayout", { replace: true });
//   }, [accessToken, navigate]);

//   return (
//     <Box component="form" onSubmit={handleSubmit(onSubmitHandler)}>
//       {/* Input Name */}
//       <Box sx={styles.inputContainer}>
//         <PersonOutlineOutlined sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           variant="outlined"
//           placeholder="Full Name"
//           sx={styles.textField}
//           {...register("username")}
//           error={!!errors.username}
//           helperText={errors.username?.message}
//         />
//       </Box>

//       {/* Input Phone */}
//       {phoneOremail === "phone" && (
//         <Box sx={styles.inputContainer}>
//           <CallRounded sx={{ color: "#505E6F" }} />
//           <TextField
//             fullWidth
//             variant="outlined"
//             placeholder="Phone Number"
//             sx={styles.textField}
//             {...register("phoneNumber")}
//             error={!!errors.phoneNumber}
//             helperText={errors.phoneNumber?.message}
//           />
//         </Box>
//       )}

//       {/* Input Email */}
//       {phoneOremail === "email" && (
//         <Box sx={styles.inputContainer}>
//           <EmailRounded sx={{ color: "#505E6F" }} />
//           <TextField
//             fullWidth
//             variant="outlined"
//             placeholder="Email"
//             sx={styles.textField}
//             {...register("email")}
//             error={!!errors.email}
//             helperText={errors.email?.message}
//           />
//         </Box>
//       )}

//       {/* Input Password */}
//       <Box sx={styles.inputContainer}>
//         <LockOpenOutlined sx={{ color: "#505E6F" }} />
//         <TextField
//           fullWidth
//           type="password"
//           variant="outlined"
//           placeholder="Password"
//           sx={styles.textField}
//           {...register("password")}
//           error={!!errors.password}
//           helperText={errors.password?.message}
//         />
//       </Box>

//       {/* Submit */}
//       <Button
//         type="submit"
//         sx={styles.buttonSignup}
//         disabled={loading === "pending"}
//       >
//         {loading === "pending" ? "Loading..." : "Sign Up"}
//       </Button>

//       {error && (
//         <Typography color="error" mt={1}>
//           {error}
//         </Typography>
//       )}

//       {/* UserData Dialog */}
//       <UserData open={open} onClose={() => setOpen(false)} />

//       {/* Print the submitted data on screen too */}
//       {/* {baseData && (
//         <Box mt={2} p={2} border="1px solid #ccc" borderRadius={2}>
//           <Typography variant="subtitle1">Submitted Data:</Typography>
//           <pre>{JSON.stringify(baseData, null, 2)}</pre>
//         </Box>
//       )} */}
//     </Box>
//   );
// };

// export default PhoneSignUp;

// ----------------------------------------------------
// ----------------------------------------------------
// ----------------------------------------------------

/* eslint-disable react/prop-types */
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { styles } from "./signUp.styles";
import {
  CallRounded,
  EmailRounded,
  LockOpenOutlined,
  PersonOutlineOutlined,
} from "@mui/icons-material";
import { Box, Button, TextField } from "@mui/material";
import { useState } from "react";
import { actPostUser } from "../../../store/register/actPostUser";
import { useDispatch } from "react-redux";
import Verification from "../../../components/common/verification/Verification";

// ✅ مخطط التحقق الخاص برقم الهاتف
const phoneSchema = Yup.object().shape({
  username: Yup.string()
    .required("Full name is required")
    .matches(/^[A-Za-z\s]+$/, "Must be only letters and spaces")
    .min(6, "Too short Name!"),

  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(8, "Must be at least 8 digits"),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/\d/, "Must contain at least one number")
    .matches(/[@$!%*?&#]/, "Must contain at least one special character"),
});

// ✅ مخطط التحقق الخاص بالبريد الإلكتروني
const emailSchema = Yup.object().shape({
  username: Yup.string()
    .required("Full name is required")
    .matches(/^[A-Za-z\s]+$/, "Must be only letters and spaces")
    .min(6, "Too short Name!"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/\d/, "Must contain at least one number")
    .matches(/[@$!%*?&#]/, "Must contain at least one special character"),
});

const PhoneSignUp = ({ phoneOremail }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [receiverValue, setReceiverValue] = useState("");

  // const { loading, error, accessToken } = useSelector((state) => state.auth);

  // ✅ اختيار الـ schema على حسب النوع
  const schema = phoneOremail === "phone" ? phoneSchema : emailSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmitHandler = (data) => {
    const finalData =
      phoneOremail === "phone"
        ? {
            fullName: data.username,
            userName: data.phoneNumber,
            password: data.password,
          }
        : {
            fullName: data.username,
            userName: data.email,
            password: data.password,
          };

    console.log("Submitted Data:", finalData); // ✅ اطبع الداتا
    setReceiverValue(finalData.userName); // 🟢 دا هو الـ receiver

    dispatch(actPostUser(finalData))
      .unwrap()
      .then(() => {
        setOpen(true);
        // navigate("/mainLayout", { replace: true });
      })
      .catch((error) => {
        console.error("Error submitting data:", error);
      });
  };

  return (
    <>
      <Box component="form" onSubmit={handleSubmit(onSubmitHandler)}>
        {/* Input Name */}
        <Box sx={styles.inputContainer}>
          <PersonOutlineOutlined sx={{ color: "#505E6F" }} />
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Full Name"
            sx={styles.textField}
            {...register("username")}
            error={!!errors.username}
            helperText={errors.username?.message}
          />
        </Box>

        {/* Input Phone */}
        {phoneOremail === "phone" && (
          <Box sx={styles.inputContainer}>
            <CallRounded sx={{ color: "#505E6F" }} />
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Phone Number"
              sx={styles.textField}
              {...register("phoneNumber")}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber?.message}
            />
          </Box>
        )}

        {/* Input Email */}
        {phoneOremail === "email" && (
          <Box sx={styles.inputContainer}>
            <EmailRounded sx={{ color: "#505E6F" }} />
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Email"
              sx={styles.textField}
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>
        )}

        {/* Password */}
        <Box sx={styles.inputContainer}>
          <LockOpenOutlined sx={{ color: "#505E6F" }} />
          <TextField
            fullWidth
            type="password"
            variant="outlined"
            placeholder="Password"
            sx={styles.textField}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
        </Box>

        {/* Submit */}
        <Button type="submit" sx={styles.buttonSignup}>
          Sign Up
        </Button>
      </Box>
      <Verification
        open={open}
        setOpen={setOpen}
        receiver={receiverValue} // 🟢 بدل ما تكون هاردكود
      />
    </>
  );
};

export default PhoneSignUp;
