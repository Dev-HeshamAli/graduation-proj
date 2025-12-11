import { Grid, Box, Typography, Paper } from "@mui/material";
import { styles } from "./signUp.styles";
import SignUpLogo from "../../../assets/icons/SignUpLogo";
import Bg from "../../../assets/icons/Bg";
import signUp from "../../../assets/images/signUp.png";
import { ArrowRight } from "@mui/icons-material";
import ToggleButtonWithCheckmark from "../../SignUp/ToggleButtonWithCheckmark ";
import { useNavigate } from "react-router-dom";
import PhoneSignUp from "./PhoneSignUp";
import { useState } from "react";

const SignUp = () => {
  const [selectedValue, setSelectedValue] = useState("email");

  const Navigate = useNavigate();

  const handelNavigate = () => {
    Navigate("/signin");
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

          <ToggleButtonWithCheckmark
            value={selectedValue}
            onChange={setSelectedValue}
          />

          {/* Conditional Rendering based on alignment */}
          <Box
            sx={{
              mt: 4,
              position: "relative",
              minHeight: 400,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                width: "100%",
              }}
            >
              <PhoneSignUp phoneOremail={selectedValue} />
            </Box>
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
