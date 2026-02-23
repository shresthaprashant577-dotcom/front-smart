import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import "./UserDashboard.css";

// Import food images
import avocadoToast from "../../assets/Avacado Toast.png";
import cappuccino from "../../assets/Capuccino.png";
import caramelCoffee from "../../assets/Caramel Hazelnut Iced Coffee.png";
import croissant from "../../assets/Croissant .png";
import matchaLatte from "../../assets/Iced Matcha Latte.png";
import waffles from "../../assets/Waffles.png";

const menuItems = [
  { id: 1, name: "Avocado Toast", price: 450, image: avocadoToast, category: "Food", special: false },
  { id: 2, name: "Cappuccino", price: 250, image: cappuccino, category: "Coffee", special: true, discount: 20 },
  { id: 3, name: "Caramel Hazelnut Iced Coffee", price: 350, image: caramelCoffee, category: "Coffee", special: false },
  { id: 4, name: "Croissant", price: 200, image: croissant, category: "Food", special: true, discount: 15 },
  { id: 5, name: "Iced Matcha Latte", price: 400, image: matchaLatte, category: "Coffee", special: false },
  { id: 6, name: "Waffles", price: 500, image: waffles, category: "Food", special: false },
];

export default function UserDashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || ""
  });
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState("");
  const [tableNo, setTableNo] = useState("");
  const [address, setAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderToken, setOrderToken] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [activeTab, setActiveTab] = useState("menu");
  const [menuFilter, setMenuFilter] = useState("all");

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
    } else {
      const currentUser = JSON.parse(userData);
      setUser(currentUser);
      setEditForm({
        name: currentUser.name,
        phone: currentUser.phone,
        address: currentUser.address
      });
    }
  }, [navigate]);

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

  // Filter menu items
  const specialItems = menuItems.filter(item => item.special);
  const coffeeItems = menuItems.filter(item => item.category === "Coffee");
  const foodItems = menuItems.filter(item => item.category === "Food");
  const displayItems = menuFilter === "all" ? menuItems : 
                       menuFilter === "coffee" ? coffeeItems : foodItems;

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

  const placeOrder = () => {
    if (!orderType) {
      alert("Please select order type (Dine-In or Delivery)");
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

    const token = "BB-" + Math.floor(Math.random() * 100000);
    setOrderToken(token);
    setOrderPlaced(true);

    // Notify staff (in real app, this would be an API call)
    if (orderType === "dinein") {
      console.log("Staff notified: Customer arriving for order", token);
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <div className={`user-dashboard ${darkMode ? "dark" : ""}`}>
      {/* Navbar */}
      <nav className="dashboard-nav">
        <h2>☕ BiteBrew</h2>
        <div className="nav-actions">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button onClick={() => setShowProfile(!showProfile)}>👤 Profile</button>
          <button onClick={handleLogout}>🚪 Logout</button>
        </div>
      </nav>

      {/* Profile Modal */}
      {showProfile && (
        <div className="modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <h3>My Profile</h3>
            
            <div className="profile-pic-section">
              <div className="profile-pic-wrapper" onClick={() => fileInputRef.current.click()}>
                {user?.profilePic ? (
                  <img src={user.profilePic} alt="Profile" className="profile-pic" />
                ) : (
                  <div className="profile-pic-placeholder">📷</div>
                )}
                <div className="profile-pic-overlay">Change Photo</div>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                onChange={handleProfilePicChange}
                style={{ display: 'none' }}
              />
            </div>

            {!isEditingProfile ? (
              <>
                <div className="profile-info">
                  <p><strong>Name:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Phone:</strong> {user?.phone}</p>
                  <p><strong>Address:</strong> {user?.address}</p>
                </div>
                <div className="profile-actions">
                  <button onClick={() => setIsEditingProfile(true)} className="edit-profile-btn">✏️ Edit Profile</button>
                  <button onClick={() => setShowProfile(false)} className="close-btn">Close</button>
                </div>
              </>
            ) : (
              <>
                <div className="edit-profile-form">
                  <input 
                    type="text" 
                    placeholder="Name"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Address"
                    value={editForm.address}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                  />
                </div>
                <div className="profile-actions">
                  <button onClick={handleSaveProfile} className="save-btn">💾 Save</button>
                  <button onClick={() => setIsEditingProfile(false)} className="cancel-btn">Cancel</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {!orderPlaced ? (
        <>
          {/* Tabs */}
          <div className="tabs">
            <button
              className={activeTab === "menu" ? "active" : ""}
              onClick={() => setActiveTab("menu")}
            >
              📋 Menu
            </button>
            <button
              className={activeTab === "cart" ? "active" : ""}
              onClick={() => setActiveTab("cart")}
            >
              🛒 Cart ({cart.length})
            </button>
          </div>

          {/* Menu Tab */}
          {activeTab === "menu" && (
            <div className="menu-section">
              {/* Today's Special */}
              {specialItems.length > 0 && (
                <div className="special-section">
                  <h2>🌟 Today's Special Offers!</h2>
                  <div className="menu-grid">
                    {specialItems.map((item) => (
                      <div key={item.id} className="menu-card special-card">
                        <div className="special-badge">{item.discount}% OFF</div>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p className="category">{item.category}</p>
                        <div className="price-section">
                          <p className="original-price">Rs. {item.price}</p>
                          <p className="price">Rs. {item.price - (item.price * item.discount / 100)}</p>
                        </div>
                        <button onClick={() => addToCart(item)}>+ Add to Cart</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category Filter */}
              <div className="category-filter">
                <h2>Our Menu</h2>
                <div className="filter-buttons">
                  <button 
                    className={menuFilter === "all" ? "active" : ""}
                    onClick={() => setMenuFilter("all")}
                  >
                    🍽️ All Items
                  </button>
                  <button 
                    className={menuFilter === "coffee" ? "active" : ""}
                    onClick={() => setMenuFilter("coffee")}
                  >
                    ☕ Coffee
                  </button>
                  <button 
                    className={menuFilter === "food" ? "active" : ""}
                    onClick={() => setMenuFilter("food")}
                  >
                    🍔 Food
                  </button>
                </div>
              </div>

              {/* Menu Items */}
              <div className="menu-grid">
                {displayItems.map((item) => (
                  <div key={item.id} className="menu-card">
                    <img src={item.image} alt={item.name} />
                    <h3>{item.name}</h3>
                    <p className="category">{item.category}</p>
                    <p className="price">Rs. {item.price}</p>
                    <button onClick={() => addToCart(item)}>+ Add to Cart</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cart Tab */}
          {activeTab === "cart" && (
            <div className="cart-section">
              <h2>Your Cart</h2>
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty. Add items from menu!</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-details">
                        <h4>{item.name}</h4>
                        <p>Rs. {item.price}</p>
                      </div>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        🗑️
                      </button>
                    </div>
                  ))}

                  <div className="cart-total">
                    <h3>Total: Rs. {totalPrice}</h3>
                  </div>

                  {/* Order Type */}
                  <div className="order-type">
                    <h3>Select Order Type</h3>
                    <label>
                      <input
                        type="radio"
                        value="dinein"
                        checked={orderType === "dinein"}
                        onChange={(e) => setOrderType(e.target.value)}
                      />
                      🍽️ Dine-In
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="delivery"
                        checked={orderType === "delivery"}
                        onChange={(e) => setOrderType(e.target.value)}
                      />
                      🏠 Home Delivery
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
                    Place Order
                  </button>
                </>
              )}
            </div>
          )}
        </>
      ) : (
        /* Order Success with QR Code */
        <div className="order-success">
          <h2>🎉 Order Placed Successfully!</h2>
          <p className="order-token">Order Token: <strong>{orderToken}</strong></p>

          <div className="qr-code">
            <QRCode value={orderToken} size={200} />
          </div>

          <p className="instruction">
            {orderType === "dinein"
              ? "Show this QR code to staff when you arrive at the cafe"
              : "Your order will be delivered to your address"}
          </p>

          <div className="order-summary">
            <h3>Order Summary</h3>
            {cart.map((item) => (
              <p key={item.id}>
                {item.qty}x {item.name} - Rs. {item.price * item.qty}
              </p>
            ))}
            <h4>Total: Rs. {totalPrice}</h4>
          </div>

          <button onClick={() => window.location.reload()}>Place New Order</button>
        </div>
      )}
    </div>
  );
}
