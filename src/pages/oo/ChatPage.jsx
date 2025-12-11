// import { useEffect, useState } from "react";
// import axios from "./axios";
// import { useNavigate } from "react-router-dom";

// export default function ChatPage() {
//   const [chats, setChats] = useState([]);
//   const [selectedChatId, setSelectedChatId] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [messageInput, setMessageInput] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get("/chat/chats").then((res) => setChats(res.data));
//   }, []);

//   useEffect(() => {
//     if (selectedChatId) {
//       axios.get(`/chat/chats/${selectedChatId}`).then((res) => setMessages(res.data));
//     }
//   }, [selectedChatId]);

//   const startCall = async (receiverId) => {
//     const res = await axios.post("/call/start", { receiverId });
//     navigate(`/call/${res.data.callId}`); // الانتقال لصفحة المكالمة
//   };

//   const sendMessage = async () => {
//     if (!messageInput.trim()) return;
//     await axios.post("/chat/send-message", {
//       chatId: selectedChatId,
//       text: messageInput,
//     });
//     setMessageInput("");
//     // أعد تحميل الرسائل بعد الإرسال
//     const res = await axios.get(`/chat/chats/${selectedChatId}`);
//     setMessages(res.data);
//   };

//   const selectedChat = chats.find((c) => c.chatId === selectedChatId);

//   return (
//     <div className="flex h-screen">
//       {/* Sidebar */}
//       <div className="w-1/3 border-r p-4 overflow-auto">
//         <h2 className="text-xl font-bold mb-4">My Chats</h2>
//         <ul>
//           {chats.map((chat) => (
//             <li
//               key={chat.chatId}
//               onClick={() => setSelectedChatId(chat.chatId)}
//               className={`p-2 mb-2 cursor-pointer hover:bg-gray-200 ${selectedChatId === chat.chatId ? "bg-gray-300" : ""}`}
//             >
//               {chat.otherUserName || "Chat"}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Chat Window */}
//       <div className="flex-1 p-4 flex flex-col">
//         {selectedChatId ? (
//           <>
//             <div className="flex justify-between items-center mb-2 border-b pb-2">
//               <h2 className="text-xl font-bold">{selectedChat?.otherUserName || "Chat"}</h2>
//               {selectedChat && (
//                 <button
//                   onClick={() => startCall(selectedChat.otherUserId)}
//                   className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
//                 >
//                   ابدأ المكالمة
//                 </button>
//               )}
//             </div>

//             <div className="flex-1 overflow-y-auto space-y-2 p-2 border mb-2 rounded">
//               {messages.map((m) => (
//                 <div
//                   key={m.messageId}
//                   className={`p-2 rounded max-w-[70%] ${m.senderId === localStorage.getItem("userId") ? "bg-blue-500 text-white self-end ml-auto" : "bg-gray-200"}`}
//                 >
//                   {m.text}
//                 </div>
//               ))}
//             </div>

//             <div className="flex space-x-2">
//               <input
//                 className="flex-1 border p-2 rounded"
//                 placeholder="اكتب رسالة..."
//                 value={messageInput}
//                 onChange={(e) => setMessageInput(e.target.value)}
//               />
//               <button onClick={sendMessage} className="bg-green-500 text-white px-4 rounded hover:bg-green-600">
//                 إرسال
//               </button>
//             </div>
//           </>
//         ) : (
//           <p className="text-center mt-10">اختر محادثة من القائمة</p>
//         )}
//       </div>
//     </div>
//   );
// }
