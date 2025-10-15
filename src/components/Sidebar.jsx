import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/notifications">Notifications</Link></li>
        <li><Link to="/messages">Messages</Link></li>
        <li><Link to="/uploads">Uploads</Link></li>
      </ul>
    </aside>
  );
}
