import { useEffect, useState } from "react";
import "./AdminCustomers.css";
import { useApi } from "../../hooks/useApi";

export default function AdminCustomers() {
  const { callApi } = useApi();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Latest");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", "/users/customers");
      setCustomers(res.data || []);
    };
    load();
  }, [callApi]);

  const filtered = customers
    .filter((c) => {
      const term = search.toLowerCase();
      return (
        c.firstName?.toLowerCase().includes(term) ||
        c.lastName?.toLowerCase().includes(term) ||
        c.email?.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      if (sortBy === "Latest") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  return (
    <div className="admin-customers-page">
      <header className="customers-header">
        <h1>Customers</h1>
        <div className="customers-controls">
          <input
            className="search-input"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option>Latest</option>
            <option>Spending</option>
            <option>Orders count</option>
          </select>
        </div>
      </header>

      <div className="customers-table">
        <div className="row header">
          <span>Customer</span>
          <span>Email</span>
          <span>Phone</span>
          <span>Total Orders</span>
          <span>Total Spent</span>
          <span>Last Order</span>
          <span>Actions</span>
        </div>

        {filtered.map((c) => (
          <div key={c.id} className="row" onClick={() => setSelected(c)}>
            <span>{c.firstName} {c.lastName}</span>
            <span>{c.email}</span>
            <span>{c.phone}</span>
            <span>{c.totalOrders ?? "--"}</span>
            <span>Rs. {c.totalSpent ? Number(c.totalSpent).toFixed(2) : "--"}</span>
            <span>{c.lastOrder ? new Date(c.lastOrder).toLocaleDateString() : "--"}</span>
            <button className="view-btn">View</button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{selected.firstName} {selected.lastName}</h3>
            <p><strong>Email:</strong> {selected.email}</p>
            <p><strong>Phone:</strong> {selected.phone}</p>
            <p><strong>Address:</strong> {selected.address}</p>
            <div className="modal-actions">
              <button>Message</button>
              <button onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
