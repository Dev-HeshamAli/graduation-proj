import { Grid, Box, Typography, Paper } from "@mui/material";
import { styles } from "./signIn.styles";
import SignUpLogo from "../../assets/icons/SignUpLogo";
import Bg from "../../assets/icons/Bg";
import signUp from "../../assets/images/signUp.png";
import { ArrowRight, EmailOutlined } from "@mui/icons-material";
import ToggleButtonWithCheckmark from "../SignUp/ToggleButtonWithCheckmark ";
import { useNavigate } from "react-router-dom";
import Login from "./Login";
const SignInPage = () => {
  const Navigate = useNavigate();

  const handelNavigate = () => {
    Navigate("/");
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
            Sign In
          </Typography>
          <Typography sx={styles.formSubtitle}>
            Bridging Voices, Uniting Worlds
          </Typography>

          <ToggleButtonWithCheckmark
            value="phone"
            icon={<EmailOutlined />}
            text="Sign In With Email"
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
              <Login />
            </Box>
          </Box>
          <Typography sx={styles.loginText} onClick={handelNavigate}>
            Create an Account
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

export default SignInPage;
