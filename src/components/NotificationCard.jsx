import React from "react";
import "./NotificationCard.css";

export default function NotificationCard({ title, message }) {
  return (
    <div className="notification-card">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
