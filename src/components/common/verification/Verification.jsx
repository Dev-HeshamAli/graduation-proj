/* eslint-disable react/no-unescaped-entities */
// /* eslint-disable no-undef */
// /* eslint-disable react/prop-types */
// /* eslint-disable react/no-unescaped-entities */
// import Button from "@mui/material/Button";
// import Dialog from "@mui/material/Dialog";
// import DialogActions from "@mui/material/DialogActions";
// import DialogContent from "@mui/material/DialogContent";
// import DialogTitle from "@mui/material/DialogTitle";
// import { Box, TextField, Typography } from "@mui/material";
// import { Close } from "@mui/icons-material";
// import { verificationStyles } from "./verificationStyle";
// // import { useVerification } from "../../../hooks/useVerification";
// import UserData from "../../../pages/NewSign/SignUp/UserData";
// import { useState } from "react";

// export default function Verification({
//   open,
//   setOpen,
//   receiver,
//   // onVerify,
//   // onResend,
// }) {
//   // const { formik, timeLeft, isResendDisabled, handleResendOTP } =
//   //   useVerification(receiver, () => setOpen(false), onVerify, onResend);
//   const [opeen, setOpeen] = useState(false);

//   return (
//     <>
//       <Dialog open={open} fullWidth sx={verificationStyles.dialog}>
//         <DialogTitle sx={verificationStyles.dialogTitle}>
//           <Typography sx={verificationStyles.titleText}>
//             verification
//           </Typography>
//           <Close
//             sx={verificationStyles.closeIcon}
//             onClick={() => setOpen(false)}
//           />
//         </DialogTitle>

//         <Typography sx={verificationStyles.subtitle}>
//           Please enter the Code we've sent to
//           <span style={verificationStyles.emailText}> {receiver}</span>
//         </Typography>

//         <DialogContent sx={verificationStyles.dialogContent}>
//           <Box
//             component="form"
//             sx={verificationStyles.form}
//             autoComplete="off"
//             onSubmit={formik.handleSubmit}
//           >
//             <TextField
//               name="code"
//               sx={verificationStyles.textField}
//               variant="outlined"
//               inputProps={{ maxLength: 6 }}
//               placeholder="Code"
//               value={formik.values.code}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               error={formik.touched.code && Boolean(formik.errors.code)}
//               helperText={formik.touched.code && formik.errors.code}
//             />

//             <Typography sx={verificationStyles.timerText}>
//               {timeLeft}
//             </Typography>

//             <Button
//               type="submit"
//               variant="contained"
//               sx={verificationStyles.verifyButton}
//               disabled={!formik.isValid || formik.isSubmitting}
//             >
//               {formik.isSubmitting ? "Verifying..." : "Verify"}
//             </Button>
//           </Box>
//         </DialogContent>

//         <DialogActions sx={verificationStyles.dialogActions}>
//           <Typography sx={verificationStyles.resendText}>
//             Didn't receive code ?
//             <span
//               style={{
//                 ...verificationStyles.resendLink,
//                 ...(isResendDisabled && {
//                   opacity: 0.5,
//                   cursor: "not-allowed",
//                 }),
//               }}
//               onClick={!isResendDisabled ? handleResendOTP : undefined}
//             >
//               Resend OTP
//             </span>
//           </Typography>
//         </DialogActions>
//       </Dialog>
//       <UserData open={opeen} onClose={() => setOpen(false)} />
//     </>
//   );
// }

/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Box, TextField, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { verificationStyles } from "./verificationStyle";
// import UserData from "../../../pages/NewSign/SignUp/UserData";
import { actVerifyOTP } from "../../../store/register/otp/actVerifyOTP"; // عدل المسار
import { useNavigate } from "react-router-dom";
// استورد selector و الحالة من السلايس

export default function Verification({ open, setOpen, receiver }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { otpLoading, otpError, accessToken } = useSelector(
    (state) => state.otp
  ); // من سلايس auth
  console.log("accessToken", accessToken);

  const [code, setCode] = useState("");
  // const [openUserData, setOpenUserData] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      actVerifyOTP({ userName: receiver, otp: code })
    );

    if (actVerifyOTP.fulfilled.match(result)) {
      // setOpenUserData(true); // يفتح داتا يوزر
      setOpen(false); // يقفل مودال التحقق
    }
  };

  useEffect(() => {
    if (accessToken) navigate("/mainLayout", { replace: true });
  }, [accessToken, navigate]);

  return (
    <>
      <Dialog open={open} fullWidth sx={verificationStyles.dialog}>
        <DialogTitle sx={verificationStyles.dialogTitle}>
          <Typography sx={verificationStyles.titleText}>
            verification
          </Typography>
          <Close
            sx={verificationStyles.closeIcon}
            onClick={() => setOpen(false)}
          />
        </DialogTitle>

        <Typography sx={verificationStyles.subtitle}>
          Please enter the code we've sent to
          <span style={verificationStyles.emailText}> {receiver}</span>
        </Typography>

        <DialogContent sx={verificationStyles.dialogContent}>
          <Box
            component="form"
            sx={verificationStyles.form}
            autoComplete="off"
            onSubmit={handleVerify}
          >
            <TextField
              name="code"
              sx={verificationStyles.textField}
              variant="outlined"
              inputProps={{ maxLength: 6 }}
              placeholder="Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              error={!!otpError}
              helperText={otpError}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{ ...verificationStyles.verifyButton, mt: 2 }}
              disabled={otpLoading || !code}
            >
              {otpLoading ? "Verifying..." : "Verify"}
            </Button>
          </Box>
        </DialogContent>

        <DialogActions sx={verificationStyles.dialogActions}>
          <Typography sx={verificationStyles.resendText}>
            Didn't receive code?
            <span
              style={verificationStyles.resendLink}
              // أضف منطق إعادة الإرسال لاحقًا
            >
              Resend OTP
            </span>
          </Typography>
        </DialogActions>
      </Dialog>

      {/* <UserData open={openUserData} onClose={() => setOpenUserData(false)} /> */}
    </>
  );
}
