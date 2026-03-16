import React, { useState } from "react";
import axios from "axios";
import "../css/EditRole.css"; // reuse same CSS

export default function CreateRole() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const createRole = async () => {
    try {
      setSaving(true);
      await axios.post("http://localhost:5000/api/admin/roles", {
        name,
        description,
        permissions: {},
      });
      alert("Role created");
      window.location.href = "/admin/roles";
    } catch (e) {
      alert("Failed to create role");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-role-page">
      <div className="edit-role-header">
        <h2>Create New Role</h2>
      </div>

      <div className="permissions-card">
        <div style={{ marginBottom: 12 }}>
          <label>Role Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </div>

        <div className="actions">
          <button className="btn-primary" onClick={createRole} disabled={saving}>
            {saving ? "Saving..." : "Create Role"}
          </button>
        </div>
      </div>
    </div>
  );
}
