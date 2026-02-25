import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";
import { useApi } from "../../hooks/useApi";

export default function Profile() {
  const navigate = useNavigate();
  const { callApi } = useApi();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
    subscribe: true,
    language: "English",
    paymentPref: "Cash",
  });
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    const user = JSON.parse(userData);
    setUserId(user.id);
    const load = async () => {
      try {
        const res = await callApi("GET", `/users/${user.id}`);
        const u = res.data;
        setForm((prev) => ({
          ...prev,
          firstName: u.firstName || "",
          lastName: u.lastName || "",
          email: u.email || "",
          phone: u.phone || "",
          street: u.address || "",
          city: u.city || "",
          postalCode: u.postalCode || "",
          subscribe: u.subscribeNotifications ?? true,
          language: u.preferredLanguage || "English",
          paymentPref: u.paymentPreference || "Cash",
        }));
      } catch (e) {
        // fallback to local storage user if API fails
        setForm((prev) => ({
          ...prev,
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          email: user.email || "",
          phone: user.phone || "",
          street: user.address || "",
        }));
      }
    };
    load();
  }, [navigate, callApi]);

  const initials = `${form.firstName?.[0] || ""}${form.lastName?.[0] || ""}`.toUpperCase();

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!userId) return;
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      address: form.street,
      city: form.city,
      postalCode: form.postalCode,
      subscribeNotifications: form.subscribe,
      preferredLanguage: form.language,
      paymentPreference: form.paymentPref,
    };
    await callApi("PATCH", `/users/${userId}`, payload);
    const updated = {
      ...JSON.parse(localStorage.getItem("user") || "{}"),
      ...payload,
    };
    localStorage.setItem("user", JSON.stringify(updated));
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-left">
          <div className="avatar">{initials || "BB"}</div>
          <button className="avatar-btn">Change Avatar</button>
        </div>

        <form className="profile-form" onSubmit={handleSave}>
          <h2>Personal Info</h2>
          <div className="form-grid">
            <div className="input-group">
              <label>First Name</label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Last Name</label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>
          </div>

          <h2>Address</h2>
          <div className="form-grid">
            <div className="input-group wide">
              <label>Street Address</label>
              <input
                type="text"
                value={form.street}
                onChange={(e) => handleChange("street", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => handleChange("city", e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Postal Code</label>
              <input
                type="text"
                value={form.postalCode}
                onChange={(e) => handleChange("postalCode", e.target.value)}
              />
            </div>
          </div>

          <h2>Preferences</h2>
          <div className="preferences">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={form.subscribe}
                onChange={(e) => handleChange("subscribe", e.target.checked)}
              />
              Subscribe to notifications
            </label>

            <div className="input-group">
              <label>Preferred Language</label>
              <select
                value={form.language}
                onChange={(e) => handleChange("language", e.target.value)}
              >
                <option>English</option>
                <option>Nepali</option>
              </select>
            </div>

            <div className="input-group">
              <label>Payment Method Preference</label>
              <select
                value={form.paymentPref}
                onChange={(e) => handleChange("paymentPref", e.target.value)}
              >
                <option>Cash</option>
                <option>Khalti</option>
                <option>eSewa</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">Save Changes</button>
            <button type="button" className="secondary-btn" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
