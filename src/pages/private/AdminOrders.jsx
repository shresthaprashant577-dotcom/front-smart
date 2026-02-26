import { useEffect, useMemo, useState } from "react";
import "./AdminOrders.css";
import { useApi } from "../../hooks/useApi";
import { Search, QrCode, Clock4, Eye } from "lucide-react";

const FILTERS = [
  { label: "All", value: "ALL" },
  { label: "Pending", value: "ORDER_RECEIVED" },
  { label: "Accepted", value: "ORDER_RECEIVED" },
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
  const [qrToken, setQrToken] = useState("");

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
  const incoming = [
    { id: "ORD-005", customer: "Rajan Poudel", eta: "10 min" },
  ];

  return (
    <div className="admin-orders-page">
      <div className="orders-main">
        <header className="orders-header">
          <h1>Orders Management</h1>
          <div className="orders-toolbar">
            <div className="filter-tabs">
              {FILTERS.map((f) => (
                <button
                  key={`${f.label}-${f.value}`}
                  className={filter === f.value ? "active" : ""}
                  onClick={() => setFilter(f.value)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="orders-controls">
              <div className="search-field">
                <Search className="orders-search-icon" />
                <input
                  className="search-input"
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="Date">All Types</option>
                <option value="Total">Pickup</option>
                <option value="Status">Delivery</option>
              </select>
            </div>
          </div>
        </header>

        <div className="orders-table">
          <div className="orders-row header">
            <span>Order</span>
            <span>Customer</span>
            <span>Type</span>
            <span>Total</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {filtered.map((order) => (
            <div key={order.id} className="orders-row" onClick={() => setSelected(order)}>
              <span>ORD-{String(order.id).padStart(3, "0")}</span>
              <span>{order.User?.firstName} {order.User?.lastName}</span>
              <span className="pill">Pickup</span>
              <span>NPR {Number(order.totalAmount || 0).toLocaleString()}</span>
              <span className={`status-badge ${statusClass(order.status)}`}>{formatStatus(order.status)}</span>
              <div className="actions">
                <button className="icon-btn" aria-label="View order">
                  <Eye size={16} />
                </button>
                <button className="update-btn">Update</button>
                <button className="icon-btn" aria-label="Print receipt">
                  <span className="print-icon" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="orders-side">
        <div className="side-card">
          <div className="side-card__title">
            <QrCode size={18} />
            <span>Scan QR</span>
          </div>
          <input
            className="qr-input"
            placeholder="Enter QR token (e.g. BB-7X9K2)"
            value={qrToken}
            onChange={(e) => setQrToken(e.target.value)}
          />
          <button className="primary-btn">Lookup Order</button>
        </div>

        <div className="side-card">
          <div className="side-card__title">
            <Clock4 size={18} />
            <span>Incoming (1)</span>
          </div>
          {incoming.map((item) => (
            <div key={item.id} className="incoming-card">
              <div>
                <div className="incoming-id">{item.id}</div>
                <div className="incoming-name">{item.customer}</div>
              </div>
              <span className="incoming-eta">{item.eta}</span>
            </div>
          ))}
        </div>
      </aside>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Order #{selected.id}</h3>
            <p><strong>Customer:</strong> {selected.User?.firstName} {selected.User?.lastName}</p>
            <p><strong>Items:</strong> {selected.OrderItems?.length || 0}</p>
            <p><strong>Total:</strong> NPR {Number(selected.totalAmount || 0).toLocaleString()}</p>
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
