import { useState } from "react";
import api from "../api/axiosConfig";   
import "../css/NewService.css";

export default function NewServiceModal({ onClose, onSaved }) {
  const [form, setForm] = useState({
    serviceFor: "Per Pieces",
    name: "",
    code: "",
    hsn: "",
    description: "",
    type: "Primary",
    category: "Laundry",
    price: "",      // 🔥 ADD
    icon: null,
  });

  const submit = async () => {
    try {
      if (!form.name || !form.code) {
        alert("Service Name & Code required");
        return;
      }

      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("code", form.code);
      fd.append("type", form.type);
      fd.append("category", form.category);
      fd.append("description", form.description || "");
      fd.append("hsn", form.hsn || "");
      fd.append("serviceFor", form.serviceFor || "Per Pieces");
      fd.append("price", form.price);   

      if (form.icon) {
        fd.append("icon", form.icon);   
      }

      await api.post("/admin/services", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Service added successfully ✅");
      onSaved();   
      onClose();   
    } catch (err) {
      console.error("Add service failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to add service ❌");
    }
  };

  return (
    <div className="service-modal-overlay">
      <div className="service-modal">
        <div className="modal-header">
          <h2>New Service</h2>
          <span className="close-btn" onClick={onClose}>✕</span>
        </div>

        {/* Service For */}
        <label>Service for</label>
        <div className="btn-group">
          {["Per Pieces", "Per Weight"].map((v) => (
            <button
              key={v}
              type="button"
              className={form.serviceFor === v ? "active" : ""}
              onClick={() => setForm({ ...form, serviceFor: v })}
            >
              {v}
            </button>
          ))}
        </div>

        <label>Service Name *</label>
        <input
          placeholder="Please Enter Service Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <div className="row">
          <div>
            <label>Service Code *</label>
            <input
              placeholder="Please Enter Service Code"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
            />
          </div>
          <div>
            <label>HSN Code</label>
            <input
              placeholder="Enter service tax code if required"
              value={form.hsn}
              onChange={(e) => setForm({ ...form, hsn: e.target.value })}
            />
          </div>
        </div> 

        <label>Service Price *</label>
<input
  type="number"
  placeholder="Enter Service Price"
  value={form.price}
  onChange={(e) =>
    setForm({ ...form, price: e.target.value })
  }
/>
       
        <label>Service Description</label>
        <textarea
          placeholder="Please enter a detailed description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        {/* Icon Upload */}
        <label>Service Icon</label>
        <div className="icon-upload">
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) =>
              setForm({ ...form, icon: e.target.files[0] })
            }
          />
        </div>

        {/* Service Type */}
        <label>Service Type</label>
        <div className="btn-group">
          {["Primary", "Top Up"].map((v) => (
            <button
              key={v}
              type="button"
              className={form.type === v ? "active" : ""}
              onClick={() => setForm({ ...form, type: v })}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={submit}>Save</button>
        </div>
      </div>
    </div>
  );
}