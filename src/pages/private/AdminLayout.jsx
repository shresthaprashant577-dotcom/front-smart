import { Outlet, Link } from "react-router-dom";
import { AdminSidebar } from "../../components/AdminSidebar";
import { PanelLeft, User } from "lucide-react";
import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-layout__content">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button className="icon-btn" aria-label="Toggle sidebar">
              <PanelLeft size={18} />
            </button>
            <Link to="/admindashboard" className="admin-brand">
              <span>BiteBrew</span>
            </Link>
          </div>
          <div className="admin-topbar__right">
            <div className="admin-avatar" aria-hidden="true">
              <User size={16} />
            </div>
          </div>
        </header>
        <main className="admin-layout__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
