import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { styles } from "./signUp.styles";
import {
  CallRounded,
  LockOpenOutlined,
  PersonOutlineOutlined,
} from "@mui/icons-material";
import { Box, Button, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import UserData from "./UserData";
import { pstUsersRedux } from "../../store/users/actPostUsers/actPostUsers";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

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
    .min(8, "Password must be at least 8 characters"),
});

const PhoneSignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [baseData, setBaseData] = useState(null); // بيانات المرحلة الأولى
  const { loading, error, accessToken } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(phoneSchema),
  });

  // بعد إدخال المرحلة الأولى
  const onSubmitHandler = (data) => {
    setBaseData(data);
    setOpen(true);
  };

  const handleNext = async (additionalData) => {
    const fullData = {
      ...baseData,
      ...additionalData,
    };

    try {
      await dispatch(pstUsersRedux(fullData))
        .unwrap()
        .then(() => navigate("/mainLayout", { replace: true }));
    } catch (error) {
      console.error("Error submitting data:", error);
      // يمكنك إضافة عرض رسالة خطأ للمستخدم هنا
    }
  };

  useEffect(() => {
    if (accessToken) {
      navigate("/mainLayout", { replace: true });
    }
  }, [accessToken, navigate]);
  return (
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

      {/* Submit Button */}
      <Button type="submit" sx={styles.buttonSignup}>
        {loading === "pending" ? "Loading..." : "Sign Up"}
      </Button>
      {error && <p>{error}</p>}

      {/* UserData Dialog */}
      <UserData
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        onNext={handleNext}
      />
    </Box>
  );
};

export default PhoneSignUp;
