export const userInfoStyles = {
    dialog: {
      "& .MuiDialog-paper": {
        width: "1000px",
        maxWidth: "90%",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
      },
    },
    title: {
      fontSize: "24px",
      fontWeight: "600",
      marginBottom: "20px",
      textAlign: "center",
      color: "#333",
    },
    subtitle: {
      fontSize: "18px",
      fontWeight: "500",
      margin: "15px 0 5px 0",
      color: "#555",
    },
    text: {
      fontSize: "16px",
      margin: "8px 0",
      color: "#666",
      "&.user-id": {
        color: "#1DA1F2", // لون مميز لاسم المستخدم
        fontWeight: "500",
      },
      "&.placeholder": {
        color: "#999",
        fontStyle: "italic",
      },
    },
    divider: {
      margin: "20px 0",
      backgroundColor: "#eee",
    },
    uploadButton: {
      margin: "15px 0",
      cursor: "pointer",

    },
    buttonContainer: {
      display: "flex",
      marginTop: "25px",
      justifyContent: "flex-end",
      gap: "20px",
    },
    cancelButton: {
      color: "#666",
      textTransform: "none",
      fontWeight: "500",
      "&:hover": {
        backgroundColor: "transparent",
      },
    },
    nextButton: {
      backgroundColor: "#1DA1F2",
      color: "white",
      textTransform: "none",
      fontWeight: "500",
      padding: "8px 25px",
      borderRadius: "20px",
      "&:hover": {
        backgroundColor: "#1991db",
      },
    },
    footerText: {
      textAlign: "center",
      marginTop: "20px",
      color: "#999",
      fontSize: "14px",
    },
  };