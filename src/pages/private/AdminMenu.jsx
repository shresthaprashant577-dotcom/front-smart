import { useEffect, useMemo, useState } from "react";
import "./AdminMenu.css";
import { useApi } from "../../hooks/useApi";

const CATEGORIES = ["All", "Coffee", "Pastries", "Sandwiches", "Desserts", "Drinks"];

const emptyForm = {
  name: "",
  category: "Coffee",
  description: "",
  price: "",
  imageUrl: "",
  isAvailable: true,
};

export default function AdminMenu() {
  const { callApi } = useApi();
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);

  const loadItems = async () => {
    const res = await callApi("GET", "/menu");
    setItems(res.data || []);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((i) => i.category === activeCategory);
  }, [items, activeCategory]);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name,
      category: item.category,
      description: item.description,
      price: item.price,
      imageUrl: item.imageUrl || "",
      isAvailable: item.isAvailable,
    });
    setImageFile(null);
    setShowModal(true);
  };

  const saveItem = async () => {
    if (!form.name || !form.description || !form.price || !form.category) {
      alert("Please fill all fields");
      return;
    }
    let imageUrl = form.imageUrl;
    if (imageFile) {
      const fd = new FormData();
      fd.append("image", imageFile);
      const uploadRes = await callApi("POST", "/uploads/menu", fd);
      imageUrl = uploadRes.url;
    }
    if (editing) {
      await callApi("PATCH", `/menu/${editing.id}`, { ...form, imageUrl });
    } else {
      await callApi("POST", "/menu", { ...form, imageUrl });
    }
    setShowModal(false);
    await loadItems();
  };

  const deleteItem = async (id) => {
    if (!confirm("Delete this item?")) return;
    await callApi("DELETE", `/menu/${id}`);
    await loadItems();
  };

  const toggleAvailability = async (item) => {
    await callApi("PATCH", `/menu/${item.id}`, { isAvailable: !item.isAvailable });
    await loadItems();
  };

  return (
    <div className="admin-menu-page">
      <header className="menu-header">
        <div>
          <h1>Menu Management</h1>
          <p>Manage categories, items and availability</p>
        </div>
        <button className="primary-btn" onClick={openAdd}>+ Add Item</button>
      </header>

      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="items-grid">
        {filtered.map((item) => (
          <div key={item.id} className="menu-item-card">
            <div className="img-wrap">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} />
              ) : (
                <div className="img-placeholder">Image</div>
              )}
            </div>
            <div className="item-info">
              <div className="item-top">
                <h3>{item.name}</h3>
                <span className="badge">{item.category}</span>
              </div>
              <p>{item.description}</p>
              <div className="item-footer">
                <strong>Rs. {Number(item.price).toFixed(2)}</strong>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={item.isAvailable}
                    onChange={() => toggleAvailability(item)}
                  />
                  <span className="slider" />
                </label>
              </div>
              <div className="item-actions">
                <button onClick={() => openEdit(item)}>Edit</button>
                <button className="danger" onClick={() => deleteItem(item.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? "Edit Item" : "Add New Item"}</h2>
            <div className="form-grid">
              <div className="input-group">
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="input-group wide">
                <label>Description</label>
                <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Price</label>
                <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                />
              </div>
              <div className="input-group">
                <label>Image URL (optional)</label>
                <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
              </div>
              <div className="input-group">
                <label>Availability</label>
                <select value={form.isAvailable ? "yes" : "no"} onChange={(e) => setForm({ ...form, isAvailable: e.target.value === "yes" })}>
                  <option value="yes">Available</option>
                  <option value="no">Unavailable</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="primary-btn" onClick={saveItem}>Save</button>
              <button className="secondary-btn" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
