/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
// import UserInfo from "../components/common/userInfo/UserInfo";

export const useVerification = (receiver, onClose, onVerify, onResend) => {
  // const [userInfo, setUserInfo] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [generatedOTP, setGeneratedOTP] = useState("");

  // توليد OTP عشوائي عند التحميل
  useEffect(() => {
    generateNewOTP();
  }, []);

  const generateNewOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOTP(otp);
    console.log("Generated OTP (for development):", otp); // فقط لأغراض التطوير
    return otp;
  };

  const formik = useFormik({
    initialValues: {
      code: "",
    },
    validationSchema: Yup.object({
      code: Yup.string()
        .required("Code is required")
        .matches(/^\d{6}$/, "Code must be exactly 6 digits"),
    }),
    // onSubmit: async (values) => {
    //   if (values.code === generatedOTP) {
    //     await onVerify(values.code);
    //     onClose();
    //       // <UserInfo open={userInfo} setOpen={setUserInfo} />;
    //   } else {
    //     formik.setFieldError("code", "Invalid verification code");
    //   }
    // },
    onSubmit: async (values) => {
      try {
        if (values.code === generatedOTP) {
          await onVerify(values.code); // تنفيذ الدالة المقدمة من الأب
          onClose(); // إغلاق نافذة التحقق
          return true; // إرجاع نجاح العملية
        } else {
          formik.setFieldError("code", "Invalid verification code");
          return false; // إرجاع فشل العملية
        }
      } catch (error) {
        formik.setFieldError("code", "Verification failed");
        return false;
      }
    },
  });

  const handleResendOTP = () => {
    const newOTP = generateNewOTP();
    setTimeLeft(120);
    setIsResendDisabled(true);
    onResend(receiver, newOTP); // إرسال الـ OTP الجديد

    setTimeout(() => {
      setIsResendDisabled(false);
    }, 30000);
  };

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return {
    formik,
    timeLeft: formatTime(timeLeft),
    isResendDisabled,
    handleResendOTP,
    generatedOTP, // للاستخدام في الاختبارات
  };
};
