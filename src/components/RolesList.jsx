import { useState } from "react";
import "../css/RolePicker.css";

export default function RolePicker({ roles = [], selectedRole, onSelect, onClose }) {
  const [search, setSearch] = useState("");

  return (
    <div className="role-modal-overlay">
      <div className="role-modal">
        <div className="role-header">
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="close" onClick={onClose}>✕</span>
        </div>

        <div className="role-body">
          {roles
            .filter((r) =>
              r.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((r) => (
              <div
                key={r._id}
                className={`role-item ${
                  selectedRole === r._id ? "active" : ""
                }`}
                onClick={() => onSelect(r)}
              >
                <span className="radio">
                  {selectedRole === r._id ? "●" : "○"}
                </span>
                {r.name}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
