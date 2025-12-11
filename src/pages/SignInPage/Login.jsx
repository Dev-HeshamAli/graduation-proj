import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { styles } from "./signIn.styles";
import { EmailOutlined, LockOpenOutlined } from "@mui/icons-material";
import { Box, Button, TextField } from "@mui/material";
import actAuthLogIn from "../../store/users/actPostUsers/actAuthLogIn";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const phoneSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters"),
});

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
    dispatch(actAuthLogIn(data))
      .unwrap()
      .then(() => navigate("/mainLayout", { replace: true }));
  };

  useEffect(() => {
    if (accessToken) {
      navigate("/mainLayout", { replace: true });
    }
  }, [accessToken, navigate]);
  return (
    <Box component="form" onSubmit={handleSubmit(onSubmitHandler)}>
      {/* Input Phone */}
      <Box sx={styles.inputContainer}>
        <EmailOutlined sx={{ color: "#505E6F" }} />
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
        {loading === "pending" ? "Loading..." : "Sign In"}
      </Button>
      {error && <p>{error}</p>}
    </Box>
  );
};

export default Login;
