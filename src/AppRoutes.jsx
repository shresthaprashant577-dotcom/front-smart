import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/public/Landingpage";
import MenuPreview from "./pages/public/MenuPreview";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import ForgetPassword from "./pages/private/Forgetpassword";
import UserDashboard from "./pages/private/UserDashboard";
import { AdminDashboard } from "./pages/private/AdminDashboard";
import Payment from "./pages/private/Payment";
import OrderTracking from "./pages/private/OrderTracking";
import MyOrders from "./pages/private/MyOrders";
import Profile from "./pages/private/Profile";
import Notifications from "./pages/private/Notifications";
import AdminOrders from "./pages/private/AdminOrders";
import AdminMenu from "./pages/private/AdminMenu";
import AdminCustomers from "./pages/private/AdminCustomers";
import AdminNotifications from "./pages/private/AdminNotifications";
import AdminLayout from "./pages/private/AdminLayout";
import { UserLayout } from "./pages/private/UserLayout";
import PrivateRoutes from "./routes/PrivateRoutes";
import PublicRoutes from "./routes/PublicRoutes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/menu" element={<MenuPreview />} />

        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgetPassword />} />
        </Route>

        <Route element={<PrivateRoutes />}>
          <Route element={<UserLayout />}>
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/dashboard/payment" element={<Payment />} />
            <Route path="/dashboard/order/:id" element={<OrderTracking />} />
            <Route path="/dashboard/orders" element={<MyOrders />} />
            <Route path="/dashboard/profile" element={<Profile />} />
            <Route path="/dashboard/notifications" element={<Notifications />} />
          </Route>
        </Route>

        <Route element={<PrivateRoutes allowedRoles={["ADMIN"]} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admindashboard" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/menu" element={<AdminMenu />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />
            <Route path="/admin/notifications" element={<AdminNotifications />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
