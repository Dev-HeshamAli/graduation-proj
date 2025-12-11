// import { useEffect, useRef } from "react";
// import { useParams } from "react-router-dom";
// import { connection, startSignalR } from "./Connection";

// export default function CallPage() {
//   const { id } = useParams(); // Call ID
//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const peerConnection = useRef(new RTCPeerConnection()).current;

//   useEffect(() => {
//     startSignalR();

//     // إعداد كاميرا المستخدم
//     navigator.mediaDevices
//       .getUserMedia({ video: true, audio: true })
//       .then((stream) => {
//         localVideoRef.current.srcObject = stream;
//         stream
//           .getTracks()
//           .forEach((track) => peerConnection.addTrack(track, stream));
//       });

//     // إعداد تلقي المسارات من الطرف الآخر
//     peerConnection.ontrack = (event) => {
//       remoteVideoRef.current.srcObject = event.streams[0];
//     };

//     // إعداد استقبال الإشارات من SignalR
//     connection.on("ReceiveOffer", async (callerId, offer) => {
//       await peerConnection.setRemoteDescription(
//         new RTCSessionDescription(offer)
//       );
//       const answer = await peerConnection.createAnswer();
//       await peerConnection.setLocalDescription(answer);
//       await connection.invoke("AnswerCall", callerId, answer);
//     });

//     connection.on("ReceiveAnswer", async (answer) => {
//       await peerConnection.setRemoteDescription(
//         new RTCSessionDescription(answer)
//       );
//     });

//     connection.on("ReceiveIceCandidate", (candidate) => {
//       peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
//     });

//     // إرسال الـ ICE candidates
//     peerConnection.onicecandidate = (event) => {
//       if (event.candidate) {
//         connection.invoke("SendIceCandidate", id, event.candidate);
//       }
//     };
//   }, []);

//   return (
//     <div className="flex flex-col items-center p-4 space-y-4">
//       <h2 className="text-2xl font-bold">Video Call</h2>
//       <div className="flex space-x-4">
//         <video
//           ref={localVideoRef}
//           autoPlay
//           playsInline
//           muted
//           className="w-64 border"
//         />
//         <video
//           ref={remoteVideoRef}
//           autoPlay
//           playsInline
//           className="w-64 border"
//         />
//       </div>
//     </div>
//   );
// }
