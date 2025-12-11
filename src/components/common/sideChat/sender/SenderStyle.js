import { styled } from "@mui/material/styles";
import { Box, Button, TextField } from "@mui/material";

export const SenderContainer = styled(Box)({
  padding: "28px 60px",
  display: "flex",
  alignItems: "center",
  gap: "24px",
});

export const InputContainer = styled(Box)({
  width: "100%",
  display: "flex",
  alignItems: "center",
  backgroundColor: "#F9FBFE",
  borderRadius: "15px",
  height: "40px",
  padding: "12px",
  border: "1px solid #4EB3E7",
});

export const StyledTextField = styled(TextField)({
  flex: 1,
  "& fieldset": { border: "none" },
});

export const SendButton = styled(Button)({
  borderRadius: "50%",
  padding: 0,
});
