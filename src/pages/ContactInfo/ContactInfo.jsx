import { Box, Switch, Typography, Avatar } from "@mui/material";
import { styles } from "./contactInfo.style";
import {
  BlockRounded,
  Close,
  DeleteOutlineRounded,
  EmailOutlined,
  FavoriteBorderRounded,
  LockRounded,
  NotificationsRounded,
  PhoneOutlined,
  StarRounded,
  ThumbDownOffAltRounded,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { setContactInfo } from "../../store/ChatInfo/chatInfo";

const ContactInfo = () => {
  const dispatch = useDispatch();
  const show = useSelector((state) => state.chatInfo.contactInfo);
  const currentChat = useSelector((state) => state.chatInfo.selectedChat);

  const handleShow = () => {
    dispatch(setContactInfo(!show));
  };
  return (
    <Box
      sx={{
        ...styles.rootContainer,
        display: show ? "none" : "block",
        transition: "all 0.5s ease-in-out",
      }}
    >
      {/* Header */}
      <Box sx={styles.headerContainer}>
        <Close sx={styles.headerContainer.closeIcon} onClick={handleShow} />
        <Typography sx={styles.headerContainer.headerText}>
          Contact Info
        </Typography>
      </Box>
      {/* user Image & Name */}
      <Box sx={styles.userContainer}>
        <Avatar
          variant="circular"
          src={currentChat.image}
          sx={{ width: "60px", height: "60px" }}
        />
        <Typography sx={styles.userContainer.userName}>
          {currentChat.username}
        </Typography>
      </Box>
      {/* Contact Info */}
      <Box sx={styles.borderSection}>
        {/* User Name */}
        <Box sx={styles.contactInfo}>
          <Typography sx={styles.contactInfo.userTitle}>User Name</Typography>
          <Typography sx={styles.contactInfo.data}>
            @{currentChat.userId}
          </Typography>
        </Box>
        {/* Email */}
        <Box sx={styles.contactInfo}>
          <Typography sx={styles.contactInfo.userTitle}>Email</Typography>
          <Typography
            sx={{
              ...styles.contactInfo.data,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <EmailOutlined sx={{ color: "#8D9DB0" }} />
            {currentChat.email}
          </Typography>
        </Box>
        {/* Phone */}
        <Box sx={styles.contactInfo}>
          <Typography sx={styles.contactInfo.userTitle}>
            Phone number
          </Typography>
          <Typography
            sx={{
              ...styles.contactInfo.data,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <PhoneOutlined sx={{ color: "#8D9DB0" }} />
            {currentChat.phoneNumber}
          </Typography>
        </Box>
        {/* Bio */}
        <Box sx={styles.contactInfo}>
          <Typography sx={styles.contactInfo.userTitle}>Bio</Typography>
          <Typography sx={styles.contactInfo.data}>
            {currentChat.bio}
          </Typography>
        </Box>
      </Box>
      {/* Settings */}
      <Box sx={styles.borderSection}>
        <Box sx={{ ...styles.settingsContainer, my: 4 }}>
          <Box sx={styles.settingsContainer.item}>
            <StarRounded sx={{ fontSize: "28px", color: "gold" }} />
            <Typography sx={styles.settingsContainer.item.text}>
              Star Messages
            </Typography>
          </Box>
          <Typography sx={styles.settingsContainer.item.link}>
            See all
          </Typography>
        </Box>
        <Box sx={{ ...styles.settingsContainer, mb: 3 }}>
          <Box sx={styles.settingsContainer.item}>
            <NotificationsRounded sx={{ fontSize: "28px", color: "#8D9DB0" }} />
            <Typography sx={styles.settingsContainer.item.text}>
              Notifications
            </Typography>
          </Box>
          <Switch sx={{ mx: 3 }} defaultChecked />
        </Box>
      </Box>
      {/* Encryption */}
      <Box sx={styles.borderSection}>
        <Box sx={{ ...styles.encryptionContainer, mt: 4, mb: 3 }}>
          <Box sx={styles.encryptionContainer.item}>
            <LockRounded sx={{ fontSize: "28px", color: "#8D9DB0" }} />
            <Typography sx={styles.encryptionContainer.item.text}>
              Encryption
            </Typography>
          </Box>
          <Typography sx={styles.encryptionContainer.description}>
            Messages are end-to-end encrypted
          </Typography>
        </Box>
      </Box>
      {/* Actions */}
      <Box sx={styles.borderSection}>
        <Box sx={styles.actionsContainer}>
          <Typography
            sx={{
              ...styles.actionsContainer.action,
              color: "black !important",
            }}
          >
            <FavoriteBorderRounded
              sx={{ fontSize: "33px", color: "#505E6F !important" }}
            />
            Add to Favorite
          </Typography>
          <Typography sx={styles.actionsContainer.action}>
            <BlockRounded sx={{ fontSize: "33px" }} />
            Block
          </Typography>
          <Typography sx={styles.actionsContainer.action}>
            <ThumbDownOffAltRounded sx={{ fontSize: "33px" }} />
            Report User
          </Typography>
          <Typography sx={styles.actionsContainer.action}>
            <DeleteOutlineRounded sx={{ fontSize: "33px" }} />
            Delete Chat
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactInfo;
