import { useState } from "react";
import axios from "axios";
import "../css/AddCategoryModal.css"; 
import api from '../api/axiosConfig';

export default function AddCategoryModal({ onClose, onSaved }) {
  const [name, setName] = useState("");
  const [localName, setLocalName] = useState("");
  
  const submit = async () => {
  try {
    if (!name) {
      alert("Category name is required");
      return;
    }

    await api.post("/admin/categories", {
      name,
      localName,
    });

    alert("Category added successfully ✅");
    onSaved();     // list refresh
  } catch (err) {
    console.error("Create category failed:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Failed to add category ❌");
  }
};


  return (
    <div className="category-modal-overlay">
      <div className="category-modal">
        <h2>Add/Edit Category</h2>

        <div className="form-group">
          <label>Category Name *</label>
          <input
            placeholder="Please enter category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Category Name (Local Language)</label>
          <input
            placeholder="Please enter category name in local language"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
          />
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            CANCEL
          </button>
          <button className="btn-primary" onClick={submit}>
            SAVE
          </button>
        </div>
      </div>
    </div>
  );
}   
