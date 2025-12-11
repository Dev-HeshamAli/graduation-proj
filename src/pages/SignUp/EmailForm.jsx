import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
// import {
//   setFormData,
//   setFormDataWithEmail,
// } from "../../store/userInfo/userInfoSlice";
import { setFormData } from "../../store/userInfo/userInfoSlice";

import { Box, Button, TextField, Typography } from "@mui/material";
import { EmailOutlined, PersonOutlineOutlined } from "@mui/icons-material";
import { styles } from "./signUp.styles";
import Verification from "../../components/common/verification/Verification";
import GoogleIcon from "../../assets/icons/GoogleIcon";
import UserInfo from "../../components/common/userInfo/UserInfo";

/* eslint-disable react/prop-types */
const emailSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("Full name is required")
    .matches(/^[A-Za-z]+$/, "Must be only letters")
    .min(6, "Too short Name!"),
  email: Yup.string()
    .required("Email is required")
    .matches(
      /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
      "Invalid email address"
    )
    .email("Invalid email format"),
});
const EmailForm = ({ onSubmit }) => {
  const [showUserInfo, setShowUserInfo] = useState(false);
  const [showVerification, setShowVerification] = useState(false);
  const userInfo = useSelector((state) => state.userInfo.data);
  const handleVerify = async (code) => {
    console.log("Verifying code:", code);
    setShowUserInfo(true); // افتح نافذة UserInfo بعد التحقق

    // هنا يمكنك إضافة API call للتحقق من الكود
    // return await verifyCodeAPI(code);
  };

  const handleResend = (receiver) => {
    console.log("Resending code to:", receiver);
    // هنا يمكنك إضافة API call لإعادة الإرسال
    // return await resendCodeAPI(receiver);
  };
  const userEmail = useSelector((state) => state.userInfo.data);
  // const userInfo = useSelector((state) => state.userInfo.data);

  const dispatch = useDispatch();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: userEmail.fullName || "",
      email: userEmail.email || "",
    },
    resolver: yupResolver(emailSchema),
  });

  useEffect(() => {
    setValue("fullName", "");
    setValue("email", "");
  }, [userEmail, setValue]);

  const handleFormSubmit = (data) => {
    setShowVerification(true);

    // إرسال البيانات إلى Redux store
    dispatch(setFormData(data));
    // استدعاء الدالة onSubmit الأصلية إذا كانت موجودة
    if (onSubmit) {
      onSubmit(data);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
      {/* Input Name */}
      <Box sx={styles.inputContainer}>
        <PersonOutlineOutlined sx={{ color: "#505E6F" }} />
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Full Name"
          sx={styles.textField}
          {...register("fullName")}
          error={!!errors.fullName}
          helperText={errors.fullName?.message}
        />
      </Box>
      {/* Input Email */}
      <Box sx={styles.inputContainer}>
        <EmailOutlined sx={{ color: "#505E6F" }} />
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Email Address"
          sx={styles.textField}
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
      </Box>
      {/* Button */}
      <Button type="submit" sx={styles.buttonSignup}>
        Sign up
      </Button>
      <Box sx={{ position: "relative" }}>
        <Typography sx={styles.orDivider}>OR</Typography>
      </Box>
      <Button sx={styles.googleButton} startIcon={<GoogleIcon />}>
        Sign Up With Google
      </Button>
      <Verification
        open={showVerification}
        setOpen={setShowVerification}
        receiver={userInfo.email}
        onVerify={handleVerify}
        onResend={handleResend}
      />
      <UserInfo
        email={true}
        open={showUserInfo}
        onClose={() => setShowUserInfo(false)}
        onSave={(userData) => {
          console.log("Saved user info:", userData);
          // هنا تقدر تحفظ البيانات بالـ Redux مثلاً أو تكمل أي خطوة إضافية
          setShowUserInfo(false);
        }}
      />
    </Box>
  );
};

export default EmailForm;
