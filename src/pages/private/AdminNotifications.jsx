import { useEffect, useState } from "react";
import "./AdminNotifications.css";
import { useApi } from "../../hooks/useApi";

export default function AdminNotifications() {
  const { callApi } = useApi();
  const [message, setMessage] = useState("");
  const [type, setType] = useState("General");
  const [schedule, setSchedule] = useState("");
  const [target, setTarget] = useState("All customers");
  const [list, setList] = useState([]);

  useEffect(() => {
    // future: load scheduled notifications
    setList([]);
  }, []);

  const handleSend = async () => {
    if (!message.trim()) return alert("Message is required");
    await callApi("POST", "/notifications", {
      userId: 1,
      title: "Announcement",
      message,
      type: "Announcements",
    });
    setMessage("");
    alert("Notification sent");
  };

  return (
    <div className="admin-notifications-page">
      <div className="compose-card">
        <h2>Send Announcement</h2>
        <textarea
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div className="form-row">
          <div>
            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>General</option>
              <option>Promo</option>
              <option>Maintenance</option>
            </select>
          </div>
          <div>
            <label>Schedule</label>
            <input type="datetime-local" value={schedule} onChange={(e) => setSchedule(e.target.value)} />
          </div>
          <div>
            <label>Target</label>
            <select value={target} onChange={(e) => setTarget(e.target.value)}>
              <option>All customers</option>
              <option>By order history</option>
              <option>By location</option>
            </select>
          </div>
        </div>
        <button onClick={handleSend}>Send</button>
      </div>

      <div className="scheduled-list">
        <h3>Scheduled Notifications</h3>
        {list.length === 0 ? (
          <p className="empty">No scheduled notifications</p>
        ) : (
          list.map((n) => (
            <div key={n.id} className="scheduled-card">
              <div>
                <strong>{n.message}</strong>
                <span>{n.type}</span>
              </div>
              <div>{n.time}</div>
              <div className="actions">
                <button>Edit</button>
                <button>Delete</button>
                <button>Send now</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
