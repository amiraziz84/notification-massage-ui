import React, { useEffect, useState } from "react";
import NotificationCard from "../components/NotificationCard";
import "./Notifications.css";
import { API_BASE_URL } from "../services/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Fetch notifications when page loads
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        console.log("🚀 Fetching notifications...");
        const res = await fetch(`${API_BASE_URL}/notifications`, {
          cache: "no-store",
          headers: { "Cache-Control": "no-cache" },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const data = await res.json();
        console.log("📡 Data fetched:", data);
        setNotifications(data);
      } catch (err) {
        console.error("❌ Error fetching notifications:", err);
        setError("Failed to load notifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []); // <- runs only once when component mounts

  if (loading) return <p className="loading">Loading notifications...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="notifications">
      <h1>Notifications</h1>
      <div className="notification-list">
        {notifications.length === 0 ? (
          <p>No notifications available.</p>
        ) : (
          notifications.map((n) => (
            <NotificationCard key={n.id} title={n.title} message={n.message} />
          ))
        )}
      </div>
    </div>
  );
}
