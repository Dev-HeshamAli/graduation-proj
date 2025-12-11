// /* eslint-disable react/prop-types */
// import { useState } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Box,
//   Avatar,
//   IconButton,
//   Typography,
// } from "@mui/material";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import { userDataStyles } from "./userDataStyles";

// // Yup Schema
// const schema = yup.object().shape({
//   userId: yup.string().required("User ID is required"),
//   bio: yup.string().max(250, "Bio must be less than 250 characters"),
//   email: yup.string().email("Invalid email").required("Email is required"),
// });

// const UserData = ({ open, onClose, onNext }) => {
//   const [imagePreview, setImagePreview] = useState(null);
//   const {
//     control,
//     handleSubmit,
//     formState: { errors, isValid },
//     setValue,
//   } = useForm({
//     defaultValues: {
//       fullName: "",
//       bio: "",
//       profilePictureUrl: null,
//       dateOfBirth: "",
//     },
//     resolver: yupResolver(schema),
//     mode: "onChange",
//   });

//   // const onSubmit = async (data) => {
//   //   try {
//   //     await onNext(data); // انتظر انتهاء إرسال البيانات
//   //     onClose(); // ثم أغلق النافذة
//   //   } catch (error) {
//   //     console.error("Error submitting data:", error);
//   //   }
//   // };
//   const onSubmit = async (data) => {
//     console.log(data);

//     try {
//       // await onNext(data); // انتظر انتهاء إرسال البيانات
//       // onClose(); // ثم أغلق النافذة
//     } catch (error) {
//       console.error("Error submitting data:", error);
//     }
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     // السماح فقط بالصور
//     const validTypes = ["image/jpeg", "image/png", "image/jpg"];
//     if (!validTypes.includes(file.type)) {
//       alert("الرجاء اختيار صورة بصيغة JPG أو PNG فقط.");
//       return;
//     }

//     const reader = new FileReader();

//     reader.onloadend = () => {
//       const base64Image = reader.result;
//       setImagePreview(base64Image); // للعرض
//       setValue("image", base64Image); // للتخزين في الفورم
//     };

//     reader.onerror = () => {
//       alert("حدث خطأ أثناء تحميل الصورة. حاول مرة أخرى.");
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <Dialog
//       open={open}
//       onClose={onClose}
//       fullWidth
//       maxWidth="sm"
//       sx={userDataStyles.dialog}
//     >
//       <DialogTitle
//         sx={{
//           color: "#212529",
//           fontSize: "32px",
//           fontWeight: "500",
//           fontFamily: "Poppins",
//           pb: 2,
//           borderBottom: "1px solid #CED4DA",
//         }}
//       >
//         User Info
//       </DialogTitle>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <DialogContent>
//           <Box display="flex" justifyContent="center" mb={2}>
//             <input
//               accept="image/*"
//               style={{ display: "none" }}
//               id="upload-photo"
//               type="file"
//               onChange={handleImageUpload}
//             />
//             <label
//               htmlFor="upload-photo"
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//               }}
//             >
//               <IconButton component="span">
//                 {imagePreview ? (
//                   <Avatar
//                     src={imagePreview}
//                     sx={{
//                       margin: "0 auto",
//                       border: "1px solid #d4d5d6",
//                       width: 110,
//                       height: 110,
//                     }}
//                   />
//                 ) : (
//                   <Box
//                     sx={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       width: 100,
//                       height: 100,
//                       border: "2px dashed #ddd",
//                       borderRadius: "50%",
//                       cursor: "pointer",
//                       "&:hover": {
//                         borderColor: "#1DA1F2",
//                       },
//                     }}
//                   >
//                     <CloudUploadIcon sx={{ fontSize: 40, color: "gray" }} />
//                   </Box>
//                 )}
//               </IconButton>
//               <Typography
//                 sx={{
//                   color: "#212529",
//                   fontSize: "14px",
//                   fontFamily: "Poppins",
//                   fontWeight: "400",
//                 }}
//               >
//                 Upload Profile Photo
//               </Typography>
//             </label>
//           </Box>
//           {/* User ID */}
//           <>
//             <Typography
//               sx={{
//                 color: "#212529",
//                 fontSize: "19px",
//                 fontWeight: "400",
//                 fontFamily: "Poppins",
//               }}
//             >
//               Full Name
//             </Typography>
//             <Controller
//               name="userId"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   fullWidth
//                   placeholder="Full Name"
//                   {...field}
//                   error={!!errors.userId}
//                   helperText={errors.userId?.message}
//                   sx={{
//                     mb: 2,
//                     width: "100%",
//                     bgcolor: "#ECF0F6",
//                     borderRadius: "10px",
//                     "& fieldset": { border: "none" },
//                     fontFamily: "Poppins",
//                     "& .MuiInputBase-input": {
//                       color: "#70859C",
//                       fontFamily: "Poppins",
//                     },
//                   }}
//                 />
//               )}
//             />
//           </>
//           {/* Bio */}
//           <>
//             <Typography
//               sx={{
//                 color: "#212529",
//                 fontSize: "19px",
//                 fontWeight: "400",
//                 fontFamily: "Poppins",
//                 ml: 1,
//               }}
//             >
//               Bio
//             </Typography>
//             <Controller
//               name="bio"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   fullWidth
//                   placeholder="Write your bio"
//                   multiline
//                   rows={3}
//                   {...field}
//                   error={!!errors.bio}
//                   helperText={errors.bio?.message}
//                   sx={{
//                     mb: 2,
//                     width: "100%",
//                     bgcolor: "#ECF0F6",
//                     borderRadius: "10px",
//                     "& fieldset": { border: "none" },
//                     fontFamily: "Poppins",
//                     "& .MuiInputBase-input": {
//                       color: "#70859C",
//                       fontFamily: "Poppins",
//                     },
//                   }}
//                 />
//               )}
//             />
//           </>
//           {/* Email */}
//           <>
//             <Typography
//               sx={{
//                 color: "#212529",
//                 fontSize: "19px",
//                 fontWeight: "400",
//                 fontFamily: "Poppins",
//               }}
//             >
//               Date of Birth
//             </Typography>
//             <Controller
//               name="email"
//               control={control}
//               render={({ field }) => (
//                 <TextField
//                   fullWidth
//                   placeholder="Write your date of birth"
//                   {...field}
//                   error={!!errors.email}
//                   helperText={errors.email?.message}
//                   sx={{
//                     mb: 3,
//                     width: "100%",
//                     bgcolor: "#ECF0F6",
//                     borderRadius: "10px",
//                     "& fieldset": { border: "none" },
//                     fontFamily: "Poppins",
//                     "& .MuiInputBase-input": {
//                       color: "#70859C",
//                       fontFamily: "Poppins",
//                     },
//                   }}
//                 />
//               )}
//             />
//           </>
//         </DialogContent>

//         <DialogActions>
//           <Button
//             sx={{
//               color: "#212529",
//               fontFamily: "Poppins",
//               textTransform: "capitalize",
//               height: "40px",
//               px: 2,
//               borderRadius: "10px",
//               border: "1px solid #d4d5d6",
//             }}
//             onClick={onClose}
//           >
//             Cancel
//           </Button>
//           <Button
//             sx={{
//               bgcolor: "#4EB3E7",
//               "&:hover": { bgcolor: "#3a9fd1" },
//               color: "white",
//               fontFamily: "Poppins",
//               borderRadius: "10px",
//               height: "40px",
//               px: 4,
//               textTransform: "capitalize",
//             }}
//             type="submit"
//             disabled={!isValid}
//             variant="contained"
//           >
//             Next
//           </Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   );
// };

// export default UserData;

// /* eslint-disable react/prop-types */
// import { useState } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   Box,
//   Avatar,
//   IconButton,
//   Typography,
// } from "@mui/material";
// import { useForm, Controller } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import CloudUploadIcon from "@mui/icons-material/CloudUpload";
// import { userDataStyles } from "./userDataStyles";
// import { useDispatch } from "react-redux";
// import { actPostDataUser } from "../../../store/register/actPostDataUser";
// // import { useNavigate } from "react-router-dom";

// // ✅ مخطط التحقق
// const schema = yup.object().shape({
//   fullName: yup
//     .string()
//     .required("Full name is required")
//     .min(3, "Too short name!"),
//   bio: yup.string().max(250, "Bio must be less than 250 characters"),
//   dateOfBirth: yup.date().required("Date of birth is required"),
//   profilePictureUrl: yup.string().nullable(),
// });

// const UserData = ({ open, onClose }) => {
//   const dispatch = useDispatch();
//   const [imagePreview, setImagePreview] = useState(null);

//   const {
//     control,
//     handleSubmit,
//     formState: { errors, isValid },
//     setValue,
//   } = useForm({
//     defaultValues: {
//       fullName: "",
//       bio: "",
//       profilePictureUrl: "",
//       dateOfBirth: "",
//     },
//     resolver: yupResolver(schema),
//     mode: "onChange",
//   });

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const validTypes = ["image/jpeg", "image/png", "image/jpg"];
//     if (!validTypes.includes(file.type)) {
//       alert("Please choose a JPG or PNG image.");
//       return;
//     }

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setImagePreview(reader.result);
//       setValue("profilePictureUrl", reader.result); // حفظ الصورة على هيئة Base64
//     };
//     reader.readAsDataURL(file);
//   };

//   const onSubmit = (data) => {
//     // ✅ طباعة الداتا على الكونسول
//     console.log("Submitted Data:", {
//       fullName: data.fullName,
//       bio: data.bio,
//       profilePictureUrl: data.profilePictureUrl,
//       dateOfBirth: data.dateOfBirth,
//     });

//     // dispatch(actPostDataUser(data));

//     // onClose();

//     dispatch(actPostDataUser(data))
//       .unwrap()
//       .then(() => {
//         onClose();
//         // navigate("/mainLayout", { replace: true });
//       })
//       .catch((error) => {
//         console.error("Error submitting data:", error);
//       });
//   };

//   return (
//     <Dialog
//       open={open}
//       onClose={onClose}
//       fullWidth
//       maxWidth="sm"
//       sx={userDataStyles.dialog}
//     >
//       <DialogTitle
//         sx={{
//           color: "#212529",
//           fontSize: "32px",
//           fontWeight: "500",
//           fontFamily: "Poppins",
//           pb: 2,
//           borderBottom: "1px solid #CED4DA",
//         }}
//       >
//         User Info
//       </DialogTitle>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         <DialogContent>
//           <Box display="flex" justifyContent="center" mb={2}>
//             <input
//               accept="image/*"
//               style={{ display: "none" }}
//               id="upload-photo"
//               type="file"
//               onChange={handleImageUpload}
//             />
//             <label
//               htmlFor="upload-photo"
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//               }}
//             >
//               <IconButton component="span">
//                 {imagePreview ? (
//                   <Avatar
//                     src={imagePreview}
//                     sx={{
//                       margin: "0 auto",
//                       border: "1px solid #d4d5d6",
//                       width: 110,
//                       height: 110,
//                     }}
//                   />
//                 ) : (
//                   <Box
//                     sx={{
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       width: 100,
//                       height: 100,
//                       border: "2px dashed #ddd",
//                       borderRadius: "50%",
//                       cursor: "pointer",
//                       "&:hover": { borderColor: "#1DA1F2" },
//                     }}
//                   >
//                     <CloudUploadIcon sx={{ fontSize: 40, color: "gray" }} />
//                   </Box>
//                 )}
//               </IconButton>
//               <Typography
//                 sx={{
//                   color: "#212529",
//                   fontSize: "14px",
//                   fontFamily: "Poppins",
//                 }}
//               >
//                 Upload Profile Photo
//               </Typography>
//             </label>
//           </Box>

//           {/* Full Name */}
//           <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
//             Full Name
//           </Typography>
//           <Controller
//             name="fullName"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 fullWidth
//                 placeholder="Full name"
//                 {...field}
//                 error={!!errors.fullName}
//                 helperText={errors.fullName?.message}
//                 sx={{
//                   mb: 2,
//                   bgcolor: "#ECF0F6",
//                   borderRadius: "10px",
//                   "& fieldset": { border: "none" },
//                 }}
//               />
//             )}
//           />

//           {/* Bio */}
//           <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
//             Bio
//           </Typography>
//           <Controller
//             name="bio"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 fullWidth
//                 placeholder="Write your bio"
//                 multiline
//                 rows={3}
//                 {...field}
//                 error={!!errors.bio}
//                 helperText={errors.bio?.message}
//                 sx={{
//                   mb: 2,
//                   bgcolor: "#ECF0F6",
//                   borderRadius: "10px",
//                   "& fieldset": { border: "none" },
//                 }}
//               />
//             )}
//           />

//           {/* Date of Birth */}
//           <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
//             Date of Birth
//           </Typography>
//           <Controller
//             name="dateOfBirth"
//             control={control}
//             render={({ field }) => (
//               <TextField
//                 type="date"
//                 fullWidth
//                 {...field}
//                 error={!!errors.dateOfBirth}
//                 helperText={errors.dateOfBirth?.message}
//                 sx={{
//                   mb: 2,
//                   bgcolor: "#ECF0F6",
//                   borderRadius: "10px",
//                   "& fieldset": { border: "none" },
//                 }}
//                 InputLabelProps={{ shrink: true }}
//               />
//             )}
//           />
//         </DialogContent>

//         <DialogActions>
//           <Button
//             sx={{
//               color: "#212529",
//               border: "1px solid #d4d5d6",
//               borderRadius: "10px",
//             }}
//             onClick={onClose}
//           >
//             Cancel
//           </Button>
//           <Button
//             sx={{ bgcolor: "#4EB3E7", color: "white", borderRadius: "10px" }}
//             type="submit"
//             disabled={!isValid}
//           >
//             Save
//           </Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   );
// };

// export default UserData;


/* eslint-disable react/prop-types */
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Avatar,
  IconButton,
  Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { userDataStyles } from "./userDataStyles";
import { useDispatch } from "react-redux";
import { actPostDataUser } from "../../../store/register/actPostDataUser";

const schema = yup.object().shape({
  fullName: yup
    .string()
    .required("Full name is required")
    .min(3, "Too short name!"),
  bio: yup.string().max(250, "Bio must be less than 250 characters"),
  dateOfBirth: yup.date().required("Date of birth is required"),
  profilePictureUrl: yup.string().nullable(),
});

const UserData = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [imagePreview, setImagePreview] = useState(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
  } = useForm({
    defaultValues: {
      fullName: "",
      bio: "",
      profilePictureUrl: "",
      dateOfBirth: "",
    },
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      alert("Please choose a JPG or PNG image.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setValue("profilePictureUrl", reader.result); // save base64 string
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    // Format the date into an ISO string:
    const formattedData = {
      fullName: data.fullName,
      bio: data.bio,
      profilePictureUrl: data.profilePictureUrl || "",
      dateOfBirth: new Date(data.dateOfBirth).toISOString(),
    };
    console.log("Formatted Data:", formattedData);

    dispatch(actPostDataUser(formattedData))
      .unwrap()
      .then(() => {
        onClose();
      })
      .catch((error) => {
        console.error("Error submitting data:", error);
      });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      sx={userDataStyles.dialog}
    >
      <DialogTitle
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
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Box display="flex" justifyContent="center" mb={2}>
            <input
              accept="image/*"
              style={{ display: "none" }}
              id="upload-photo"
              type="file"
              onChange={handleImageUpload}
            />
            <label
              htmlFor="upload-photo"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <IconButton component="span">
                {imagePreview ? (
                  <Avatar
                    src={imagePreview}
                    sx={{
                      margin: "0 auto",
                      border: "1px solid #d4d5d6",
                      width: 110,
                      height: 110,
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
                      "&:hover": { borderColor: "#1DA1F2" },
                    }}
                  >
                    <CloudUploadIcon sx={{ fontSize: 40, color: "gray" }} />
                  </Box>
                )}
              </IconButton>
              <Typography
                sx={{
                  color: "#212529",
                  fontSize: "14px",
                  fontFamily: "Poppins",
                }}
              >
                Upload Profile Photo
              </Typography>
            </label>
          </Box>

          {/* Full Name */}
          <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
            Full Name
          </Typography>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <TextField
                fullWidth
                placeholder="Full name"
                {...field}
                error={!!errors.fullName}
                helperText={errors.fullName?.message}
                sx={{
                  mb: 2,
                  bgcolor: "#ECF0F6",
                  borderRadius: "10px",
                  "& fieldset": { border: "none" },
                }}
              />
            )}
          />

          {/* Bio */}
          <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
            Bio
          </Typography>
          <Controller
            name="bio"
            control={control}
            render={({ field }) => (
              <TextField
                fullWidth
                placeholder="Write your bio"
                multiline
                rows={3}
                {...field}
                error={!!errors.bio}
                helperText={errors.bio?.message}
                sx={{
                  mb: 2,
                  bgcolor: "#ECF0F6",
                  borderRadius: "10px",
                  "& fieldset": { border: "none" },
                }}
              />
            )}
          />

          {/* Date of Birth */}
          <Typography sx={{ color: "#212529", fontSize: "19px", mb: 1 }}>
            Date of Birth
          </Typography>
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <TextField
                type="date"
                fullWidth
                {...field}
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth?.message}
                InputLabelProps={{ shrink: true }}
                sx={{
                  mb: 2,
                  bgcolor: "#ECF0F6",
                  borderRadius: "10px",
                  "& fieldset": { border: "none" },
                }}
              />
            )}
          />
        </DialogContent>

        <DialogActions>
          <Button
            sx={{
              color: "#212529",
              border: "1px solid #d4d5d6",
              borderRadius: "10px",
            }}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            sx={{
              bgcolor: "#4EB3E7",
              color: "white",
              borderRadius: "10px",
              "&:hover": { bgcolor: "#3a9fd1" },
            }}
            type="submit"
            disabled={!isValid}
          >
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default UserData;
