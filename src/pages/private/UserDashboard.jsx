import { useEffect, useMemo, useState } from "react";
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
        if (data.length) {
          setMenuItems(data);
          return;
        }
        setMenuItems([
          {
            id: "s1",
            name: "Espresso",
            category: "Coffee",
            description: "Rich, bold single shot of espresso",
            price: 180,
            prepTimeMinutes: 3,
            rating: 4.8,
            imageUrl: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "s2",
            name: "Latte",
            category: "Coffee",
            description: "Smooth espresso with silky steamed milk",
            price: 300,
            prepTimeMinutes: 5,
            rating: 4.9,
            imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "s3",
            name: "Brownie",
            category: "Dessert",
            description: "Rich chocolate fudge brownie",
            price: 200,
            prepTimeMinutes: 2,
            rating: 4.8,
            imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "s4",
            name: "Club Sandwich",
            category: "Food",
            description: "Triple-decker with chicken, bacon & egg",
            price: 380,
            prepTimeMinutes: 12,
            rating: 4.6,
            imageUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "m1",
            name: "Cappuccino",
            category: "Coffee",
            description: "Classic cappuccino with steamed milk foam",
            price: 280,
            prepTimeMinutes: 5,
            rating: 4.7,
            imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "m2",
            name: "Croissant",
            category: "Snacks",
            description: "Buttery, flaky French croissant",
            price: 150,
            prepTimeMinutes: 2,
            rating: 4.7,
            imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "m3",
            name: "Cheesecake",
            category: "Dessert",
            description: "Creamy cheesecake with berry glaze",
            price: 350,
            prepTimeMinutes: 3,
            rating: 4.9,
            imageUrl: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=900&h=600&fit=crop",
            isAvailable: true,
          },
          {
            id: "m4",
            name: "Cold Brew",
            category: "Drinks",
            description: "Slow-steeped cold brew coffee",
            price: 320,
            prepTimeMinutes: 2,
            rating: 4.6,
            imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&h=600&fit=crop",
            isAvailable: true,
          },
        ]);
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

  const specials = useMemo(() => {
    const byRating = [...menuItems].sort((a, b) => (b.rating || 4.6) - (a.rating || 4.6));
    return byRating.slice(0, 4);
  }, [menuItems]);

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
      <section className="specials">
        <div className="section-title">
          <span className="section-emoji">🔥</span>
          <h2>Today's Specials</h2>
        </div>
        <div className="specials-row">
          {specials.map((item) => (
            <div key={item.id} className="special-card" onClick={() => addToCart(item)}>
              <div className="special-img">
                <img src={item.imageUrl || placeholderImg} alt={item.name} />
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
                  <img src={item.imageUrl || placeholderImg} alt={item.name} />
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
              <button className="checkout-btn">Checkout</button>
            </div>
          )}
        </aside>
      </section>
    </div>
  );
}
