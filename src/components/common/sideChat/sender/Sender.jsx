import { Box } from "@mui/material";
import TextIcon from "../../../../assets/icons/TextIcon";
import CameraIcon from "../../../../assets/icons/CameraIcon";
import AtchIcon from "../../../../assets/icons/AtchIcon";
import SendIcon from "../../../../assets/icons/SendIcon";
import {
  SenderContainer,
  InputContainer,
  StyledTextField,
  SendButton,
} from "./SenderStyle";
import useSender from "../../../../hooks/useSender";

const Sender = () => {
  const {
    newMessage,
    setNewMessage,
    handleSendMessage,
    handleKeyPress,
    inputRef,
  } = useSender();

  return (
    <SenderContainer>
      <InputContainer>
        <TextIcon sx={{ color: "gray" }} />
        <StyledTextField
          inputRef={inputRef} // 🔹 ربط المرجع بحقل الإدخال
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message"
          variant="outlined"
          autoComplete="off" // ✅ منع الاقتراحات
          inputProps={{
            autoCorrect: "off", // ✅ منع التصحيح التلقائي
            spellCheck: false, // ✅ منع التدقيق الإملائي
          }}
        />
        <Box sx={{ display: "flex", alignItems: "center", gap: "13px" }}>
          <CameraIcon />
          <AtchIcon />
        </Box>
      </InputContainer>
      <SendButton onClick={handleSendMessage}>
        <SendIcon />
      </SendButton>
    </SenderContainer>
  );
};

export default Sender;
