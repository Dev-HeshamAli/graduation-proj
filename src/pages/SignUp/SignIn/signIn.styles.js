
export const styles = {
    rootContainer: {
      minHeight: "100vh",
    },
  
    // Left Grid (Image Section)
    leftGrid: {
      bgcolor: "#EDF7FD",
      display: { xs: "none", md: "flex" },
      justifyContent: "center",
      flexDirection: "column",
      position: "relative",
      p: 4,
    },
  
    logoContainer: {
      position: "absolute",
      top: 30,
      left: 30,
      zIndex: 1,
    },
  
    textContainer: {
      width: "100%",
      textAlign: "center",
      mb: 4,
      mt: 8,
    },
  
    headingText: {
      fontFamily: "Poppins",
      fontSize: { md: "48px", lg: "52px" },
      fontWeight: 600,
      mb: 3,
      lineHeight: 1.2,
    },
  
    subHeadingText: {
      fontFamily: "Poppins",
      fontSize: { md: "24px", lg: "31px" },
      transition: "font-size 0.3s ease",
      fontWeight: 400,
      mb: 1,
      lineHeight: 1.3,
    },
  
    imageContainer: {
      width: "100%",
      textAlign: "center",
      display: "flex",
      justifyContent: "center",
      px: 2,
    },
  
    responsiveImage: {
      maxWidth: { md: "441px", lg: "450px" },
      maxHeight: { md: "478px", lg: "480px" },
      width: "100%",
      height: "auto",
      objectFit: "contain",
    },
  
    // Right Grid (Form Section)
    rightGrid: {
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      p: 3,
      minHeight: { xs: "100vh", md: "auto" },
      position: "relative",
    },
  
    formPaper: {
      width: "100%",
      maxWidth: 650,
      textAlign: "center",
      fontFamily: "Poppins",
      p: 3,
      borderRadius: 8,
    },
  
    formTitle: {
      fontSize: "40px",
      fontWeight: "600",
      mb: 2,
    },
  
    formSubtitle: {
      color: "#4F5B75",
      fontSize: "16px",
      mb: 3,
    },
  
    bgDecoration: {
      position: "absolute",
      bottom: 0,
      right: 0,
      zIndex: -1,
    },
    toggleButtonLabel: {
      fontSize: { xs: "14px", sm: "16px" },
      fontWeight: 500,
      fontFamily: "Poppins",
      textTransform: "none",
      textAlign: "center",
    },
    toggleButtonContainer: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 1,
    },
    checkmarkContainer: {
      position: "absolute",
      right: "12px",
      top: "-12px",
      bgcolor: "#CFDAFC",
      p: "3px",
      borderRadius: "50%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    loginText: {
      color: "#4EB3E7",
      mt: 3,
      fontFamily: "Poppins",
      fontSize: "15px",
      fontWeight: "500",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      ml: 2,
    },
    checkmarkIcon: {
      bgcolor: "#4EB3E7",
      color: "white",
      borderRadius: "50%",
      fontSize: "16px",
    },
    buttonSignup: {
      width: "100%",
      bgcolor: "#4EB3E7",
      color: "white",
      py: "11px",
      textTransform: "none",
      fontFamily: "Poppins",
      fontSize: "16px",
      fontWeight: "600",
      borderRadius: "15px",
      mt: 2,
    },
    textField: {
      "& .MuiOutlinedInput-root": {
        borderRadius: "20px",
        fontFamily: "Poppins",
        fontWeight: "500",
        backgroundColor: "#F9FBFE",
        color: "#000",
      },
      "& fieldset": { border: "none", },
    },
    inputContainer: {
      mt: 4,
      display: "flex",
      alignItems: "center",
      gap: 1,
      mb: 3.5,
      backgroundColor: "#F9FBFE",
      borderRadius: "20px",
      pl: 2,
      border: "1px solid #D3D9E0",
    },
    googleButton: {
      border: "1px solid #D3D9E0",
      borderRadius: "15px",
      width: "100%",
      py: "11px",
      textTransform: "none",
      fontFamily: "Poppins",
      fontSize: "16px",
      fontWeight: "600",
      color: "#3E4956",
      my: 3,
      display: "flex",
      alignItems: "center",
      justifyContent: "center", 
      gap: 1
    },
    orDivider: {
      my: 2,
      color: "#9FADBD",
      fontSize: "12px",
      fontFamily: "Poppins",
      width: "fit-content",
      mx: "auto",
      textAlign: "center",
      bgcolor: "white",
      px: 1,
      zIndex: "1000",
      "&::before": {
        content: '""',
        position: "absolute",
        top: "50%",
        left: 0,
        transform: "translateY(-50%)",
        width: "45%",
        height: "1px",
        bgcolor: "#CED4DA",
      },
      "&::after": {
        content: '""',
        position: "absolute",
        top: "50%",
        right: 0,
        transform: "translateY(-50%)",
        width: "45%",
        height: "1px",
        bgcolor: "#CED4DA",
      },
    },
  };
  