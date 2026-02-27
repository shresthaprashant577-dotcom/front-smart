import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";
import { useApi } from "../../hooks/useApi";
import placeholderImg from "../../assets/cafe.png";

const categoryIcons = {
  Coffee: "☕",
  Food: "🍽️",
  Snacks: "🥐",
  Dessert: "🍰",
  Pastries: "🥐",
  Sandwiches: "🥪",
  Drinks: "🧋",
};

export default function UserDashboard() {
  const { callApi } = useApi();
  const navigate = useNavigate();
  const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
  const publicBase = apiBase.replace(/\/api\/?$/, "");
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [orderType, setOrderType] = useState("pickup");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const res = await callApi("GET", "/menu");
        const data = res.data || [];
        setMenuItems(data);
      } catch {
        setMenuItems([]);
      }
    };
    loadMenu();
  }, [callApi]);

  const categories = useMemo(() => {
    const set = new Set(menuItems.map((m) => m.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [menuItems]);

  const specials = useMemo(
    () => menuItems.filter((item) => item.isSpecial),
    [menuItems]
  );

  const resolveImageUrl = (url) => {
    if (!url) return placeholderImg;
    if (url.startsWith("http") || url.startsWith("data:")) return url;
    return `${publicBase}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const filteredItems = useMemo(() => {
    const filtered = menuItems.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
    if (sortBy === "price") return filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === "prep") return filtered.sort((a, b) => (a.prepTimeMinutes || 0) - (b.prepTimeMinutes || 0));
    return filtered.sort((a, b) => (b.rating || 4.6) - (a.rating || 4.6));
  }, [menuItems, searchTerm, selectedCategory, sortBy]);

  const addToCart = (item) => {
    if (item.isAvailable === false) return;
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const updateQuantity = (id, change) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + change;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price || 0) * item.qty, 0);

  return (
    <div className="user-dashboard">
      {specials.length > 0 && (
        <section className="specials">
          <div className="section-title">
            <span className="section-emoji">🔥</span>
            <h2>Today's Specials</h2>
          </div>
          <div className="specials-row">
            {specials.map((item) => (
              <div key={item.id} className="special-card" onClick={() => addToCart(item)}>
                <div className="special-img">
                  <img src={resolveImageUrl(item.imageUrl)} alt={item.name} />
                  <span className="special-badge">Special</span>
                </div>
                <div className="special-body">
                  <h4>{item.name}</h4>
                  <div className="special-meta">
                    <span>⏱ {item.prepTimeMinutes || 5} min</span>
                    <span>★ {item.rating || 4.6}</span>
                  </div>
                  <div className="special-price">NPR {Number(item.price || 0).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="menu-layout">
        <aside className="categories">
          <h3>Categories</h3>
          <div className="category-list">
            {categories.map((cat) => (
              <button
                key={cat}
                className={cat === selectedCategory ? "active" : ""}
                onClick={() => setSelectedCategory(cat)}
              >
                <span>{categoryIcons[cat] || "🍴"}</span>
                {cat}
              </button>
            ))}
          </div>
        </aside>

        <div className="menu-center">
          <div className="menu-controls">
            <div className="search-input">
              <span>🔍</span>
              <input
                placeholder="Search menu..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Popular</option>
              <option value="price">Price</option>
              <option value="prep">Prep Time</option>
            </select>
          </div>

          <div className="menu-grid">
                  {filteredItems.map((item) => (
              <div key={item.id} className={`menu-card ${item.isAvailable === false ? "unavailable" : ""}`}>
                <div className="menu-img">
                  <img src={resolveImageUrl(item.imageUrl)} alt={item.name} />
                  {item.isAvailable === false && <span className="unavailable-badge">Unavailable</span>}
                </div>
                <div className="menu-body">
                  <h4>{item.name}</h4>
                  <p>{item.description || "Freshly crafted with premium ingredients."}</p>
                  <div className="menu-meta">
                    <span>⏱ {item.prepTimeMinutes || 5}m</span>
                    <span>★ {item.rating || 4.6}</span>
                  </div>
                  <div className="menu-footer">
                    <span>NPR {Number(item.price || 0).toLocaleString()}</span>
                    <button disabled={item.isAvailable === false} onClick={() => addToCart(item)}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="cart-panel">
          <div className="cart-header">
            <h3>Your Cart</h3>
            <span>{cart.length} items</span>
          </div>
          <select value={orderType} onChange={(e) => setOrderType(e.target.value)}>
            <option value="pickup">Pickup</option>
            <option value="dinein">Dine-in</option>
            <option value="delivery">Delivery</option>
          </select>
          {orderType === "delivery" && (
            <input
              className="cart-address"
              placeholder="Delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          )}

          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-icon">🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.imageUrl || placeholderImg} alt={item.name} />
                  <div className="cart-info">
                    <h4>{item.name}</h4>
                    <span>NPR {Number(item.price || 0).toLocaleString()}</span>
                  </div>
                  <div className="cart-qty">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {cart.length > 0 && (
            <div className="cart-total">
              <div>
                <span>Total</span>
                <strong>NPR {Number(cartTotal).toLocaleString()}</strong>
              </div>
              <button className="checkout-btn" onClick={() => navigate("/dashboard/payment")}>
                Checkout
              </button>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
