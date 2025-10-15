import React, { createContext, useEffect, useState } from "react";
import { socket } from "../services/socket";

export const WebSocketContext = createContext();

export default function WebSocketProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    socket.on("newNotification", (data) => {
      setNotifications((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("newNotification");
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{ notifications }}>
      {children}
    </WebSocketContext.Provider>
  );
}
