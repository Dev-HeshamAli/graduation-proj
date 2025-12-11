/* eslint-disable react/prop-types */
// /* eslint-disable react/prop-types */
// import { Box, ToggleButton } from "@mui/material";
// import ToggleContent from "./ToggleContent";
// import { CheckRounded } from "@mui/icons-material";
// import { styles } from "./signUp.styles";

// const ToggleButtonWithCheckmark = ({ value, icon, text, selectedValue }) => {
//   const isSelected = selectedValue === value;

//   return (
//     <ToggleButton
//       value={value}
//       sx={{
//         border: " 1px solid #D3D9E0 !important",
//         borderRadius: "16px !important",
//         px:
//           value === "phone" ? { xs: 2, md: 1, lg: 3 } : { xs: 2, sm: 5, md: 6 },
//         color: isSelected ? "white !important" : "#70859C !important",
//         bgcolor: isSelected ? "#4EB3E7 !important" : "transparent  !important",
//         position: "relative",
//         "&.Mui-selected": {
//           color: "white",
//           bgcolor: "#4EB3E7",
//         },
//       }}
//     >
//       <Box sx={styles.toggleButtonContainer}>
//         <ToggleContent icon={icon} text={text} />
//       </Box>

//       {isSelected && (
//         <Box sx={styles.checkmarkContainer}>
//           <CheckRounded sx={styles.checkmarkIcon} />
//         </Box>
//       )}
//     </ToggleButton>
//   );
// };

// export default ToggleButtonWithCheckmark;

/* eslint-disable react/prop-types */
import { Box } from "@mui/material";
import ToggleContent from "./ToggleContent";
import { CheckRounded } from "@mui/icons-material";
import { styles } from "./signUp.styles";

const ToggleButtonWithCheckmark = ({ value, icon, text }) => {
  return (
    <Box
      value={value}
      sx={{
        border: " 1px solid #D3D9E0 !important",
        borderRadius: "16px !important",
        color: "white !important",
        bgcolor: "#4EB3E7 !important",
        width: "fit-content",
        margin: "auto",
        py: 1.5,
        px: 3,
      }}
    >
      <Box sx={styles.toggleButtonContainer}>
        <ToggleContent icon={icon} text={text} />
      </Box>

      <Box sx={styles.checkmarkContainer}>
        <CheckRounded sx={styles.checkmarkIcon} />
      </Box>
    </Box>
  );
};

export default ToggleButtonWithCheckmark;
// // ToggleEmailOrPhone.jsx
// import { ToggleButton } from "@mui/material";
// import { Email, Phone } from "@mui/icons-material";
// import { Box } from "@mui/material";

// const ToggleEmailOrPhone = ({ value, onChange }) => {
//   const options = [
//     { value: "email", label: "Email", icon: <Email /> },
//     { value: "phone", label: "Phone", icon: <Phone /> },
//   ];

//   return (
//     <Box sx={{ display: "flex", gap: 2 }}>
//       {options.map((option) => {
//         const isSelected = value === option.value;

//         return (
//           <ToggleButton
//             key={option.value}
//             value={option.value}
//             onClick={() => onChange(option.value)}
//             sx={{
//               border: "1px solid #D3D9E0 !important",
//               width: "100%",
//               borderRadius: "16px !important",
//               px: 3,
//               color: isSelected ? "white !important" : "#70859C !important",
//               bgcolor: isSelected
//                 ? "#4EB3E7 !important"
//                 : "transparent !important",
//               position: "relative",
//               "&.Mui-selected": {
//                 color: "white",
//                 bgcolor: "#4EB3E7",
//               },
//             }}
//           >
//             <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//               {option.icon}
//               {option.label}
//             </Box>
//           </ToggleButton>
//         );
//       })}
//     </Box>
//   );
// };

// export default ToggleEmailOrPhone;
