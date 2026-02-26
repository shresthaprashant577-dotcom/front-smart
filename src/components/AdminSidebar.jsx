import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, Users } from "lucide-react";
import "./AdminSidebar.css";

const adminNav = [
  { title: "Overview", url: "/admindashboard", icon: LayoutDashboard },
  { title: "Orders", url: "/admin/orders", icon: ShoppingBag },
  { title: "Menu", url: "/admin/menu", icon: UtensilsCrossed },
  { title: "Customers", url: "/admin/customers", icon: Users },
];

export function AdminSidebar() {
  const navigate = useNavigate();
  const adminName =
    localStorage.getItem("name") ||
    localStorage.getItem("fullName") ||
    localStorage.getItem("email") ||
    "Admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__label">Admin</div>
      <nav className="admin-sidebar__nav">
        {adminNav.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            end={item.url === "/admindashboard"}
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? " is-active" : ""}`
            }
          >
            <item.icon className="admin-sidebar__icon" />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>
      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__user">
          <div className="admin-sidebar__avatar">{adminName.slice(0, 1).toUpperCase()}</div>
          <div className="admin-sidebar__meta">
            <span className="admin-sidebar__name">{adminName}</span>
            <span className="admin-sidebar__role">Administrator</span>
          </div>
        </div>
        <button type="button" className="admin-sidebar__logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
}
