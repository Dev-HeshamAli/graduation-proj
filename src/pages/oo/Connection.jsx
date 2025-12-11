// // src/signalr/connection.js
// import * as signalR from "@microsoft/signalr";

// export const connection = new signalR.HubConnectionBuilder()
//   .withUrl("https://localhost:5001/hubs/call", {
//     accessTokenFactory: () => localStorage.getItem("token"),
//   })
//   .withAutomaticReconnect()
//   .build();

// export const startSignalR = async () => {
//   try {
//     if (connection.state === "Disconnected") {
//       await connection.start();
//       console.log("✅ SignalR Connected");
//     }
//   } catch (error) {
//     console.error("❌ SignalR Error", error);
//   }
// };
