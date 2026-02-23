import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/public/Landingpage";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import UserDashboard from "./pages/private/UserDashboard";
import { AdminDashboard } from "./pages/private/AdminDashboard";
import Payment from "./pages/private/Payment";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboard/>} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
