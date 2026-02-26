import { useEffect, useState } from "react";
import "./AdminCustomers.css";
import { useApi } from "../../hooks/useApi";

export default function AdminCustomers() {
  const { callApi } = useApi();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", "/users/customers");
      setCustomers(res.data || []);
    };
    load();
  }, [callApi]);

  const filtered = customers.filter((c) => {
    const term = search.toLowerCase();
    return (
      c.firstName?.toLowerCase().includes(term) ||
      c.lastName?.toLowerCase().includes(term) ||
      c.email?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="admin-customers">
      <h1>Customers</h1>

      <div className="search-box">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Last Order</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} onClick={() => setSelected(c)}>
                  <td className="font-medium">{c.firstName} {c.lastName}</td>
                  <td className="text-muted">{c.phone || "--"}</td>
                  <td className="text-muted">{c.email}</td>
                  <td>{c.totalOrders ?? 0}</td>
                  <td className="font-medium">NPR {c.totalSpent ? Number(c.totalSpent).toLocaleString() : "0"}</td>
                  <td className="text-muted">{c.lastOrder ? new Date(c.lastOrder).toISOString().slice(0, 10) : "--"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="sheet-overlay" onClick={() => setSelected(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-header">
              <h3>{selected.firstName} {selected.lastName}</h3>
            </div>
            <div className="sheet-content">
              <div className="customer-avatar">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div className="customer-info">
                <p className="customer-name">{selected.firstName} {selected.lastName}</p>
                <p className="customer-email">{selected.email}</p>
              </div>
              <div className="separator"/>
              <div className="info-grid">
                <div>
                  <p className="info-label">Phone</p>
                  <p className="info-value">{selected.phone || "--"}</p>
                </div>
                <div>
                  <p className="info-label">Total Orders</p>
                  <p className="info-value">{selected.totalOrders ?? 0}</p>
                </div>
                <div>
                  <p className="info-label">Total Spent</p>
                  <p className="info-value">NPR {selected.totalSpent ? Number(selected.totalSpent).toLocaleString() : "0"}</p>
                </div>
                <div>
                  <p className="info-label">Last Order</p>
                  <p className="info-value">{selected.lastOrder ? new Date(selected.lastOrder).toISOString().slice(0, 10) : "--"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
