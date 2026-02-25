import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";
import { useApi } from "../../hooks/useApi";
import placeholderImg from "../../assets/cafe.png";

export default function UserDashboard() {
  const navigate = useNavigate();
  const { callApi } = useApi();
  const fileInputRef = useRef(null);

  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState("");
  const [tableNo, setTableNo] = useState("");
  const [address, setAddress] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [menuFilter, setMenuFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
    } else {
      const currentUser = JSON.parse(userData);
      setUser(currentUser);
      setEditForm({
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        phone: currentUser.phone,
        address: currentUser.address,
      });
    }
  }, [navigate]);

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await callApi("GET", "/menu");
        setMenuItems(res.data || []);
      } catch {
        setMenuItems([]);
      }
    };
    loadMenu();
  }, [callApi]);

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedUser = { ...user, profilePic: reader.result };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    const updatedUser = { ...user, ...editForm };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditingProfile(false);
    alert("Profile updated successfully!");
  };

  const displayItems = menuItems.filter((item) => {
    const matchesCategory = menuFilter === "All" ? true : item.category === menuFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQty = item.qty + change;
          return newQty > 0 ? { ...item, qty: newQty } : item;
        }
        return item;
      })
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeOrder = async () => {
    if (!orderType) {
      alert("Please select order type (Pickup, Dine-In, or Delivery)");
      return;
    }
    if (orderType === "dinein" && !tableNo) {
      alert("Please enter table number");
      return;
    }
    if (orderType === "delivery" && !address) {
      alert("Please enter delivery address");
      return;
    }

    try {
      const payload = {
        orderType,
        tableNo: orderType === "dinein" ? tableNo : null,
        deliveryAddress: orderType === "delivery" ? address : null,
        items: cart.map((item) => ({
          menuItemId: item.id,
          quantity: item.qty,
        })),
      };
      const res = await callApi("POST", "/orders", payload);
      const order = res.data;
      setCart([]);
      navigate(`/dashboard/order/${order.id}`);
    } catch (e) {
      alert(e.message || "Failed to place order");
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <div className={`user-dashboard ${darkMode ? "dark" : ""}`}>
      <nav className="dashboard-nav">
        <h2>BiteBrew</h2>
        <div className="nav-actions">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light" : "Dark"}
          </button>
          <button onClick={() => setShowProfile(!showProfile)}>Profile</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {showProfile && (
        <div className="modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <h3>My Profile</h3>

            <div className="profile-pic-section">
              <div className="profile-pic-wrapper" onClick={() => fileInputRef.current.click()}>
                {user?.profilePic ? (
                  <img src={user.profilePic} alt="Profile" className="profile-pic" />
                ) : (
                  <div className="profile-pic-placeholder">Photo</div>
                )}
                <div className="profile-pic-overlay">Change Photo</div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleProfilePicChange}
                style={{ display: "none" }}
              />
            </div>

            {!isEditingProfile ? (
              <>
                <div className="profile-info">
                  <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Phone:</strong> {user?.phone}</p>
                  <p><strong>Address:</strong> {user?.address}</p>
                </div>
                <div className="profile-actions">
                  <button onClick={() => setIsEditingProfile(true)} className="edit-profile-btn">Edit Profile</button>
                  <button onClick={() => setShowProfile(false)} className="close-btn">Close</button>
                </div>
              </>
            ) : (
              <>
                <div className="edit-profile-form">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    value={editForm.address}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  />
                </div>
                <div className="profile-actions">
                  <button onClick={handleSaveProfile} className="save-btn">Save</button>
                  <button onClick={() => setIsEditingProfile(false)} className="cancel-btn">Cancel</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="menu-layout">
        <div className="menu-main">
          <div className="menu-top">
            <div className="search-bar">
              <span className="search-icon">Search</span>
              <input
                type="text"
                placeholder="Search for coffee, pastries, desserts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="category-scroll">
              {["All", "Coffee", "Pastries", "Sandwiches", "Desserts", "Drinks"].map((category) => (
                <button
                  key={category}
                  className={menuFilter === category ? "active" : ""}
                  onClick={() => setMenuFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="menu-grid">
            {displayItems.map((item) => (
              <div key={item.id} className="menu-card">
                <img src={item.imageUrl || placeholderImg} alt={item.name} />
                <div className="menu-card-body">
                  <div className="menu-card-header">
                    <h3>{item.name}</h3>
                    <span className="category-badge">{item.category}</span>
                  </div>
                  <p className="menu-description">{item.description}</p>
                  <div className="menu-card-footer">
                    <span className="price">? {item.price}</span>
                    <button onClick={() => addToCart(item)}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className={`cart-panel ${cartDrawerOpen ? "open" : ""}`}>
          <div className="cart-panel-header">
            <h3>Cart</h3>
            <button className="cart-close" onClick={() => setCartDrawerOpen(false)}>Close</button>
          </div>

          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <button className="browse-btn" onClick={() => setCartDrawerOpen(false)}>Browse menu</button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.imageUrl || placeholderImg} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>? {item.price}</p>
                    </div>
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                ))}
              </div>

              <div className="cart-total">
                <h3>Total: ? {totalPrice}</h3>
              </div>

              <div className="order-type">
                <h3>Select Order Type</h3>
                <label>
                  <input
                    type="radio"
                    value="pickup"
                    checked={orderType === "pickup"}
                    onChange={(e) => setOrderType(e.target.value)}
                  />
                  Pickup
                </label>
                <label>
                  <input
                    type="radio"
                    value="dinein"
                    checked={orderType === "dinein"}
                    onChange={(e) => setOrderType(e.target.value)}
                  />
                  Dine-in
                </label>
                <label>
                  <input
                    type="radio"
                    value="delivery"
                    checked={orderType === "delivery"}
                    onChange={(e) => setOrderType(e.target.value)}
                  />
                  Delivery
                </label>
              </div>

              {orderType === "dinein" && (
                <input
                  type="text"
                  placeholder="Enter Table Number"
                  value={tableNo}
                  onChange={(e) => setTableNo(e.target.value)}
                  className="input-field"
                />
              )}

              {orderType === "delivery" && (
                <textarea
                  placeholder="Enter Delivery Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="input-field"
                  rows="3"
                />
              )}

              <button className="place-order-btn" onClick={placeOrder}>
                Checkout
              </button>
            </>
          )}
        </aside>
      </div>

      <button className="cart-fab" onClick={() => setCartDrawerOpen(true)}>
        Cart ({cart.length})
      </button>
    </div>
  );
}
