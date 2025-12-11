/* eslint-disable react/prop-types */
// /* eslint-disable react/prop-types */
// import { useState, useRef } from "react";
// import { Box } from "@mui/material";
// import { Close } from "@mui/icons-material";
// import VideoIcon from "../../../../assets/icons/VideoIcon";
// import CloseVideo from "../../../../assets/icons/CloseVideo";
// import ChatVideo from "../../../../assets/icons/ChatVideo";
// import CameraVideo from "../../../../assets/icons/CameraVideo";
// import SoundVideo from "../../../../assets/icons/SoundVideo";
// import MicVideo from "../../../../assets/icons/MicVideo";
// import FullScreen from "../../../../assets/icons/FullScreen";
// import {
//   StyledFab,
//   CloseFab,
//   StyledDialog,
//   ActionBar,
//   Header,
//   VideoContainer,
//   ParticipantInfo,
// } from "./VideoCallStyles";
// import { useWebRTC } from "../../../../hooks/useWebRTC";
// // 
// const VideoCall = ({ name, id }) => {
//   const [isFullScreen, setIsFullScreen] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [isTransitioning, setIsTransitioning] = useState(false);
//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);

//   const roomId = id || "default-room";

//   const { startCall, toggleMic, toggleCamera, stopMediaStream } = useWebRTC(
//     roomId,
//     localVideoRef,
//     remoteVideoRef
//   );

//   const openDialog = () => {
//     setOpen(true);
//     startCall();
//   };

//   const closeDialogOnly = () => {
//     setOpen(false);
//     // مش بيقفل الاتصال الفعلي
//   };

//   const endCallCompletely = () => {
//     stopMediaStream(); // يقفل الكاميرا والمايك والاتصال
//     setOpen(false); // يقفل الواجهة
//   };

//   const toggleFullScreen = () => {
//     if (!isTransitioning) {
//       setIsTransitioning(true);
//       setIsFullScreen((prev) => !prev);
//       setTimeout(() => setIsTransitioning(false), 400);
//     }
//   };

//   const actionButtons = [
//     { icon: <MicVideo />, label: "Toggle Microphone", onClick: toggleMic },
//     { icon: <CameraVideo />, label: "Toggle Camera", onClick: toggleCamera },
//     { icon: <SoundVideo />, label: "Adjust Volume", onClick: () => {} },
//     { icon: <ChatVideo />, label: "Open Chat", onClick: () => {} },
//     { icon: <CloseVideo />, label: "End Call", onClick: endCallCompletely },
//   ];

//   return (
//     <>
//       <Box
//         sx={{ cursor: "pointer" }}
//         onClick={openDialog}
//         aria-label="Start video call"
//       >
//         <VideoIcon />
//       </Box>

//       <StyledDialog
//         open={open}
//         onClose={closeDialogOnly}
//         fullScreen={isFullScreen}
//         isFullScreen={isFullScreen}
//       >
//         <Header isFullScreen={isFullScreen}>
//           <StyledFab
//             onClick={toggleFullScreen}
//             aria-label="Toggle fullscreen"
//             size={isFullScreen ? "medium" : "small"}
//             disabled={isTransitioning}
//           >
//             <FullScreen />
//           </StyledFab>

//           <ParticipantInfo isFullScreen={isFullScreen}>
//             <h2>{name}</h2>
//             <p>Connecting...</p>
//           </ParticipantInfo>

//           <CloseFab
//             onClick={closeDialogOnly}
//             aria-label="Close dialog"
//             size={isFullScreen ? "medium" : "small"}
//           >
//             <Close />
//           </CloseFab>
//         </Header>

//         {/* <VideoContainer>
//           <video
//             ref={localVideoRef}
//             autoPlay
//             playsInline
//             muted
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "fill",
//               borderRadius: 10,
//             }}
//           />
//         </VideoContainer> */}
//         <VideoContainer>
//           <div
//             style={{
//               display: "flex",
//               gap: "10px",
//               width: "100%",
//               height: "100%",
//               position: "relative",
//             }}
//           >
//             <video
//               ref={remoteVideoRef}
//               autoPlay
//               playsInline
//               muted
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "fill",
//               }}
//             />
//             <video
//               ref={localVideoRef}
//               autoPlay
//               playsInline
//               style={{
//                 position: "absolute",
//                 top: 120,
//                 right: 50,
//                 width: "250px",
//                 height: "200px",
//                 borderRadius: "10px",
//                 boxSizing: "border-box",
//                 objectFit: "fill",
//               }}
//             />
//           </div>
//         </VideoContainer>

//         <ActionBar isFullScreen={isFullScreen}>
//           {actionButtons.map((button, index) => (
//             <StyledFab
//               key={index}
//               onClick={button.onClick}
//               aria-label={button.label}
//               size={isFullScreen ? "medium" : "small"}
//               disabled={isTransitioning}
//             >
//               {button.icon}
//             </StyledFab>
//           ))}
//         </ActionBar>
//       </StyledDialog>
//     </>
//   );
// };

// export default VideoCall;


// // VideoCall.jsx
// /* eslint-disable react/prop-types */
// import { useState, useRef } from "react";
// import { Box } from "@mui/material";
// import { Close } from "@mui/icons-material";
// import VideoIcon from "../../../../assets/icons/VideoIcon";
// import CloseVideo from "../../../../assets/icons/CloseVideo";
// import ChatVideo from "../../../../assets/icons/ChatVideo";
// import CameraVideo from "../../../../assets/icons/CameraVideo";
// import SoundVideo from "../../../../assets/icons/SoundVideo";
// import MicVideo from "../../../../assets/icons/MicVideo";
// import FullScreen from "../../../../assets/icons/FullScreen";
// import {
//   StyledFab,
//   CloseFab,
//   StyledDialog,
//   ActionBar,
//   Header,
//   VideoContainer,
//   ParticipantInfo,
// } from "./VideoCallStyles";
// import { useWebRTC } from "../../../../hooks/useWebRTC";

// const VideoCall = ({ name, id }) => {
//   const [isFullScreen, setIsFullScreen] = useState(false);
//   const [open, setOpen] = useState(false);
//   const [isTransitioning, setIsTransitioning] = useState(false);

//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const roomId = id || "default-room";

//   const { startCall, toggleMic, toggleCamera, stopMediaStream } = useWebRTC(
//     roomId,
//     localVideoRef,
//     remoteVideoRef
//   );

//   const openDialog = async () => {
//     setOpen(true);
//     await startCall();
//   };

//   const closeDialogOnly = () => setOpen(false);

//   const endCallCompletely = () => {
//     stopMediaStream();
//     setOpen(false);
//   };

//   const toggleFullScreen = () => {
//     if (!isTransitioning) {
//       setIsTransitioning(true);
//       setIsFullScreen((prev) => !prev);
//       setTimeout(() => setIsTransitioning(false), 400);
//     }
//   };

//   const actionButtons = [
//     { icon: <MicVideo />, label: "Toggle Microphone", onClick: toggleMic },
//     { icon: <CameraVideo />, label: "Toggle Camera", onClick: toggleCamera },
//     { icon: <SoundVideo />, label: "Adjust Volume", onClick: () => {} },
//     { icon: <ChatVideo />, label: "Open Chat", onClick: () => {} },
//     { icon: <CloseVideo />, label: "End Call", onClick: endCallCompletely },
//   ];

//   return (
//     <>
//       {/* Start Call Icon */}
//       <Box sx={{ cursor: "pointer" }} onClick={openDialog} aria-label="Start video call">
//         <VideoIcon />
//       </Box>

//       {/* Video Dialog */}
//       <StyledDialog
//         open={open}
//         onClose={closeDialogOnly}
//         fullScreen={isFullScreen}
//         isFullScreen={isFullScreen}
//       >
//         <Header isFullScreen={isFullScreen}>
//           <StyledFab
//             onClick={toggleFullScreen}
//             aria-label="Toggle fullscreen"
//             size={isFullScreen ? "medium" : "small"}
//             disabled={isTransitioning}
//           >
//             <FullScreen />
//           </StyledFab>

//           <ParticipantInfo isFullScreen={isFullScreen}>
//             <h2>{name}</h2>
//             <p>Connecting...</p>
//           </ParticipantInfo>

//           <CloseFab
//             onClick={closeDialogOnly}
//             aria-label="Close dialog"
//             size={isFullScreen ? "medium" : "small"}
//           >
//             <Close />
//           </CloseFab>
//         </Header>

//         <VideoContainer>
//           <div
//             style={{
//               display: "flex",
//               gap: "10px",
//               width: "100%",
//               height: "100%",
//               position: "relative",
//             }}
//           >
//             {/* Remote Video */}
//             <video
//               ref={remoteVideoRef}
//               autoPlay
//               playsInline
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "fill",
//               }}
//             />

//             {/* Local Video */}
//             <video
//               ref={localVideoRef}
//               autoPlay
//               playsInline
//               muted
//               style={{
//                 position: "absolute",
//                 top: 120,
//                 right: 50,
//                 width: "250px",
//                 height: "200px",
//                 borderRadius: "10px",
//                 boxSizing: "border-box",
//                 objectFit: "fill",
//               }}
//             />
//           </div>
//         </VideoContainer>

//         <ActionBar isFullScreen={isFullScreen}>
//           {actionButtons.map((button, index) => (
//             <StyledFab
//               key={index}
//               onClick={button.onClick}
//               aria-label={button.label}
//               size={isFullScreen ? "medium" : "small"}
//               disabled={isTransitioning}
//             >
//               {button.icon}
//             </StyledFab>
//           ))}
//         </ActionBar>
//       </StyledDialog>
//     </>
//   );
// };

// export default VideoCall;


import { useState, useRef } from "react";
import { Box } from "@mui/material";
import { Close } from "@mui/icons-material";
import VideoIcon from "../../../../assets/icons/VideoIcon";
import CloseVideo from "../../../../assets/icons/CloseVideo";
import ChatVideo from "../../../../assets/icons/ChatVideo";
import CameraVideo from "../../../../assets/icons/CameraVideo";
import SoundVideo from "../../../../assets/icons/SoundVideo";
import MicVideo from "../../../../assets/icons/MicVideo";
import FullScreen from "../../../../assets/icons/FullScreen";
import {
  StyledFab,
  CloseFab,
  StyledDialog,
  ActionBar,
  Header,
  VideoContainer,
  ParticipantInfo,
} from "./VideoCallStyles";
import { useWebRTC } from "../../../../hooks/useWebRTC";

const VideoCall = ({ name, id }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [open, setOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const roomId = id || "default-room";

  const { startCall, toggleMic, toggleCamera, stopMediaStream } = useWebRTC(
    roomId,
    localVideoRef,
    remoteVideoRef
  );

  const openDialog = async () => {
    setOpen(true);
    await startCall();
  };
  const closeDialogOnly = () => setOpen(false);
  const endCallCompletely = () => {
    stopMediaStream();
    setOpen(false);
  };
  const toggleFullScreen = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setIsFullScreen((prev) => !prev);
      setTimeout(() => setIsTransitioning(false), 400);
    }
  };

  const actionButtons = [
    { icon: <MicVideo />, label: "Toggle Microphone", onClick: toggleMic },
    { icon: <CameraVideo />, label: "Toggle Camera", onClick: toggleCamera },
    { icon: <SoundVideo />, label: "Adjust Volume", onClick: () => {} },
    { icon: <ChatVideo />, label: "Open Chat", onClick: () => {} },
    { icon: <CloseVideo />, label: "End Call", onClick: endCallCompletely },
  ];

  return (
    <>
      <Box sx={{ cursor: "pointer" }} onClick={openDialog} aria-label="Start video call">
        <VideoIcon />
      </Box>

      <StyledDialog
        open={open}
        onClose={closeDialogOnly}
        fullScreen={isFullScreen}
        isFullScreen={isFullScreen}
      >
        <Header isFullScreen={isFullScreen}>
          <StyledFab
            onClick={toggleFullScreen}
            aria-label="Toggle fullscreen"
            size={isFullScreen ? "medium" : "small"}
            disabled={isTransitioning}
          >
            <FullScreen />
          </StyledFab>

          <ParticipantInfo isFullScreen={isFullScreen}>
            <h2>{name}</h2>
            <p>Connecting...</p>
          </ParticipantInfo>

          <CloseFab
            onClick={closeDialogOnly}
            aria-label="Close dialog"
            size={isFullScreen ? "medium" : "small"}
          >
            <Close />
          </CloseFab>
        </Header>

        <VideoContainer>
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "fill" }}
            />
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              style={{
                position: "absolute",
                top: 120,
                right: 50,
                width: "250px",
                height: "200px",
                borderRadius: "10px",
                objectFit: "fill",
              }}
            />
          </div>
        </VideoContainer>

        <ActionBar isFullScreen={isFullScreen}>
          {actionButtons.map((button, index) => (
            <StyledFab
              key={index}
              onClick={button.onClick}
              aria-label={button.label}
              size={isFullScreen ? "medium" : "small"}
              disabled={isTransitioning}
            >
              {button.icon}
            </StyledFab>
          ))}
        </ActionBar>
      </StyledDialog>
    </>
  );
};

export default VideoCall;

