
export const styles = {
  rootContainer: {
    width: "400px" ,
    height: "100vh",
    overflowY: "auto",
    "&::-webkit-scrollbar": { width: "8px" },
    "&::-webkit-scrollbar-track": {
      background: "#ECF0F6",
      borderRadius: "10px",
    },
    "&::-webkit-scrollbar-thumb": {
      background: "#8D9DB0",
      borderRadius: "10px",
    },
  },
  userContainer:{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    gap: 2,
    userName:{
      fontFamily: "Poppins",
      fontWeight: "500",
      fontSize: "19px", 
      color:"#394858"
    }
  },
  headerContainer: {
    minHeight: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    mb: 1,
    closeIcon: {
      color: "#66798E",
      cursor: "pointer",
      fontSize: "32px",
      position: "absolute",
      top: "50%",
      transform: "translateY(-50%)",
      left: "10px",
    },
    headerText: { fontFamily: "Poppins", fontWeight: "500", fontSize: "25px" },
  },
  contactInfo: {
    display: "flex",
    flexDirection: "column",
    mx: 2,
    my: 3,
    userTitle: {
      fontFamily: "Poppins",
      fontWeight: "500",
      fontSize: "18px",
      mb: 1,
    },
    data: {
      fontFamily: "Poppins",
      fontWeight: "400",
      fontSize: "16px",
    },
  },
  borderSection: { borderBottom: "1px solid #CED4DA", pb: 2 },
  settingsContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    item: {
      display: "flex",
      alignItems: "center",
      gap: 1,
      text: { fontFamily: "Poppins", fontSize: "20px", fontWeight: 500 },
      link: {
        fontFamily: "Poppins",
        fontSize: "16px",
        color: "#3397f9",
        cursor: "pointer",
        fontWeight: 500,
        mx: 3,
      },
    },
  },
  encryptionContainer: {
    item: {
      display: "flex",
      alignItems: "center",
      gap: 1,
      text: { fontFamily: "Poppins", fontSize: "20px", fontWeight: 500 },
    },
    description: {
      width: "80%",
      fontFamily: "Poppins",
      fontSize: "19px",
      mt: 2,
      ml: 5,
      color: "#70859C",
    },
  },
  actionsContainer: {
    mt: 4,
    mb: 2,
    mx: 1,
    action: {
      display: "flex",
      alignItems: "center",
      gap: 2.5,
      color: "#FF4C6D",
      fontSize: "23px",
      cursor: "pointer",
      fontFamily: "Poppins",
      mb: 2,
    },
  },
};
