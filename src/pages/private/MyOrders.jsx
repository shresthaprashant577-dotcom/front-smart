import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyOrders.css";
import { useApi } from "../../hooks/useApi";

const FILTERS = [
  { label: "All", value: "ALL" },
  { label: "Order Received", value: "ORDER_RECEIVED" },
  { label: "Preparing", value: "PREPARING" },
  { label: "Ready", value: "READY" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Cancelled", value: "CANCELLED" },
];

const statusClass = (status) => {
  if (status === "COMPLETED") return "completed";
  if (status === "CANCELLED") return "cancelled";
  if (status === "READY") return "ready";
  if (status === "PREPARING") return "preparing";
  return "pending";
};

const formatStatus = (status) => status.replaceAll("_", " ");

export default function MyOrders() {
  const navigate = useNavigate();
  const { callApi } = useApi();
  const [orders, setOrders] = useState([]);
  const [activeFilter, setActiveFilter] = useState("ALL");

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", "/orders/my");
      setOrders(res.data || []);
    };
    load();
  }, [callApi]);

  const filteredOrders = orders.filter((order) => {
    if (activeFilter === "ALL") return true;
    return order.status === activeFilter;
  });

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <div className="filter-tabs">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              className={activeFilter === filter.value ? "active" : ""}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="orders-table">
        <div className="orders-row header">
          <span>Order ID</span>
          <span>Items</span>
          <span>Total</span>
          <span>Status</span>
          <span>Date</span>
          <span>Actions</span>
        </div>

        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="orders-row"
            onClick={() => navigate(`/dashboard/order/${order.id}`)}
          >
            <span>#{order.id}</span>
            <span>{order.OrderItems?.length || 0} items</span>
            <span>Rs. {Number(order.totalAmount || 0).toFixed(2)}</span>
            <span className={`status-badge ${statusClass(order.status)}`}>{formatStatus(order.status)}</span>
            <span>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "--"}</span>
            <button
              className="view-btn"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/dashboard/order/${order.id}`);
              }}
            >
              View
            </button>
          </div>
        ))}
      </div>

      <div className="orders-cards">
        {filteredOrders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="card-header">
              <div>
                <h3>Order #{order.id}</h3>
                <span>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "--"}</span>
              </div>
              <span className={`status-badge ${statusClass(order.status)}`}>{formatStatus(order.status)}</span>
            </div>
            <div className="card-body">
              <p>{order.OrderItems?.length || 0} items</p>
              <strong>Rs. {Number(order.totalAmount || 0).toFixed(2)}</strong>
            </div>
            <button
              className="view-btn"
              onClick={() => navigate(`/dashboard/order/${order.id}`)}
            >
              View Details &rarr;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
