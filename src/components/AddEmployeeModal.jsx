import { useState, useEffect } from "react";
import api from "../api/axiosConfig";   // ✅ axios instance (token auto attach)
import "../css/AddEmployee.css";

export default function AddEmployeeModal({ onClose, onSaved, editData }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    code: "",
    salary: "",
    joiningDate: "",
    leavingDate: "",
    active: true,
  });

  // 🔁 Edit mode me form fill
  useEffect(() => {
    if (editData) {
      setForm({
        name: editData.name || "",
        phone: editData.phone || "",
        email: editData.email || "",
        code: editData.code || "",
        salary: editData.salary || "",
        joiningDate: editData.joiningDate?.slice(0, 10) || "",
        leavingDate: editData.leavingDate?.slice(0, 10) || "",
        active: editData.active ?? true,
      });
    } else {
      // ➕ New employee ke liye form reset
      setForm({
        name: "",
        phone: "",
        email: "",
        code: "",
        salary: "",
        joiningDate: "",
        leavingDate: "",
        active: true,
      });
    }
  }, [editData]);

  const submit = async () => {
    try {
      if (!form.name || !form.phone || !form.email || !form.salary) {
        alert("Please fill all required fields (*)");
        return;
      }

      if (editData) {
        await api.put(`/admin/employees/${editData._id}`, form);
      } else {
        await api.post("/admin/employees", form);
      }

      alert(editData ? "Employee updated ✅" : "Employee added ✅");

      onSaved();   // 🔥 EmployeesList ko refresh karega
      onClose();
    } catch (err) {
      console.error("Save employee failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to save employee ❌");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box modal-body">
        <div className="modal-header">
          <h3>{editData ? "Edit Employee" : "Add Employee"}</h3>
          <span className="close-btn" onClick={onClose}>✕</span>
        </div>

        <div className="form-group">
          <label>Name *</label>
          <input
            placeholder="John Doe"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Phone No. *</label>
          <div className="phone-row">
            <span className="country-code">🇮🇳 +91</span>
            <input
              placeholder="Enter mobile number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            placeholder="john@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Code</label>
          <input
            placeholder="EMP001"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Monthly Salary *</label>
          <input
            type="number"
            placeholder="Enter salary"
            value={form.salary}
            onChange={(e) => setForm({ ...form, salary: e.target.value })}
          />
        </div>

        <div className="row">
          <div className="form-group">
            <label>Joining Date</label>
            <input
              type="date"
              value={form.joiningDate}
              onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Leaving Date</label>
            <input
              type="date"
              value={form.leavingDate}
              onChange={(e) => setForm({ ...form, leavingDate: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Active *</label>
          <div className="toggle-row">
            <button
              type="button"
              className={form.active ? "toggle-btn active" : "toggle-btn"}
              onClick={() => setForm({ ...form, active: true })}
            >
              Yes
            </button>
            <button
              type="button"
              className={!form.active ? "toggle-btn active" : "toggle-btn"}
              onClick={() => setForm({ ...form, active: false })}
            >
              No
            </button>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-save" onClick={submit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
