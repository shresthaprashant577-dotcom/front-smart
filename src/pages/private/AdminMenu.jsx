import { useEffect, useState } from "react";
import "./AdminMenu.css";
import { useApi } from "../../hooks/useApi";

const CATEGORIES = ["Coffee", "Pastries", "Sandwiches", "Desserts", "Drinks"];

const emptyForm = {
  name: "",
  category: "Coffee",
  description: "",
  price: "",
  prepTimeMinutes: 5,
  imageUrl: "",
  isAvailable: true,
  isSpecial: false,
};

export default function AdminMenu() {
  const { callApi } = useApi();
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
  const publicBase = apiBase.replace(/\/api\/?$/, "");

  const loadItems = async () => {
    const res = await callApi("GET", "/menu");
    setItems(res.data || []);
  };

  useEffect(() => {
    loadItems();
  }, []);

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
      prepTimeMinutes: item.prepTimeMinutes || 5,
      imageUrl: item.imageUrl || "",
      isAvailable: item.isAvailable,
      isSpecial: Boolean(item.isSpecial),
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

  const deleteItem = async () => {
    if (deleteId) {
      await callApi("DELETE", `/menu/${deleteId}`);
      setDeleteId(null);
      await loadItems();
    }
  };

  const toggleAvailability = async (item) => {
    await callApi("PATCH", `/menu/${item.id}`, { isAvailable: !item.isAvailable });
    await loadItems();
  };

  const getCategoryCount = (cat) => items.filter(i => i.category === cat).length;
  const resolveImageUrl = (url) => {
    if (!url) return "https://via.placeholder.com/300x200";
    if (url.startsWith("http") || url.startsWith("data:")) return url;
    return `${publicBase}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  return (
    <div className="admin-menu">
      <div className="menu-header">
        <h1>Menu Management</h1>
        <div className="header-actions">
          <button className="btn-outline" onClick={() => setShowCategoryModal(true)}>Manage Categories</button>
          <button className="btn-primary" onClick={openAdd}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Item
          </button>
        </div>
      </div>

      <div className="items-grid">
        {items.map((item) => (
          <div key={item.id} className={`menu-card ${!item.isAvailable ? "unavailable" : ""}`}>
            <img
              src={resolveImageUrl(item.imageUrl)}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/300x200";
              }}
            />
            <div className="card-content">
            <div className="card-header">
              <div>
                <h3>{item.name}</h3>
                <p className="category">{item.category}</p>
              </div>
              {item.isSpecial && <span className="badge special">Special</span>}
              <span className="price">NPR {Number(item.price || 0).toLocaleString()}</span>
            </div>
              <div className="prep-time">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                {item.prepTimeMinutes || 5} min
              </div>
              <div className="card-footer">
                <div className="availability-toggle">
                  <label className="switch">
                    <input type="checkbox" checked={item.isAvailable} onChange={() => toggleAvailability(item)} />
                    <span className="slider"/>
                  </label>
                  <span>{item.isAvailable ? "Available" : "Off"}</span>
                </div>
                <div className="card-actions">
                  <button type="button" className="icon-btn" onClick={() => openEdit(item)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button type="button" className="icon-btn danger" onClick={() => setDeleteId(item.id)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      {showModal && (
        <div className="dialog-overlay" onClick={() => setShowModal(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-header">
              <h3>{editing ? "Edit Item" : "Add Menu Item"}</h3>
            </div>
            <div className="dialog-content">
              <div className="form-group">
                <label>Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price (Rs)</label>
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Prep Time (min)</label>
                  <input type="number" value={form.prepTimeMinutes} onChange={(e) => setForm({ ...form, prepTimeMinutes: Number(e.target.value) })} />
                </div>
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Image Upload</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} />
                  Available
                </label>
              </div>
              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isSpecial} onChange={(e) => setForm({ ...form, isSpecial: e.target.checked })} />
                  Today&#39;s Special
                </label>
              </div>
            </div>
            <div className="dialog-footer">
              <button className="btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={saveItem}>{editing ? "Save" : "Add Item"}</button>
            </div>
          </div>
        </div>
      )}

      {/* Category Dialog */}
      {showCategoryModal && (
        <div className="dialog-overlay" onClick={() => setShowCategoryModal(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-header">
              <h3>Categories</h3>
            </div>
            <div className="dialog-content">
              {CATEGORIES.map(c => (
                <div key={c} className="category-item">
                  <span>{c}</span>
                  <span className="badge">{getCategoryCount(c)} items</span>
                </div>
              ))}
            </div>
            <div className="dialog-footer">
              <button className="btn-outline" onClick={() => setShowCategoryModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="dialog-overlay" onClick={() => setDeleteId(null)}>
          <div className="dialog alert" onClick={(e) => e.stopPropagation()}>
            <div className="dialog-header">
              <h3>Delete this item?</h3>
            </div>
            <div className="dialog-content">
              <p>This action cannot be undone.</p>
            </div>
            <div className="dialog-footer">
              <button className="btn-outline" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn-danger" onClick={deleteItem}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
