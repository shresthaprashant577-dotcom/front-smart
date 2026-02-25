import { useEffect, useState } from "react";
import "./AdminDashboard.css";
import { useApi } from "../../hooks/useApi";

export function AdminDashboard() {
  const { callApi } = useApi();
  const [range, setRange] = useState("7d");
  const [stats, setStats] = useState({
    todayOrders: 0,
    revenue: 0,
    completionRate: 0,
    avgPrepMinutes: 0,
    revenueOverTime: [],
    busiestHours: [],
    topItems: [],
  });

  useEffect(() => {
    const load = async () => {
      const res = await callApi("GET", `/admin/dashboard?range=${range}`);
      setStats(res.data);
    };
    load();
  }, [callApi, range]);

  const kpis = [
    { title: "Today's Orders", value: `${stats.todayOrders}`, trend: "Updated daily", icon: "Package" },
    { title: "Revenue", value: `?${Number(stats.revenue || 0).toFixed(2)}`, trend: "Last period", icon: "Dollar" },
    { title: "Order Completion Rate", value: `${stats.completionRate}%`, trend: "Last period", icon: "Check", progress: stats.completionRate },
    { title: "Avg Prep Time", value: `${stats.avgPrepMinutes} min`, trend: "Last period", icon: "Clock" },
  ];

  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Overview of today&#39;s operations</p>
        </div>
        <div className="range-tabs">
          <button className={range === "7d" ? "active" : ""} onClick={() => setRange("7d")}>Last 7 days</button>
          <button className={range === "30d" ? "active" : ""} onClick={() => setRange("30d")}>Last 30 days</button>
        </div>
      </header>

      <section className="kpi-grid">
        {kpis.map((kpi) => (
          <div key={kpi.title} className="kpi-card">
            <div className="kpi-header">
              <span>{kpi.title}</span>
              <div className="kpi-icon">{kpi.icon}</div>
            </div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-trend">{kpi.trend}</div>
            {kpi.progress !== undefined && (
              <div className="kpi-progress">
                <div style={{ width: `${kpi.progress}%` }} />
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Revenue Over Time</h3>
            <span>Last {range === "7d" ? "7" : "30"} days</span>
          </div>
          <div className="chart-placeholder">Line Chart</div>
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3>Busiest Hours</h3>
            <span>Hourly breakdown</span>
          </div>
          <div className="chart-placeholder">Bar Chart</div>
        </div>
      </section>

      <section className="table-card">
        <div className="table-header">
          <h3>Top Selling Items</h3>
          <button className="link-btn">View all</button>
        </div>
        <div className="table-grid header">
          <span>Item</span>
          <span>Quantity Sold</span>
          <span>Revenue</span>
        </div>
        {stats.topItems.map((item) => (
          <div key={item.name} className="table-grid">
            <span>{item.name}</span>
            <span>{item.qty}</span>
            <span>? {Number(item.revenue || 0).toFixed(2)}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
