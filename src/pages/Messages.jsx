import React, { useEffect, useState } from "react";
import MessageCard from "../components/MessageCard";
import "./Messages.css";
import { getMessages } from "../services/api";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  console.log("🧠 Component render hua");

  useEffect(() => {
    console.log("🚀 useEffect chala");
    const fetchMessages = async () => {
      try {
        console.log("🌐 API call start ho rahi hai...");
        const data = await getMessages();
        console.log("✅ API response:", data);
        setMessages(data);
      } catch (err) {
        console.error("❌ Error fetching messages:", err);
        setError("Failed to load messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  if (loading) return <p>⏳ Loading messages...</p>;
  if (error) return <p>⚠️ {error}</p>;

  return (
    <div className="messages">
      <h1>Messages</h1>
      {messages.length === 0 ? (
        <p>No messages available.</p>
      ) : (
        messages.map((msg) => (
          <MessageCard key={msg.id} sender={msg.sender} text={msg.text} />
        ))
      )}
    </div>
  );
}
