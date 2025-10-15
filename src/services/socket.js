import { io } from "socket.io-client";

// Change to your backend socket server URL
const SOCKET_URL = "http://localhost:3002";

export const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
});

socket.on("connect", () => {
  console.log("✅ Connected to WebSocket server:", SOCKET_URL);
});
