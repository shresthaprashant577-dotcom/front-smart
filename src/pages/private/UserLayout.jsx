import { Outlet } from "react-router-dom";
import { AppHeader } from "../../components/AppHeader";
import "./UserLayout.css";

export function UserLayout() {
  return (
    <div className="user-layout">
      <AppHeader />
      <main className="user-layout__main">
        <Outlet />
      </main>
    </div>
  );
}
