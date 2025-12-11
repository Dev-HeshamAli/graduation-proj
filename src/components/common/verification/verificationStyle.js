export const verificationStyles = {
    dialog: {
      "& .MuiDialog-paper": {
        width: "650px", // تحكم في عرض النافذة
        maxWidth:"none", // لمنع التكيف التلقائي مع المحتوى
        borderRadius: "20px",
        padding: "20px",
        overflow: "hidden",
      },
    },
    dialogTitle: {
      display: "flex",
      justifyContent: "space-between",
      padding: "16px 16px 8px 16px",
      
    },
    titleText: {
      fontWeight: "500",
      fontFamily: "Poppins",
      fontSize: "30px",
      color: "#212529",
    },
    closeIcon: {
      cursor: "pointer",
      color: "#212529",
      fontSize: "28px",
    },
    subtitle: {
      fontFamily: "Poppins",
      fontWeight: "400",
      fontSize: "16px",
      color: "black",
      pl: 2,

    },
    emailText: {
      color: "black",
      fontWeight: "bold",
    },
    dialogContent: {
      height: "200px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      pb: 0,
    },
    form: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    },
    textField: {
      width: "100%",
      bgcolor: "#ECF0F6",
      borderRadius: "15px",
      "& fieldset": { border: "none" },
      fontFamily: "Poppins",
      "& .MuiInputLabel-root.Mui-focused": {
        top: "-10px",
      },
    },
    timerText: {
      fontFamily: "Poppins",
      fontSize: "20px",
      color: "#4EB3E7",
      mb: 2,
      mt: 1,
      mr: 1,
      alignSelf: "flex-end",
    },
    verifyButton: {
      width: "100%",
      bgcolor: "#4EB3E7",
      fontFamily: "Poppins",
      height: "45px",
      borderRadius: "15px",
      textTransform: "capitalize",
      fontSize: "16px",
      "&:hover": {
        bgcolor: "#3a9fd1",
      },
    },
    dialogActions: {
      display: "flex",
      justifyContent: "center",
      padding: "8px 16px 16px 16px",
    },
    resendText: {
      color: "#70859C",
      fontSize: "16px",
      fontFamily: "Poppins",
    },
    resendLink: {
      color: "#4EB3E7",
      cursor: "pointer",
      "&:hover": {
        textDecoration: "underline",
      },
    },
  };