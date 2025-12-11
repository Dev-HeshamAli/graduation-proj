import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import {
  CallRounded,
  PersonOutlineOutlined,
  PublicOutlined,
} from "@mui/icons-material";
import { Box, Button, TextField } from "@mui/material";
import CountryField from "./CountryField";
import { styles } from "./signUp.styles";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFormData } from "../../store/userInfo/userInfoSlice";
import useCountries from "../../hooks/useCountries";
import Verification from "../../components/common/verification/Verification";
import UserInfo from "../../components/common/userInfo/UserInfo";

// Schema للتحقق من الصحة
const phoneSchema = Yup.object().shape({
  fullName: Yup.string()
    .required("Full name is required")
    .matches(/^[A-Za-z\s]+$/, "Must be only letters and spaces")
    .min(6, "Too short Name!"),
  country: Yup.string().required("Country is required"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(8, "Must be at least 8 digits"),
});

const PhoneForm = () => {
  const [showVerification, setShowVerification] = useState(false);
  const [showUserInfo, setShowUserInfo] = useState(false);

  const handleVerify = async (code) => {
    console.log("Verifying code:", code);
    setShowUserInfo(true); // افتح نافذة UserInfo بعد التحقق

    // هنا يمكنك إضافة API call للتحقق من الكود
    // return await verifyCodeAPI(code);
  };

  const handleResend = (receiver, newOTP) => {
    console.log("Resending to:", receiver, "New OTP:", newOTP);
    // هنا يمكنك إضافة API call لإعادة الإرسال
    // return await resendCodeAPI(receiver);
  };

  // const navigate = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.userInfo.data);

  const { countries } = useCountries({
    initialData: [],
    enabled: true,
  });
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: userInfo,
    resolver: yupResolver(phoneSchema),
  });

  const selectedCountry = watch("country");

  useEffect(() => {
    setValue("fullName", "");
    setValue("country", "");
    setValue("phoneNumber", "");
  }, [userInfo, setValue]);

  const onSubmitHandler = (data) => {
    const selectedCountry = countries?.find((c) => c.name === data.country);
    setShowVerification(true);

    if (selectedCountry) {
      // الحصول على كود الدولة بدون علامة +
      const countryCode = selectedCountry.callingCode.replace("+", "");

      // بناء regex لاكتشاف إذا كان الرقم يبدأ بكود الدولة (مع أو بدون +)
      const countryCodeRegex = new RegExp(`^\\+?${countryCode}`);

      // إزالة كود الدولة إذا كان موجوداً في البداية
      let cleanPhoneNumber = data.phoneNumber
        .replace(countryCodeRegex, "")
        .replace(/\D/g, "");

      // إذا كان الرقم يبدأ بصفر بعد إزالة كود الدولة، نحذف الصفر
      if (cleanPhoneNumber.startsWith("0")) {
        cleanPhoneNumber = cleanPhoneNumber.substring(1);
      }

      // دمج كود الدولة مع الرقم النظيف (بدون الصفر الأول)
      const fullPhoneNumber = `+${countryCode}${cleanPhoneNumber}`;

      const formData = {
        ...data,
        phoneNumber: fullPhoneNumber,
      };

      dispatch(setFormData(formData));
      // navigate("/mainLayout");

      // onSubmit(formData);
    } else {
      // التعامل مع الحالة عندما لا يتم اختيار دولة
      const cleanPhoneNumber = data.phoneNumber.replace(/\D/g, "");
      const formData = {
        ...data,
        phoneNumber: cleanPhoneNumber,
      };
      dispatch(setFormData(formData));
      // onSubmit(formData);
    }
  };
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
          {...register("fullName")}
          error={!!errors.fullName}
          helperText={errors.fullName?.message}
        />
      </Box>

      {/* Input Country */}
      <Box sx={styles.inputContainer}>
        {!selectedCountry && <PublicOutlined sx={{ color: "#505E6F" }} />}
        <CountryField name="country" control={control} error={errors.country} />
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

      {/* Button */}
      <Button type="submit" sx={styles.buttonSignup}>
        Sign up
      </Button>
      <Verification
        open={showVerification}
        setOpen={setShowVerification}
        receiver={userInfo.phoneNumber}
        onVerify={handleVerify}
        onResend={handleResend}
      />
      <UserInfo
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

export default PhoneForm;
