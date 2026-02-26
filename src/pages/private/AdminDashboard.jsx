import { useEffect, useState } from "react";
import "./AdminDashboard.css";
import { useApi } from "../../hooks/useApi";
import { Link } from "react-router-dom";

export function AdminDashboard() {
  const { callApi } = useApi();
  const [stats, setStats] = useState({
    todayOrders: 0,
    revenue: 0,
    customersToday: 0,
    avgPrepMinutes: 0,
    busiestHours: [],
    topItems: [],
    recentOrders: [],
  });

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", `/admin/dashboard`);
      setStats(res.data);
    };
    load();
  }, [callApi]);

  const currency = "NPR";
  const busiestHours = stats.busiestHours?.length
    ? stats.busiestHours
    : [
        { hour: "7am", pct: 20 },
        { hour: "8am", pct: 45 },
        { hour: "9am", pct: 70 },
        { hour: "10am", pct: 55 },
        { hour: "11am", pct: 62 },
        { hour: "12pm", pct: 78 },
        { hour: "1pm", pct: 68 },
        { hour: "2pm", pct: 58 },
        { hour: "3pm", pct: 42 },
        { hour: "4pm", pct: 36 },
        { hour: "5pm", pct: 48 },
        { hour: "6pm", pct: 30 },
      ];

  const topItems = stats.topItems?.length
    ? stats.topItems
    : [
        { name: "Latte", qty: 45, pct: 92 },
        { name: "Cappuccino", qty: 38, pct: 78 },
        { name: "Club Sandwich", qty: 29, pct: 60 },
        { name: "Cold Brew", qty: 24, pct: 52 },
        { name: "Brownie", qty: 20, pct: 45 },
      ];

  const recentOrders = stats.recentOrders?.length
    ? stats.recentOrders
    : [
        { id: "ORD-001", customer: "Aarav Sharma", items: "2 items", total: 750, status: "Preparing" },
        { id: "ORD-002", customer: "Priya Adhikari", items: "2 items", total: 580, status: "Pending" },
        { id: "ORD-003", customer: "Bikash Thapa", items: "2 items", total: 770, status: "Ready" },
        { id: "ORD-004", customer: "Sita Rai", items: "1 items", total: 840, status: "Completed" },
        { id: "ORD-005", customer: "Rajan Poudel", items: "2 items", total: 1460, status: "Accepted" },
      ];

  const kpis = [
    { label: "Today Orders", value: stats.todayOrders, change: "+12%" },
    { label: "Today Revenue", value: `${currency} ${Number(stats.revenue || 0).toLocaleString()}`, change: "+8%" },
    { label: "Customers Today", value: stats.customersToday, change: "+5%" },
    { label: "Avg Prep Time", value: `${stats.avgPrepMinutes} min`, change: "-2 min" },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__header">
        <div>
          <p className="admin-eyebrow">Admin</p>
          <h1>Dashboard</h1>
        </div>
        <div className="admin-avatar" aria-hidden="true">A</div>
      </div>

      <div className="kpi-grid">
        {kpis.map(kpi => (
          <div key={kpi.label} className="kpi-card">
            <div className="kpi-meta">
              <div className="kpi-label">{kpi.label}</div>
              <div className="kpi-icon" aria-hidden="true">•</div>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-change">{kpi.change}</div>
          </div>
        ))}
      </div>

      <div className="charts-row">
        <div className="card">
          <h3>Busiest Hours</h3>
          <div className="bar-chart">
            {busiestHours.map(h => (
              <div key={h.hour} className="bar-item">
                <div className="bar" style={{ height: `${h.pct}%` }} />
                <span>{h.hour}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Top Selling Items</h3>
          <div className="top-items">
            {topItems.map((item, i) => (
              <div key={item.name} className="item-row">
                <div className="item-info">
                  <span className="item-rank">{i + 1}. {item.name}</span>
                  <span className="item-orders">{item.qty} orders</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${item.pct || 0}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Recent Orders</h3>
          <Link to="/admin/orders" className="view-all-btn">View All</Link>
        </div>
        <div className="orders-table">
          <div className="table-header">
            <span>Order</span>
            <span>Customer</span>
            <span>Items</span>
            <span>Total</span>
            <span>Status</span>
          </div>
          <div className="table-body">
            {recentOrders.map(order => (
              <div key={order.id} className="table-row">
                <span>{order.id}</span>
                <span>{order.customer}</span>
                <span>{order.items}</span>
                <span>{currency} {Number(order.total).toLocaleString()}</span>
                <span className={`status-pill status-${order.status.toLowerCase()}`}>{order.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
