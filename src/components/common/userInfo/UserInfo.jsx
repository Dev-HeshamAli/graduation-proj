
/* eslint-disable react/prop-types */
import { useState, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Button,
  Box,
  TextField,
  Avatar,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { userInfoStyles } from "./userInfoStyles";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFormData } from "../../../store/userInfo/userInfoSlice";
import { pstUsersRedux } from "../../../store/users/actPostUsers/actPostUsers";

// Validation Schema
const validationSchema = (email) =>
  Yup.object({
    userId: Yup.string()
      .required("User ID is required")
      .min(3, "Too short!")
      .max(20, "Too long!"),
    bio: Yup.string().max(100, "Bio too long!").required("Bio is required"),
    email: email
      ? Yup.string().notRequired()
      : Yup.string()
          .email("Please enter a valid email address")
          .required("Email is required"),
    phone: email
      ? Yup.string()
          .required("Phone number is required")
          .matches(/^\+?[0-9]\d{7,14}$/, "Phone number is not valid")
      : Yup.string().notRequired(),
  });

export default function UserInfo({ open, onClose, onSave, email }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const allData = useSelector((state) => state.userInfo.data);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const formik = useFormik({
    initialValues: {
      userId: "",
      bio: "",
      email: "",
      phone: "",
    },
    validationSchema: validationSchema(email),
    validateOnMount: true,
    validateOnChange: true,
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // عند رفع الصورة:
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result;
        setPreviewUrl(base64Image); // للعرض
        setSelectedFile(base64Image); // خزّن الـ base64 في store
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = () => {
    if (!formik.isValid) {
      formik.setTouched({
        userId: true,
        bio: true,
        email: true,
        phone: true,
      });
      return;
    }

    const formValues = { ...formik.values };

    // فلترة الحقول حسب وجود email
    if (email) {
      delete formValues.email;
    } else {
      delete formValues.phone;
    }
    if (formValues.phone) {
      formValues.phoneNumber = formValues.phone;
      delete formValues.phone;
    }
    // إعداد البيانات النهائية
    const cleanedUserData = {
      ...formValues,
      image: selectedFile || "",
    };

    // حذف phone/email الفارغ من allData لو موجود
    const finalData = {
      ...allData,
      ...cleanedUserData,
    };
    if (finalData.phone === "") {
      delete finalData.phone;
    }
    if (finalData.email === "") {
      delete finalData.email;
    }

    dispatch(setFormData(finalData));
    dispatch(pstUsersRedux(finalData));
    onSave?.(finalData);
    onClose();
    navigate("/mainLayout");
  };

  return (
    <Dialog open={open} sx={userInfoStyles.dialog}>
      <DialogTitle>
        <Typography
          sx={{
            color: "#212529",
            fontSize: "32px",
            fontWeight: "500",
            fontFamily: "Poppins",
            pb: 2,
            borderBottom: "1px solid #CED4DA",
          }}
        >
          User Info
        </Typography>
      </DialogTitle>

      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
        />
        <Box sx={userInfoStyles.uploadButton} onClick={handleUploadClick}>
          {previewUrl ? (
            <Avatar
              src={previewUrl}
              sx={{
                width: 110,
                height: 110,
                margin: "0 auto",
                border: "1px solid #d4d5d6",
              }}
            />
          ) : (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 100,
                height: 100,
                border: "2px dashed #ddd",
                borderRadius: "50%",
                cursor: "pointer",
                "&:hover": {
                  borderColor: "#1DA1F2",
                },
              }}
            >
              <CloudUploadIcon sx={{ fontSize: 40, color: "gray" }} />
            </Box>
          )}
        </Box>
        <Typography
          sx={{
            color: "#212529",
            fontSize: "14px",
            fontFamily: "Poppins",
            fontWeight: "400",
          }}
        >
          Upload Profile Photo
        </Typography>
      </Box>

      <DialogContent>
        {/* User ID */}
        <Typography
          sx={{
            color: "#212529",
            fontSize: "19px",
            fontWeight: "400",
            fontFamily: "Poppins",
            mb: 1,
          }}
        >
          User Id
        </Typography>
        <TextField
          fullWidth
          name="userId"
          value={formik.values.userId}
          onChange={formik.handleChange}
          placeholder="@username"
          onBlur={formik.handleBlur}
          error={formik.touched.userId && Boolean(formik.errors.userId)}
          helperText={formik.touched.userId && formik.errors.userId}
          sx={{
            mb: 2,
            width: "100%",
            bgcolor: "#ECF0F6",
            borderRadius: "10px",
            "& fieldset": { border: "none" },
            fontFamily: "Poppins",
            "& .MuiInputBase-input": {
              color: "#70859C",
              fontFamily: "Poppins",
            },
          }}
        />

        {/* Bio */}
        <Typography
          sx={{
            color: "#212529",
            fontSize: "19px",
            fontWeight: "400",
            fontFamily: "Poppins",
            mb: 1,
          }}
        >
          Bio
        </Typography>
        <TextField
          fullWidth
          name="bio"
          value={formik.values.bio}
          onChange={formik.handleChange}
          placeholder="Write your bio"
          onBlur={formik.handleBlur}
          error={formik.touched.bio && Boolean(formik.errors.bio)}
          helperText={formik.touched.bio && formik.errors.bio}
          sx={{
            mb: 3,
            width: "100%",
            bgcolor: "#ECF0F6",
            borderRadius: "10px",
            "& fieldset": { border: "none" },
            fontFamily: "Poppins",
            "& .MuiInputBase-input": {
              color: "#70859C",
              fontFamily: "Poppins",
            },
          }}
        />

        {/* Email or Phone */}
        {email ? (
          <>
            <Typography
              sx={{
                color: "#212529",
                fontSize: "19px",
                fontWeight: "400",
                fontFamily: "Poppins",
                mb: 1,
              }}
            >
              Phone Number
            </Typography>
            <TextField
              fullWidth
              name="phone"
              placeholder="Write Phone Number"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
              sx={{
                mb: 2,
                width: "100%",
                bgcolor: "#ECF0F6",
                borderRadius: "10px",
                "& fieldset": { border: "none" },
                fontFamily: "Poppins",
                "& .MuiInputBase-input": {
                  color: "#70859C",
                  fontFamily: "Poppins",
                },
              }}
            />
          </>
        ) : (
          <>
            <Typography
              sx={{
                color: "#212529",
                fontSize: "19px",
                fontWeight: "400",
                fontFamily: "Poppins",
                mb: 1,
              }}
            >
              Email
            </Typography>
            <TextField
              fullWidth
              name="email"
              placeholder="Write your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              sx={{
                mb: 2,
                width: "100%",
                bgcolor: "#ECF0F6",
                borderRadius: "10px",
                "& fieldset": { border: "none" },
                fontFamily: "Poppins",
                "& .MuiInputBase-input": {
                  color: "#70859C",
                  fontFamily: "Poppins",
                },
              }}
            />
          </>
        )}

        <Box sx={userInfoStyles.buttonContainer}>
          <Button
            sx={{
              color: "#212529",
              fontFamily: "Poppins",
              textTransform: "capitalize",
              height: "40px",
              px: 2,
              borderRadius: "10px",
              border: "1px solid #d4d5d6",
            }}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            sx={{
              bgcolor: "#4EB3E7",
              "&:hover": { bgcolor: "#3a9fd1" },
              color: "white",
              fontFamily: "Poppins",
              borderRadius: "10px",
              height: "40px",
              px: 4,
              textTransform: "capitalize",
            }}
            disabled={!formik.isValid}
          >
            Next
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
