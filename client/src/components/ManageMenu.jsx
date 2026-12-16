import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Plus, X, Upload, Check, Edit3, Image as ImageIcon, Save } from 'lucide-react';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const categories = [
  'Rice',
  'Bread',
  'Curries (Non-Veg)',
  'Veg Curries',
  'Fish (Bengali special)',
  'Desserts / Mishti',
  'Beverages',
];

const http = async (path, options = {}, token = '') => {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

const money = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

export function ManageMenu({ user, menu, reload }) {
  const [adminItems, setAdminItems] = useState(menu);
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: 'Rice',
    price: '',
    image: '',
    isVeg: true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [busy, setBusy] = useState(false);

  // Edit Dish Modal State
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    category: 'Rice',
    price: '',
    image: '',
    isVeg: true,
  });
  const [editImageFile, setEditImageFile] = useState(null);
  const [editBusy, setEditBusy] = useState(false);

  const refreshAdmin = useCallback(async () => {
    try {
      const data = await http('/menu/manage/all', {}, user.token);
      setAdminItems(data.items || []);
    } catch (error) {
      toast.error(error.message);
    }
  }, [user.token]);

  useEffect(() => {
    refreshAdmin();
  }, [refreshAdmin]);

  async function createDish(event) {
    event.preventDefault();
    setBusy(true);
    try {
      let image = form.image;
      if (imageFile) {
        const uploadForm = new FormData();
        uploadForm.append('image', imageFile);
        const response = await fetch(`${API}/menu/upload`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${user.token}` },
          body: uploadForm,
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Image upload failed.');
        image = data.image;
      }

      await http(
        '/menu',
        {
          method: 'POST',
          body: { ...form, image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', price: Number(form.price), available: true },
        },
        user.token
      );

      setForm({ name: '', description: '', category: 'Rice', price: '', image: '', isVeg: true });
      setImageFile(null);
      await Promise.all([reload(), refreshAdmin()]);
      toast.success('🎉 New Bengali dish added to menu!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  function startEditing(item) {
    setEditingItem(item);
    setEditForm({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price,
      image: item.image,
      isVeg: item.isVeg,
    });
    setEditImageFile(null);
  }

  async function updateDish(event) {
    event.preventDefault();
    if (!editingItem) return;
    setEditBusy(true);

    try {
      let image = editForm.image;

      // If new image file is uploaded
      if (editImageFile) {
        const uploadForm = new FormData();
        uploadForm.append('image', editImageFile);
        const response = await fetch(`${API}/menu/upload`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${user.token}` },
          body: uploadForm,
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Image upload failed.');
        image = data.image;
      }

      await http(
        `/menu/${editingItem._id}`,
        {
          method: 'PATCH',
          body: {
            ...editForm,
            image,
            price: Number(editForm.price),
          },
        },
        user.token
      );

      setEditingItem(null);
      setEditImageFile(null);
      await Promise.all([reload(), refreshAdmin()]);
      toast.success(`Photo & details updated for "${editForm.name}"!`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setEditBusy(false);
    }
  }

  async function removeDish(item) {
    if (!confirm(`Are you sure you want to hide "${item.name}" from the menu?`)) return;
    try {
      await http(`/menu/${item._id}`, { method: 'DELETE' }, user.token);
      await Promise.all([reload(), refreshAdmin()]);
      toast.info(`Dish "${item.name}" has been hidden.`);
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function toggleAvailability(item) {
    try {
      await http(`/menu/${item._id}`, { method: 'PATCH', body: { available: !item.available } }, user.token);
      await Promise.all([reload(), refreshAdmin()]);
      toast.success(`Availability updated for ${item.name}.`);
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <main className="subpage manage-page">
      <div className="page-title">
        <span className="eyebrow">Admin Dashboard</span>
        <h1>Menu Management</h1>
        <p>Add new dishes, update dish photos, adjust prices, and toggle availability.</p>
      </div>

      <div className="manage-layout">
        {/* Add New Dish Form */}
        <form className="manage-form form-stack" onSubmit={createDish}>
          <h2>Add New Bengali Dish</h2>

          <label>
            Dish Name <span className="req">*</span>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              placeholder="e.g. Kolkata Mutton Biryani"
            />
          </label>

          <label>
            Description <span className="req">*</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows="3"
              required
              placeholder="Authentic description, spices, preparation style..."
            />
          </label>

          <div className="form-row">
            <label>
              Category <span className="req">*</span>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Price (₹ INR) <span className="req">*</span>
              <input
                type="number"
                min="1"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
                placeholder="249"
              />
            </label>
          </div>

          <label>
            Unsplash Image URL
            <input
              type="url"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://images.unsplash.com/..."
            />
          </label>

          <label>
            Or Upload Image File
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.isVeg}
              onChange={(e) => setForm({ ...form, isVeg: e.target.checked })}
            />{' '}
            Vegetarian Dish
          </label>

          <button className="button button-primary full-button" disabled={busy}>
            {busy ? 'Adding Dish…' : 'Save & Add Dish'}
            <Plus size={16} />
          </button>
        </form>

        {/* Existing Dishes List */}
        <section className="manage-list">
          <h2>
            Current Menu Items <span>{adminItems.length}</span>
          </h2>
          {adminItems.map((item) => (
            <div className="manage-item" key={item._id}>
              <img src={item.image} alt={item.name} />
              <div>
                <strong>{item.name}</strong>
                <small>
                  {item.category} · {money(item.price)} · {item.isVeg ? 'Veg' : 'Non-Veg'}
                </small>
              </div>

              {/* Edit Dish & Change Photo Button */}
              <button
                className="edit-dish-btn"
                title="Change Photo & Details"
                onClick={() => startEditing(item)}
              >
                <Edit3 size={14} /> Edit Photo
              </button>

              <button
                className={`availability ${item.available ? 'available' : ''}`}
                onClick={() => toggleAvailability(item)}
              >
                {item.available ? 'Available' : 'Hidden'}
              </button>

              <button className="remove-item" aria-label={`Delete ${item.name}`} onClick={() => removeDish(item)}>
                <X size={16} />
              </button>
            </div>
          ))}
        </section>
      </div>

      {/* Edit Dish & Change Photo Modal */}
      {editingItem &&
        createPortal(
          <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && setEditingItem(null)}>
            <motion.section
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="dialog edit-dish-dialog"
            >
              <button className="close-button" onClick={() => setEditingItem(null)} aria-label="Close">
                <X size={18} />
              </button>

              <span className="eyebrow">Admin Photo & Dish Editor</span>
              <h2>Edit Dish: {editingItem.name}</h2>
              <p className="muted">Change the image URL, upload a new photo, or update dish prices and details.</p>

              {/* Live Image Preview */}
              <div className="edit-image-preview-wrap">
                <img src={editForm.image || editingItem.image} alt="Dish Preview" />
                <span className="image-preview-label">Current Photo Preview</span>
              </div>

              <form onSubmit={updateDish} className="form-stack">
                <label>
                  Dish Name <span className="req">*</span>
                  <input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    required
                  />
                </label>

                <label>
                  Image URL (Unsplash or direct image link)
                  <input
                    type="url"
                    value={editForm.image}
                    onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                  />
                </label>

                <label>
                  Or Upload New Photo File
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setEditImageFile(e.target.files?.[0] || null)}
                  />
                </label>

                <label>
                  Description <span className="req">*</span>
                  <textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                    rows="3"
                    required
                  />
                </label>

                <div className="form-row">
                  <label>
                    Category <span className="req">*</span>
                    <select
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Price (₹ INR) <span className="req">*</span>
                    <input
                      type="number"
                      min="1"
                      value={editForm.price}
                      onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                      required
                    />
                  </label>
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={editForm.isVeg}
                    onChange={(e) => setEditForm({ ...editForm, isVeg: e.target.checked })}
                  />{' '}
                  Vegetarian Dish
                </label>

                <button className="button button-primary full-button" disabled={editBusy}>
                  {editBusy ? 'Saving Changes…' : 'Save Dish & Photo Changes'}
                  <Save size={16} />
                </button>
              </form>
            </motion.section>
          </div>,
          document.body
        )}
    </main>
  );
}
