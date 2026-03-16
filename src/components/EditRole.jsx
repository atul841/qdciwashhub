import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../css/EditRole.css";

const PERMISSION_GROUPS = {
  Customer: ["view", "add", "edit", "delete"],
  Orders: ["view", "edit", "cancel", "process"],
  Pickup: ["create", "reschedule", "complete"],
  Reports: ["view", "export"],
  Admin: ["users", "roles", "settings"],
};

export default function EditRole() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/admin/roles/${id}`)
      .then((res) => setRole(res.data))
      .catch(console.error);
  }, [id]);

  const togglePermission = (group, perm) => {
    setRole((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [group]: {
          ...prev.permissions[group],
          [perm]: !prev.permissions?.[group]?.[perm],
        },
      },
    }));
  };

  const savePermissions = async () => {
    try {
      setSaving(true);
      await axios.put(`http://localhost:5000/api/admin/roles/${id}`, {
        permissions: role.permissions,
      });
      alert("Permissions updated successfully");
      navigate("/admin/roles");
    } catch (e) {
      alert("Failed to save permissions");
    } finally {
      setSaving(false);
    }
  };

  if (!role) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div className="edit-role-page">
      <div className="edit-role-header">
        <h2>Edit Role: {role.name}</h2>
        <button className="btn-secondary" onClick={() => navigate("/admin/roles")}>
          Back
        </button>
      </div>

      <div className="permissions-card">
        {Object.entries(PERMISSION_GROUPS).map(([group, perms]) => (
          <div key={group} className="perm-group">
            <h4>{group}</h4>
            <div className="perm-grid">
              {perms.map((p) => (
                <label key={p} className="perm-item">
                  <input
                    type="checkbox"
                    checked={!!role.permissions?.[group]?.[p]}
                    onChange={() => togglePermission(group, p)}
                  />
                  {p}
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="actions">
          <button className="btn-primary" onClick={savePermissions} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
