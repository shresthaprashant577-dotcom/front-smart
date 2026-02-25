import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Notifications.css";
import { useApi } from "../../hooks/useApi";
import { io } from "socket.io-client";

const FILTERS = ["All", "Orders", "Announcements", "Promotions"];

const iconForType = (type) => {
  if (type === "Orders") return "☕";
  if (type === "Announcements") return "🔔";
  if (type === "Promotions") return "🎁";
  return "🔔";
};

export default function Notifications() {
  const navigate = useNavigate();
  const { callApi } = useApi();
  const [activeFilter, setActiveFilter] = useState("All");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await callApi("GET", "/notifications");
        setNotifications(res.data || []);
      } catch {
        setNotifications([]);
      }
    };
    load();
  }, [callApi]);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) return;
    const user = JSON.parse(userData);
    const socket = io(import.meta.env.VITE_API_BASE_URL?.replace("/api", "") || "http://localhost:5000");
    socket.emit("join", user.id);
    socket.on("notification", (payload) => {
      setNotifications((prev) => [payload, ...prev]);
    });
    return () => socket.disconnect();
  }, []);

  const filtered = notifications.filter((n) =>
    activeFilter === "All" ? true : n.type === activeFilter
  );

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>Notifications</h1>
        <div className="filter-tabs">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No notifications yet</div>
      ) : (
        <div className="notification-list">
          {filtered.map((note) => (
            <div key={note.id} className="notification-card">
              <div className="note-icon">{iconForType(note.type)}</div>
              <div className="note-body">
                <div className="note-title">
                  <strong>{note.title}</strong>
                  {!note.read && <span className="unread-dot" />}
                </div>
                <p>{note.message}</p>
                <span className="note-time">{note.time || "Just now"}</span>
              </div>
              <button
                className="view-btn"
                onClick={async () => {
                  try {
                    await callApi("PATCH", `/notifications/${note.id}/read`);
                  } catch {}
                  navigate(note.link || "/dashboard/orders");
                }}
              >
                View →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
