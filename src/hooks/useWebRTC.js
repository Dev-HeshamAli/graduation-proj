// // Hook مخصص لإدارة اتصال WebRTC باستخدام SignalR
// import { useEffect, useRef } from "react";
// import * as signalR from "@microsoft/signalr";

// // هوك بياخد: roomId، refs للفيديو المحلي والبعيد
// export const useWebRTC = (roomId, localVideoRef, remoteVideoRef) => {
//   // peerConnection: الاتصال بين الطرفين
//   const peerConnection = useRef(null);
//   // localStream: فيديو وصوت المستخدم الحالي
//   const localStream = useRef(null);
//   // connection: اتصال SignalR
//   const connection = useRef(null);

//   // عند تحميل الـ component
//   useEffect(() => {
//     // إنشاء اتصال SignalR (لكن مش بنشغله غير لما نبدأ المكالمة)
//     connection.current = new signalR.HubConnectionBuilder()
//       .withUrl("https://echob.runasp.net/hubs/chatHub")
//       .withAutomaticReconnect()
//       .build();

//     // تنظيف الاتصال عند إلغاء الكومبوننت أو تغيير room
//     return () => {
//       stopMediaStream();
//     };
//   }, [roomId]);

//   // دالة لبدء المكالمة
//   const startCall = async () => {
//     try {
//       // ✅ 1. الحصول على الكاميرا والمايك من الجهاز
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: true,
//       });

//       // حفظ stream في ref
//       localStream.current = stream;

//       // عرض الفيديو في الـ local video element
//       if (localVideoRef.current) {
//         localVideoRef.current.srcObject = stream;
//       }

//       // ✅ 2. إعداد عرض الفيديو للطرف التاني عند استلام stream
//       peerConnection.current.ontrack = (event) => {
//         if (remoteVideoRef.current) {
//           remoteVideoRef.current.srcObject = event.streams[0];
//         }
//       };

//       // ✅ 3. إنشاء اتصال WebRTC
//       peerConnection.current = new RTCPeerConnection({
//         iceServers: [{ urls: "stun:stun.l.google.com:19302" }], // سيرفرات STUN مجانية
//       });

//       // إضافة الصوت والصورة إلى الـ peer connection
//       stream.getTracks().forEach((track) => {
//         peerConnection.current.addTrack(track, stream);
//       });

//       // ✅ 4. عند توليد ICE Candidate → إرساله لـ backend
//       peerConnection.current.onicecandidate = (event) => {
//         if (event.candidate) {
//           connection.current?.invoke("SendCandidate", roomId, event.candidate);
//         }
//       };

//       // ✅ 5. بدء الاتصال بـ SignalR والإنضمام إلى الغرفة
//       await connection.current.start();
//       await connection.current.invoke("JoinRoom", roomId);

//       // ✅ استقبال الـ Offer من الطرف التاني (لو أنت المستقبل)
//       connection.current.on("ReceiveOffer", async (offer) => {
//         await peerConnection.current.setRemoteDescription(
//           new RTCSessionDescription(offer)
//         );
//         const answer = await peerConnection.current.createAnswer();
//         await peerConnection.current.setLocalDescription(answer);
//         connection.current.invoke("SendAnswer", roomId, answer);
//       });

//       // ✅ استقبال الـ Answer (لو أنت اللي بدأت الاتصال)
//       connection.current.on("ReceiveAnswer", async (answer) => {
//         await peerConnection.current.setRemoteDescription(
//           new RTCSessionDescription(answer)
//         );
//       });

//       // ✅ استقبال ICE Candidates من الطرف التاني
//       connection.current.on("ReceiveCandidate", async (candidate) => {
//         await peerConnection.current.addIceCandidate(
//           new RTCIceCandidate(candidate)
//         );
//       });

//       // ✅ 6. إنشاء Offer وإرساله للطرف التاني
//       const offer = await peerConnection.current.createOffer();
//       await peerConnection.current.setLocalDescription(offer);
//       connection.current.invoke("SendOffer", roomId, offer);
//     } catch (err) {
//       console.error("Error starting call:", err);
//     }
//   };

//   // ✅ تفعيل/تعطيل المايكروفون
//   const toggleMic = () => {
//     localStream.current?.getAudioTracks().forEach((track) => {
//       track.enabled = !track.enabled;
//     });
//   };

//   // ✅ تفعيل/تعطيل الكاميرا
//   const toggleCamera = () => {
//     localStream.current?.getVideoTracks().forEach((track) => {
//       track.enabled = !track.enabled;
//     });
//   };

//   // ✅ إيقاف الاتصال (عند إنهاء المكالمة أو الخروج)
//   const stopMediaStream = () => {
//     // إيقاف الكاميرا والمايك
//     if (localStream.current) {
//       localStream.current.getTracks().forEach((track) => track.stop());
//     }

//     // إغلاق الاتصال بين الطرفين
//     peerConnection.current?.close();
//     peerConnection.current = null;

//     // فصل SignalR
//     connection.current?.stop();
//     connection.current = null;
//   };

//   // القيم اللي بيرجعها الهُوك علشان تستخدمها في الواجهة
//   return { startCall, toggleMic, toggleCamera, stopMediaStream };
// };


// // useWebRTC.js
// import { useEffect, useRef } from "react";
// import * as signalR from "@microsoft/signalr";

// export const useWebRTC = (roomId, localVideoRef, remoteVideoRef) => {
//   const peerConnection = useRef(null);
//   const localStream = useRef(null);
//   const connection = useRef(null);

//   useEffect(() => {
//     connection.current = new signalR.HubConnectionBuilder()
//       .withUrl("https://echob.runasp.net/callHub", {
//         accessTokenFactory: () => localStorage.getItem("token"),
//       })
//       .withAutomaticReconnect()
//       .build();

//     return () => stopMediaStream();
//   }, [roomId]);

//   const setupPeerConnection = async () => {
//     peerConnection.current = new RTCPeerConnection({
//       iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
//     });

//     peerConnection.current.ontrack = (event) => {
//       if (remoteVideoRef.current) {
//         remoteVideoRef.current.srcObject = event.streams[0];
//       }
//     };

//     peerConnection.current.onicecandidate = (event) => {
//       if (event.candidate) {
//         connection.current.invoke("SendCandidate", roomId, event.candidate);
//       }
//     };
//   };

//   const setupSignalRListeners = async () => {
//     connection.current.on("ReceiveOffer", async (offer) => {
//       await setupPeerConnection();
//       await peerConnection.current.setRemoteDescription(new RTCSessionDescription(offer));
//       const answer = await peerConnection.current.createAnswer();
//       await peerConnection.current.setLocalDescription(answer);
//       connection.current.invoke("SendAnswer", roomId, answer);
//     });

//     connection.current.on("ReceiveAnswer", async (answer) => {
//       await peerConnection.current.setRemoteDescription(new RTCSessionDescription(answer));
//     });

//     connection.current.on("ReceiveCandidate", async (candidate) => {
//       await peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
//     });
//   };

//   const startCall = async () => {
//     localStream.current = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

//     if (localVideoRef.current) {
//       localVideoRef.current.srcObject = localStream.current;
//     }

//     await setupPeerConnection();

//     localStream.current.getTracks().forEach((track) => peerConnection.current.addTrack(track, localStream.current));
//     await connection.current.start();
//     await setupSignalRListeners();

//     await connection.current.invoke("JoinRoom", roomId);

//     const offer = await peerConnection.current.createOffer();
//     await peerConnection.current.setLocalDescription(offer);
//     connection.current.invoke("SendOffer", roomId, offer);
//   };

//   const toggleMic = () => {
//     localStream.current?.getAudioTracks().forEach((track) => (track.enabled = !track.enabled));
//   };

//   const toggleCamera = () => {
//     localStream.current?.getVideoTracks().forEach((track) => (track.enabled = !track.enabled));
//   };

//   const stopMediaStream = async () => {
//     localStream.current?.getTracks().forEach((track) => track.stop());
//     peerConnection.current?.close();
//     peerConnection.current = null;
//     await connection.current?.stop();
//     connection.current = null;
//   };

//   return { startCall, toggleMic, toggleCamera, stopMediaStream };
// };

import { useEffect, useRef } from "react";

export const useWebRTC = (roomId, localVideoRef, remoteVideoRef) => {
  const peerConnection = useRef(null);
  const localStream = useRef(null);

  useEffect(() => {
    return () => stopMediaStream();
  }, []);

  const setupPeerConnection = async () => {
    peerConnection.current = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    peerConnection.current.ontrack = (event) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0];
    };
  };

  const startCall = async () => {
    localStream.current = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = localStream.current;
    }

    await setupPeerConnection();

    localStream.current.getTracks().forEach((track) => peerConnection.current.addTrack(track, localStream.current));

    const offer = await peerConnection.current.createOffer();
    await peerConnection.current.setLocalDescription(offer);

    // هنا بنعمل اتصال داخلي لنفس الصفحة
    const answerPeer = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });

    answerPeer.ontrack = (e) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = e.streams[0];
    };
    localStream.current.getTracks().forEach((track) => answerPeer.addTrack(track, localStream.current));
    await answerPeer.setRemoteDescription(peerConnection.current.localDescription);
    const answer = await answerPeer.createAnswer();
    await answerPeer.setLocalDescription(answer);

    await peerConnection.current.setRemoteDescription(answerPeer.localDescription);
  };

  const toggleMic = () => {
    localStream.current?.getAudioTracks().forEach((track) => (track.enabled = !track.enabled));
  };
  const toggleCamera = () => {
    localStream.current?.getVideoTracks().forEach((track) => (track.enabled = !track.enabled));
  };
  const stopMediaStream = async () => {
    localStream.current?.getTracks().forEach((track) => track.stop());
    peerConnection.current?.close();
    peerConnection.current = null;
  };

  return { startCall, toggleMic, toggleCamera, stopMediaStream };
};
