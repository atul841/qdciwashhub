import { useState } from "react";
import "../css/RolePicker.css";

const ROLE_GROUPS = [
  {
    title: "Store",
    roles: ["Administrator", "Store Incharge", "Manager", "POS Operator", "Finance", "Call Center/ Support", "Asdf"],
  },
  {
    title: "Workshop",
    roles: ["Workshop Operator", "Workshop Admin"],
  },
  {
    title: "Mobile POS",
    roles: ["Mobile POS"],
  },
  {
    title: "Super Admin",
    roles: ["Super Admin (Call Center/ Support)"],
  },
];

export default function RolePicker({ roles = [], value, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  // backend roles ko map banate hain: { "Administrator": {_id, name, ...} }
  const roleMap = {};
  roles.forEach((r) => {
    roleMap[r.name] = r;
  });

  return (
    <div className="role-picker-wrapper">
      {/* Input */}
      <div className="role-input" onClick={() => setOpen((prev) => !prev)}>
        {value || "Select Role"}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="role-dropdown">
          {/* Search */}
          <div className="role-header">
            <input
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="close" onClick={() => setOpen(false)}>✕</span>
          </div>

          <div className="role-body">
            {ROLE_GROUPS.map((group) => {
              const filtered = group.roles.filter((r) =>
                r.toLowerCase().includes(search.toLowerCase())
              );

              if (filtered.length === 0) return null;

              return (
                <div className="role-group" key={group.title}>
                  <h4>{group.title}</h4>

                  {filtered.map((roleName) => {
                    const roleObj = roleMap[roleName]; // backend se aaya hua role

                    return (
                      <div
                        key={roleName}
                        className={`role-item ${value === roleName ? "active" : ""}`}
                        onClick={() => {
                          if (!roleObj) {
                            alert(`Role "${roleName}" backend me nahi mila`);
                            return;
                          }
                          console.log("RolePicker Selected =>", roleObj);
                          onChange(roleObj);   // 👈 pura object bhejo
                          setOpen(false);
                        }}
                      >
                        <span className="radio">
                          {value === roleName ? "●" : "○"}
                        </span>
                        {roleName}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
