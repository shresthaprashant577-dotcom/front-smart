import { useEffect, useMemo, useState } from "react";
import "./AdminOrders.css";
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

export default function AdminOrders() {
  const { callApi } = useApi();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("Date");
  const [selected, setSelected] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await callApi(
        "GET",
        `/admin/orders?status=${filter}&search=${search}&sort=${sortBy.toLowerCase()}`
      );
      setOrders(res.data || []);
    };
    load();
  }, [callApi, filter, search, sortBy]);

  const filtered = useMemo(() => orders, [orders]);

  return (
    <div className="admin-orders-page">
      <header className="orders-header">
        <h1>Orders</h1>
        <div className="orders-controls">
          <input
            className="search-input"
            placeholder="Search by Order ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                className={filter === f.value ? "active" : ""}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="Date">By Date</option>
            <option value="Total">By Total</option>
            <option value="Status">By Status</option>
          </select>
        </div>
      </header>

      <div className="orders-table">
        <div className="orders-row header">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Items</span>
          <span>Total</span>
          <span>Status</span>
          <span>Time</span>
          <span>Actions</span>
        </div>

        {filtered.map((order) => (
          <div key={order.id} className="orders-row" onClick={() => setSelected(order)}>
            <span>#{order.id}</span>
            <span>{order.User?.firstName} {order.User?.lastName}</span>
            <span>{order.OrderItems?.length || 0}</span>
            <span>Rs. {Number(order.totalAmount || 0).toFixed(2)}</span>
            <span className={`status-badge ${statusClass(order.status)}`}>{formatStatus(order.status)}</span>
            <span>{order.createdAt ? new Date(order.createdAt).toLocaleTimeString() : "--"}</span>
            <div className="actions">
              <button>View</button>
              <button>QR</button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  callApi("PATCH", `/orders/${order.id}/status`, { status: "COMPLETED" });
                }}
              >
                Complete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="orders-cards">
        {filtered.map((order) => (
          <div key={order.id} className="order-card">
            <div>
              <strong>#{order.id}</strong>
              <span>{order.User?.firstName} {order.User?.lastName}</span>
            </div>
            <div className="card-meta">
              <span>{order.OrderItems?.length || 0} items</span>
              <span>Rs. {Number(order.totalAmount || 0).toFixed(2)}</span>
            </div>
            <div className={`status-badge ${statusClass(order.status)}`}>{formatStatus(order.status)}</div>
            <button onClick={() => setSelected(order)}>View Details</button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Order #{selected.id}</h3>
            <p><strong>Customer:</strong> {selected.User?.firstName} {selected.User?.lastName}</p>
            <p><strong>Items:</strong> {selected.OrderItems?.length || 0}</p>
            <p><strong>Total:</strong> Rs. {Number(selected.totalAmount || 0).toFixed(2)}</p>
            <p><strong>Status:</strong> {formatStatus(selected.status)}</p>
            <p><strong>Notes:</strong> {selected.specialInstructions || "None"}</p>
            <div className="modal-actions">
              <button onClick={() => callApi("PATCH", `/orders/${selected.id}/status`, { status: "COMPLETED" })}>Complete</button>
              <button onClick={() => callApi("PATCH", `/orders/${selected.id}/status`, { status: "CANCELLED" })}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
