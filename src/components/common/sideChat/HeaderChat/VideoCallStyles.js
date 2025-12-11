/* eslint-disable no-unused-vars */
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Box,
  Fab,
  styled,
  keyframes,
} from "@mui/material";
// Smooth fade animation
export const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

// Styled components with transitions
export const StyledFab = styled(Fab)(({ theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(5px)",
  color: "white",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  "&:active": {
    transform: "scale(1.03)",
  },
}));

export const CloseFab = styled(StyledFab)({
  "&:hover": {
    backgroundColor: "rgba(255, 0, 0, 0.7)",
  },
});

export const StyledDialog = styled(Dialog, {
  shouldForwardProp: (prop) => prop !== "isFullScreen",
})(({ isFullScreen }) => ({
  "& .MuiDialog-paper": {
    width: isFullScreen ? "100vw" : "80vw",
    height: isFullScreen ? "100vh" : "80vh",
    maxWidth: "none",
    borderRadius: isFullScreen ? 0 : "15px",
    overflow: "hidden",
    backgroundColor: "transparent",
    boxShadow: "none",
    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
    transformOrigin: "center center",
  },
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    backdropFilter: "blur(3px)",
  },
}));

export const ActionBar = styled(DialogActions, {
  shouldForwardProp: (prop) => prop !== "isFullScreen",
})(({ isFullScreen }) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  padding: isFullScreen ? "1.5rem" : "1rem",
  display: "flex",
  justifyContent: "center",
  gap: isFullScreen ? "2rem" : "1.5rem",
  // background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
  transition: "all 0.3s ease",
}));

export const Header = styled(DialogTitle, {
  shouldForwardProp: (prop) => prop !== "isFullScreen",
})(({ isFullScreen }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: isFullScreen ? "1.5rem" : "1rem",
  // background: "linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)",
  zIndex: 1,
  transition: "all 0.3s ease",
}));

export const VideoContainer = styled(DialogContent)({
  position: "relative",
  padding: 0,
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 1)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  animation: `${fadeIn} 0.5s ease`,
});

export const ParticipantInfo = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isFullScreen",
})(({ isFullScreen }) => ({
  color: "white",
  textAlign: "center",
  transition: "all 0.3s ease",
  "& h2": {
    margin: 0,
    fontSize: isFullScreen ? "2rem" : "1.5rem",
    transition: "font-size 0.3s ease",
  },
  "& p": {
    margin: "0.25rem 0 0",
    fontSize: isFullScreen ? "1.2rem" : "0.9rem",
    opacity: 0.8,
    transition: "all 0.3s ease",
  },
}));
