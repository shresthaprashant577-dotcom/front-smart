import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";
import { useApi } from "../../hooks/useApi";

// Import food images
import avocadoToast from "../../assets/Avacado Toast.png";
import cappuccino from "../../assets/Capuccino.png";
import caramelCoffee from "../../assets/Caramel Hazelnut Iced Coffee.png";
import croissant from "../../assets/Croissant .png";
import matchaLatte from "../../assets/Iced Matcha Latte.png";
import waffles from "../../assets/Waffles.png";

export function AdminDashboard() {
  const navigate = useNavigate();
  const { loading, error, callApi } = useApi();
  const [activeTab, setActiveTab] = useState("overview");
  const [darkMode, setDarkMode] = useState(false);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    // Load customers from backend
    const fetchCustomers = async () => {
      try {
        const data = await callApi("GET", "/customers");
        setCustomers(data.customers || []);
      } catch (err) {
        console.error("Failed to fetch customers", err);
      }
    };
    
    fetchCustomers();
  }, []);

  // Menu Items State
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: "Avocado Toast", price: 450, image: avocadoToast, category: "Food", available: true, bio: "Fresh avocado on toasted bread with herbs" },
    { id: 2, name: "Cappuccino", price: 250, image: cappuccino, category: "Coffee", available: true, bio: "Classic Italian coffee with steamed milk" },
    { id: 3, name: "Caramel Hazelnut Iced Coffee", price: 350, image: caramelCoffee, category: "Coffee", available: true, bio: "Sweet caramel with hazelnut flavor" },
    { id: 4, name: "Croissant", price: 200, image: croissant, category: "Food", available: true, bio: "Buttery and flaky French pastry" },
    { id: 5, name: "Iced Matcha Latte", price: 400, image: matchaLatte, category: "Coffee", available: true, bio: "Japanese green tea with milk" },
    { id: 6, name: "Waffles", price: 500, image: waffles, category: "Food", available: true, bio: "Crispy waffles with maple syrup" },
  ]);

  // Orders State
  const [orders, setOrders] = useState([
    { id: "BB-12345", customer: "Ram Sharma", items: "2x Cappuccino, 1x Croissant", total: 700, status: "pending", type: "dinein", table: "5", time: "10:30 AM" },
    { id: "BB-12346", customer: "Sita Thapa", items: "1x Waffles, 1x Matcha Latte", total: 900, status: "preparing", type: "delivery", address: "Kathmandu, Thamel", time: "10:45 AM" },
    { id: "BB-12347", customer: "Hari Basnet", items: "1x Avocado Toast", total: 450, status: "completed", type: "dinein", table: "3", time: "10:15 AM" },
    { id: "BB-12348", customer: "Gita Rai", items: "3x Cappuccino", total: 750, status: "delivered", type: "delivery", address: "Lalitpur, Patan", time: "9:50 AM" },
  ]);

  // Reviews State
  const [reviews, setReviews] = useState([
    { id: 1, customer: "Ram Sharma", rating: 5, comment: "Excellent coffee and service!", date: "2024-01-15" },
    { id: 2, customer: "Sita Thapa", rating: 4, comment: "Good food, but delivery was a bit slow", date: "2024-01-15" },
    { id: 3, customer: "Hari Basnet", rating: 5, comment: "Best cafe in town!", date: "2024-01-14" },
    { id: 4, customer: "Gita Rai", rating: 5, comment: "Love the ambiance and coffee quality", date: "2024-01-14" },
  ]);

  // Add Food Modal State
  const [showAddFood, setShowAddFood] = useState(false);
  const [showEditFood, setShowEditFood] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [newFood, setNewFood] = useState({ name: "", price: "", category: "Food", bio: "" });

  // Statistics
  const todayOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === "pending" || o.status === "preparing").length;
  const completedOrders = orders.filter(o => o.status === "completed" || o.status === "delivered").length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    alert(`Order ${orderId} status updated to ${newStatus}`);
  };

  const toggleFoodAvailability = (foodId) => {
    setMenuItems(menuItems.map(item =>
      item.id === foodId ? { ...item, available: !item.available } : item
    ));
  };

  const addNewFood = () => {
    if (!newFood.name || !newFood.price || !newFood.bio) {
      alert("Please fill all fields");
      return;
    }
    const newItem = {
      id: menuItems.length + 1,
      name: newFood.name,
      price: parseInt(newFood.price),
      image: cappuccino, // Default image
      category: newFood.category,
      bio: newFood.bio,
      available: true,
      isNew: true // Mark as new item
    };
    setMenuItems([...menuItems, newItem]);
    setNewFood({ name: "", price: "", category: "Food", bio: "" });
    setShowAddFood(false);
    alert(`New item "${newItem.name}" added! Users will be notified.`);
    // In real app, this would send notification to all users
    console.log("📢 Notification sent to all users: New item added -", newItem.name);
  };

  const openEditFood = (item) => {
    setEditingFood(item);
    setShowEditFood(true);
  };

  const saveEditFood = () => {
    if (!editingFood.name || !editingFood.price || !editingFood.bio) {
      alert("Please fill all fields");
      return;
    }
    setMenuItems(menuItems.map(item => 
      item.id === editingFood.id ? editingFood : item
    ));
    setShowEditFood(false);
    setEditingFood(null);
    alert("Food item updated successfully!");
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <div className={`admin-dashboard ${darkMode ? "dark" : ""}`}>
      {/* Navbar */}
      <nav className="admin-nav">
        <h2>☕ BiteBrew Admin</h2>
        <div className="nav-actions">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
          <button onClick={handleLogout}>🚪 Logout</button>
        </div>
      </nav>

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>
          📊 Overview
        </button>
        <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
          📋 Orders ({pendingOrders})
        </button>
        <button className={activeTab === "menu" ? "active" : ""} onClick={() => setActiveTab("menu")}>
          🍽️ Menu
        </button>
        <button className={activeTab === "customers" ? "active" : ""} onClick={() => setActiveTab("customers")}>
          👥 Customers ({customers.length})
        </button>
        <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>
          ⭐ Reviews
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="overview-section">
          <h2>Dashboard Overview</h2>
          <div className="stats-grid">
            <div className="stat-card revenue">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>Total Revenue</h3>
                <p className="stat-value">Rs. {totalRevenue}</p>
                <span className="stat-change">+12% from yesterday</span>
              </div>
            </div>

            <div className="stat-card orders">
              <div className="stat-icon">🛍️</div>
              <div className="stat-info">
                <h3>Today's Orders</h3>
                <p className="stat-value">{todayOrders}</p>
                <span className="stat-change">{completedOrders} completed</span>
              </div>
            </div>

            <div className="stat-card pending">
              <div className="stat-icon">⏰</div>
              <div className="stat-info">
                <h3>Pending Orders</h3>
                <p className="stat-value">{pendingOrders}</p>
                <span className="stat-change">Need attention</span>
              </div>
            </div>

            <div className="stat-card rating">
              <div className="stat-icon">⭐</div>
              <div className="stat-info">
                <h3>Avg Rating</h3>
                <p className="stat-value">{avgRating} / 5</p>
                <span className="stat-change">{reviews.length} reviews</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="recent-orders">
            <h3>Recent Orders</h3>
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="order-item">
                <div className="order-info">
                  <strong>{order.id}</strong> - {order.customer}
                  <p>{order.items}</p>
                  <span className="order-type">{order.type === "dinein" ? "🍽️ Dine-In" : "🏠 Delivery"}</span>
                </div>
                <div className="order-details">
                  <p className="order-total">Rs. {order.total}</p>
                  <span className={`status ${order.status}`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === "orders" && (
        <div className="orders-section">
          <h2>All Orders</h2>
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>{order.id}</h3>
                  <span className={`status-badge ${order.status}`}>{order.status}</span>
                </div>
                <div className="order-body">
                  <p><strong>Customer:</strong> {order.customer}</p>
                  <p><strong>Items:</strong> {order.items}</p>
                  <p><strong>Type:</strong> {order.type === "dinein" ? `🍽️ Dine-In (Table ${order.table})` : `🏠 Delivery (${order.address})`}</p>
                  <p><strong>Time:</strong> {order.time}</p>
                  <p><strong>Total:</strong> Rs. {order.total}</p>
                </div>
                <div className="order-actions">
                  {order.status === "pending" && (
                    <button onClick={() => updateOrderStatus(order.id, "preparing")}>
                      Start Preparing
                    </button>
                  )}
                  {order.status === "preparing" && (
                    <>
                      <button onClick={() => updateOrderStatus(order.id, order.type === "dinein" ? "completed" : "out-for-delivery")}>
                        {order.type === "dinein" ? "Mark Ready" : "Out for Delivery"}
                      </button>
                    </>
                  )}
                  {order.status === "out-for-delivery" && (
                    <button onClick={() => updateOrderStatus(order.id, "delivered")}>
                      Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Menu Tab */}
      {activeTab === "menu" && (
        <div className="menu-section">
          <div className="menu-header">
            <h2>Menu Management</h2>
            <button className="add-food-btn" onClick={() => setShowAddFood(true)}>
              + Add New Item
            </button>
          </div>

          <div className="menu-grid">
            {menuItems.map(item => (
              <div key={item.id} className={`menu-item-card ${!item.available ? "unavailable" : ""}`}>
                <img src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
                <p className="category">{item.category}</p>
                <p className="bio">{item.bio}</p>
                <p className="price">Rs. {item.price}</p>
                <div className="availability-badge">
                  {item.available ? "✓ Available" : "✗ Not Available"}
                </div>
                <div className="item-actions">
                  <button onClick={() => toggleFoodAvailability(item.id)} className="toggle-btn">
                    {item.available ? "Mark Unavailable" : "Mark Available"}
                  </button>
                  <button onClick={() => openEditFood(item)} className="edit-btn">
                    ✏️ Edit
                  </button>
                </div>
                {!item.available && <div className="unavailable-badge">Out of Stock</div>}
              </div>
            ))}
          </div>

          {/* Add Food Modal */}
          {showAddFood && (
            <div className="modal-overlay" onClick={() => setShowAddFood(false)}>
              <div className="add-food-modal" onClick={(e) => e.stopPropagation()}>
                <h3>Add New Food Item</h3>
                <input
                  type="text"
                  placeholder="Food Name"
                  value={newFood.name}
                  onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Price (Rs.)"
                  value={newFood.price}
                  onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                />
                <textarea
                  placeholder="Description/Bio"
                  value={newFood.bio}
                  onChange={(e) => setNewFood({ ...newFood, bio: e.target.value })}
                  rows="3"
                />
                <select
                  value={newFood.category}
                  onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                >
                  <option value="Food">Food</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Dessert">Dessert</option>
                </select>
                <div className="modal-actions">
                  <button onClick={addNewFood}>Add Item</button>
                  <button onClick={() => setShowAddFood(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}

          {/* Edit Food Modal */}
          {showEditFood && editingFood && (
            <div className="modal-overlay" onClick={() => setShowEditFood(false)}>
              <div className="add-food-modal" onClick={(e) => e.stopPropagation()}>
                <h3>Edit Food Item</h3>
                <input
                  type="text"
                  placeholder="Food Name"
                  value={editingFood.name}
                  onChange={(e) => setEditingFood({ ...editingFood, name: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Price (Rs.)"
                  value={editingFood.price}
                  onChange={(e) => setEditingFood({ ...editingFood, price: e.target.value })}
                />
                <textarea
                  placeholder="Description/Bio"
                  value={editingFood.bio}
                  onChange={(e) => setEditingFood({ ...editingFood, bio: e.target.value })}
                  rows="3"
                />
                <select
                  value={editingFood.category}
                  onChange={(e) => setEditingFood({ ...editingFood, category: e.target.value })}
                >
                  <option value="Food">Food</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Dessert">Dessert</option>
                </select>
                <div className="modal-actions">
                  <button onClick={saveEditFood}>Save Changes</button>
                  <button onClick={() => setShowEditFood(false)}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Customers Tab */}
      {activeTab === "customers" && (
        <div className="customers-section">
          <h2>Registered Customers</h2>
          {customers.length === 0 ? (
            <p className="no-data">No customers registered yet.</p>
          ) : (
            <div className="customers-grid">
              {customers.map((customer, index) => (
                <div key={index} className="customer-card">
                  <div className="customer-pic">
                    {customer.profilePic ? (
                      <img src={customer.profilePic} alt={customer.name} />
                    ) : (
                      <div className="customer-pic-placeholder">👤</div>
                    )}
                  </div>
                  <div className="customer-info">
                    <h3>{customer.name}</h3>
                    <p><strong>Email:</strong> {customer.email}</p>
                    <p><strong>Phone:</strong> {customer.phone}</p>
                    <p><strong>Address:</strong> {customer.address}</p>
                    <p><strong>Role:</strong> {customer.role}</p>
                    <p className="registered-date">
                      <strong>Registered:</strong> {new Date(customer.registeredAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === "reviews" && (
        <div className="reviews-section">
          <h2>Customer Reviews</h2>
          <div className="reviews-stats">
            <div className="avg-rating-card">
              <h3>Average Rating</h3>
              <p className="big-rating">{avgRating} ⭐</p>
              <span>Based on {reviews.length} reviews</span>
            </div>
          </div>

          <div className="reviews-list">
            {reviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <h4>{review.customer}</h4>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="review-rating">
                  {"⭐".repeat(review.rating)}
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
