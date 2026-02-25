import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import QRCode from "react-qr-code";
import "./OrderTracking.css";
import { useApi } from "../../hooks/useApi";

const STATUS_STEPS = [
  { key: "ORDER_RECEIVED", label: "Order Received" },
  { key: "PREPARING", label: "Preparing" },
  { key: "READY", label: "Ready for Pickup" },
  { key: "COMPLETED", label: "Completed" },
];

const formatStatus = (status) => status.replaceAll("_", " ");

export default function OrderTracking() {
  const { id } = useParams();
  const { callApi } = useApi();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", `/orders/${id}`);
      setOrder(res.data);
    };
    load();
  }, [id, callApi]);

  const timeline = useMemo(() => {
    if (!order?.OrderStatusHistories) return [];
    const historyMap = new Map(
      order.OrderStatusHistories.map((h) => [h.status, h.createdAt])
    );
    return STATUS_STEPS.map((step) => {
      const time = historyMap.get(step.key);
      if (time) {
        return { label: step.label, status: "completed", time: new Date(time).toLocaleTimeString() };
      }
      if (order.status === step.key) {
        return { label: step.label, status: "active", time: "--" };
      }
      return { label: step.label, status: "pending", time: "--" };
    });
  }, [order]);

  const items = order?.OrderItems || [];
  const total = items.reduce((sum, item) => sum + Number(item.totalPrice), 0);

  if (!order) {
    return (
      <div className="order-track-page">
        <div className="order-track-card">Loading...</div>
      </div>
    );
  }

  return (
    <div className="order-track-page">
      <div className="order-track-card">
        <div className="order-header">
          <div>
            <h1>Order #{order.id}</h1>
            <p className="eta">Estimated {order.expectedArrivalMinutes || 12} minutes</p>
          </div>
          <span className="status-badge">{formatStatus(order.status)}</span>
        </div>

        <div className="timeline">
          {timeline.map((step, index) => (
            <div key={step.label} className={`timeline-step ${step.status}`}>
              <div className="timeline-marker">
                {step.status === "completed" ? "OK" : step.status === "active" ? "..." : "o"}
              </div>
              <div className="timeline-content">
                <div className="timeline-label">{step.label}</div>
                <div className="timeline-time">{step.time}</div>
              </div>
              {index !== timeline.length - 1 && <div className="timeline-line" />}
            </div>
          ))}
        </div>

        <div className="order-details">
          <h2>Order Details</h2>
          <div className="items-list">
            {items.map((item) => (
              <div key={item.id} className="item-row">
                <span>{item.quantity}x {item.MenuItem?.name}</span>
                <span>Rs. {item.totalPrice}</span>
              </div>
            ))}
          </div>
          <div className="item-row total">
            <strong>Total</strong>
            <strong>Rs. {total}</strong>
          </div>
          <div className="meta-grid">
            <div>
              <span className="meta-label">Order Type</span>
              <span>{order.orderType}</span>
            </div>
            <div>
              <span className="meta-label">Customer</span>
              <span>{order.User?.firstName} {order.User?.lastName}</span>
              <span>{order.User?.phone}</span>
              <span>{order.User?.email}</span>
            </div>
            <div>
              <span className="meta-label">Special Instructions</span>
              <span className="italic">{order.specialInstructions || "None"}</span>
            </div>
          </div>
        </div>

        <div className="actions">
          <button
            className="primary-btn"
            onClick={() => callApi("POST", `/orders/${order.id}/arriving`, { minutes: 10 })}
          >
            I'm arriving soon
          </button>
          <button className="secondary-btn">View receipt</button>
          <button className="tertiary-btn">QR Code</button>
        </div>

        <div className="token-card">
          <div>
            <h3>OTP: {order.otpCode}</h3>
            <p>Show this to staff when you arrive</p>
          </div>
          <QRCode value={order.qrToken} size={120} />
        </div>
      </div>
    </div>
  );
}
