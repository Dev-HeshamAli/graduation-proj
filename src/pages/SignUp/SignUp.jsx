import {
  Grid,
  Box,
  Typography,
  Paper,
  ToggleButtonGroup,
  Fade,
} from "@mui/material";
import signUp from "../../assets/images/signUp.png";
import SignUpLogo from "../../assets/icons/SignUpLogo";
import Bg from "../../assets/icons/Bg";
import { styles } from "./signUp.styles";
import { useState } from "react";
import { ArrowRight, CallRounded, EmailOutlined } from "@mui/icons-material";
import ToggleButtonWithCheckmark from "./ToggleButtonWithCheckmark ";
import PhoneForm from "./PhoneForm";
import EmailForm from "./EmailForm";
import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { pstUsersRedux } from "../../store/users/actPostUsers/actPostUsers";

const SignUp = () => {
  // const dispatch = useDispatch();
  const navigate = useNavigate();
  // const allData = useSelector((state) => state.userInfo.data);

  // const handleSubmit = () => {
  //   dispatch(pstUsersRedux(allData));
  //   console.log(allData);
  // };
  const handelNavigate = () => {
    navigate("/signin");
  };
  // const handleEmailSubmit = (data) => {
  //   dispatch(pstUsersRedux(data));
  //   console.log(data);
  // };
  const [alignment, setAlignment] = useState("phone");

  const handleAlignment = (event, newAlignment) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

  return (
    <Grid container sx={styles.rootContainer}>
      {/* Left Grid - Image Section */}
      <Grid item xs={false} md={5.5} sx={styles.leftGrid}>
        <Box sx={styles.logoContainer}>
          <SignUpLogo />
        </Box>

        <Box sx={styles.textContainer}>
          <Typography sx={styles.headingText}>Hi</Typography>
          <Typography sx={styles.subHeadingText}>
            Bridging Voices, Uniting Worlds
          </Typography>
        </Box>

        {/* Image Container */}
        <Box sx={styles.imageContainer}>
          <Box
            component="img"
            src={signUp}
            alt="Sign up illustration"
            sx={styles.responsiveImage}
          />
        </Box>
      </Grid>

      {/* Form Section - Always visible */}
      <Grid item xs={12} md={6.5} sx={styles.rightGrid}>
        <Paper elevation={3} sx={styles.formPaper}>
          <Typography variant="h1" sx={styles.formTitle}>
            Sign Up
          </Typography>
          <Typography sx={styles.formSubtitle}>
            access personalized features and start your journey with us!
          </Typography>

          <ToggleButtonGroup
            value={alignment}
            exclusive
            onChange={handleAlignment}
            sx={{ gap: 3, mt: 2 }}
          >
            <ToggleButtonWithCheckmark
              value="phone"
              icon={<CallRounded />}
              text="Phone Number"
              selectedValue={alignment}
            />
            <ToggleButtonWithCheckmark
              value="email"
              icon={<EmailOutlined />}
              text="Email"
              selectedValue={alignment}
            />
          </ToggleButtonGroup>

          {/* Conditional Rendering based on alignment */}
          <Box
            sx={{
              mt: 4,
              position: "relative",
              minHeight: 400,
              overflow: "hidden",
            }}
          >
            <Fade in={alignment === "phone"} timeout={500} unmountOnExit>
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  display: alignment === "phone" ? "block" : "none",
                }}
              >
                <PhoneForm />
              </Box>
            </Fade>

            <Fade in={alignment === "email"} timeout={500} unmountOnExit>
              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  display: alignment === "email" ? "block" : "none",
                }}
              >
                <EmailForm />
              </Box>
            </Fade>
          </Box>
          <Typography sx={styles.loginText} onClick={handelNavigate}>
            Have an account?
            <ArrowRight />
          </Typography>
        </Paper>
        <Box sx={styles.bgDecoration}>
          <Bg />
        </Box>
      </Grid>
    </Grid>
  );
};

export default SignUp;
