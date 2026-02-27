import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, Coffee, Menu, User } from "lucide-react";
import { useState } from "react";
import "./AppHeader.css";

const userNav = [
  { label: "Menu", href: "/dashboard" },
  { label: "My Orders", href: "/dashboard/orders" },
  { label: "Notifications", href: "/dashboard/notifications" },
];

export function AppHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__left">
          <button
            className="app-header__icon-btn app-header__menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu size={18} />
          </button>
          <Link to="/" className="app-header__brand">
            <Coffee size={18} />
            <span>BiteBrew</span>
          </Link>
          <nav className="app-header__nav">
            {userNav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={
                  location.pathname === item.href
                    ? "app-header__link is-active"
                    : "app-header__link"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="app-header__right">
          <Link to="/dashboard/notifications" className="app-header__icon-btn">
            <Bell size={16} />
          </Link>
          <button type="button" className="app-header__logout" onClick={handleLogout}>
            Logout
          </button>
          <Link to="/dashboard/profile" className="app-header__avatar" aria-label="Profile">
            <User size={16} />
          </Link>
        </div>
      </div>

      <div className={`app-header__mobile ${open ? "is-open" : ""}`}>
        {userNav.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={
              location.pathname === item.href
                ? "app-header__mobile-link is-active"
                : "app-header__mobile-link"
            }
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <button
          type="button"
          className="app-header__mobile-link app-header__logout"
          onClick={() => {
            setOpen(false);
            handleLogout();
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
