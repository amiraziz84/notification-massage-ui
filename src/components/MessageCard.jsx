import React from "react";
import "./MessageCard.css";

export default function MessageCard({ sender, text }) {
  return (
    <div className="message-card">
      <h4>{sender}</h4>
      <p>{text}</p>
    </div>
  );
}
