import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { setFormDataWithEmail } from '../store/userInfo/userInfoSlice';
import { useNavigate } from 'react-router-dom';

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

export const useEmailForm = (onSubmit) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userEmail = useSelector((state) => state.userInfo.dataWithEmail);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
    watch,
    reset
  } = useForm({
    defaultValues: {
      fullName: userEmail?.fullName || "",
      email: userEmail?.email || "",
    },
    resolver: yupResolver(emailSchema),
    mode: 'onChange'
  });

  useEffect(() => {
    setValue({
      fullName: "",
      email: ""
    });
  }, [userEmail, setValue]);

  const handleFormSubmit = (data) => {
    dispatch(setFormDataWithEmail({ dataWithEmail: data }));
    
    if (onSubmit) {
      onSubmit(data);
    }
    
    navigate("/mainLayout");
    return data;
  };
// ==============================handleVerify===================================
  const [showVerification, setShowVerification] = useState(false);

  const handleVerify = async (code) => {
    console.log("Verifying code:", code);
    // هنا يمكنك إضافة API call للتحقق من الكود
    // await verifyCodeAPI(code);
    return true; // true إذا كان الكود صحيحًا
  };

  const handleResend = (receiver) => {
    console.log("Resending code to:", receiver);
    // await resendCodeAPI(receiver);
  };

  return {
    register,
    handleSubmit,
    errors,
    isValid,
    handleFormSubmit,
    email: watch("email"),
    resetForm: reset,
    showVerification,
    setShowVerification,
    handleVerify,
    handleResend
  };
};