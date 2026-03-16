import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/UsersList.css";
import api from "../api/axiosConfig";   // axios instance

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

const fetchUsers = async () => {
  try {
    const res = await api.get("/admin/users", {
      params: { search, role, status },
    });
    setUsers(res.data);
  } catch (err) {
    console.error("Fetch users failed:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Unauthorized");
  }
};

  useEffect(() => {
    fetchUsers();
  }, [search, role, status]);

  return (
    <div className="users-page">
      <div className="users-filters">
        <input
          className="search-input"
          placeholder="Search by User name, Role, Mobile and Email"
          value={search}     
          onChange={(e) => setSearch(e.target.value)}                     
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Roles</option>
          <option value="Administrator">Administrator</option>
          <option value="Manager">Manager</option>
          <option value="POS Operator">POS Operator</option>
        </select>

        <select>
          <option>Store / Workshop</option>
          <option>Andheri</option>
          <option>Bandra</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Active / Inactive</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <button className="btn-show" onClick={fetchUsers}>SHOW</button>

        <button className="btn-new" onClick={() => navigate("/admin/users/new")}>
          NEW USER
        </button>
      </div> 

      <table className="users-table">
        <thead>
          <tr> 
            <th>User Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Role</th>    
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.mobile}</td>
              <td>{u.email}</td>
              <td>{u.role?.name || "-"}</td> 
              <td>
                <span className={u.active ? "status active" : "status inactive"}>
                  {u.active ? "Active" : "Inactive"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
