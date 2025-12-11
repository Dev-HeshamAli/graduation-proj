/* eslint-disable react/prop-types */
import { ArrowBack } from "@mui/icons-material";
import { Avatar, Box, Typography, Paper } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// مكون فرعي لإعادة استخدام عرض البيانات
const InfoField = ({ label, value }) => (
  <Box sx={{ mb: 3 }}>
    <Typography
      sx={{
        fontFamily: "Poppins",
        fontWeight: 500,
        fontSize: 15,
        mb: 1,
      }}
    >
      {label}
    </Typography>
    <Typography
      sx={{
        fontFamily: "Poppins",
        fontSize: 15,
        color: "gray",
        p: "10px",
        bgcolor: "#ECF0F6",
        borderRadius: 1,
      }}
    >
      {value}
    </Typography>
  </Box>
);

const Profile = () => {
  const authUser = useSelector((state) => state.auth.user);

  const navigate = useNavigate(); // اسم صغير لتوحيد معايير التسمية
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        height: "100vh",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: 400,
          p: 4,
        }}
      >
        {/* العنوان مع زر الرجوع */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 5 }}>
          <ArrowBack
            sx={{ cursor: "pointer", color: "black", fontSize: 25 }}
            onClick={() => navigate("/mainLayout")}
          />
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontWeight: 500,
              fontSize: 24,
              color: "black",
            }}
          >
            My Profile
          </Typography>
        </Box>

        {/* الصورة */}
        <Avatar
          src={authUser.image}
          alt={authUser.username}
          sx={{
            width: 100,
            height: 100,
            margin: "0 auto 25px",
          }}
        />

        {/* معلومات المستخدم */}
        <InfoField label="Full Name" value={authUser.username} />
        <InfoField label="User ID" value={`@${authUser.userId}`} />
        <InfoField label="Bio" value={authUser.bio} />
      </Paper>
    </Box>
  );
};

export default Profile;
