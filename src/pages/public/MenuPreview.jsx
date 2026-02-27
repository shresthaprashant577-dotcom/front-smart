import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../private/UserDashboard.css";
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

export default function MenuPreview() {
  const { callApi } = useApi();
  const navigate = useNavigate();
  const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
  const publicBase = apiBase.replace(/\/api\/?$/, "");
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("popular");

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

  const handleOrder = () => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
      return;
    }
    navigate("/login", { state: { from: "/menu" } });
  };

  const resolveImageUrl = (url) => {
    if (!url) return placeholderImg;
    if (url.startsWith("http") || url.startsWith("data:")) return url;
    return `${publicBase}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  return (
    <div className="user-dashboard menu-preview">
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
                    <button className="order-btn" disabled={item.isAvailable === false} onClick={handleOrder}>
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
