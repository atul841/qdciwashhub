import { useEffect, useState, useCallback } from "react";
import AddEmployeeModal from "./AddEmployeeModal";
import "../css/Employees.css";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import api from "../api/axiosConfig";   // ✅ yahan add

export default function EmployeesList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/employees", {
        params: { search },
      });
      console.log("Employees API response:", res.data);  // 👈 ye dekho
      setEmployees(res.data || []);
    } catch (err) {
      console.error("Fetch employees failed:", err.response?.data || err.message);
      alert("Failed to load employees");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // 🔥 Export
  const exportToExcel = () => {
    if (!employees.length) return alert("No employees to export");

    const data = employees.map((e, i) => ({
      "S.No": i + 1,
      Name: e.name,
      Email: e.email,
      Mobile: e.phone,
      Salary: e.salary,
      Active: e.active ? "Yes" : "No",
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Employees");

    const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([buf], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(blob, "employees.xlsx");
  };

  return (
    <div className="emp-page">
      <div className="emp-header">
        <h2>Employees</h2>
        <div>
          <button className="btn-export" onClick={exportToExcel}>Export</button>
          <button className="btn-add" onClick={() => { setEditData(null); setShowModal(true); }}>
            + Add New Employee
          </button>
        </div>
      </div>

      <input
        className="emp-search"
        placeholder="Search employee..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyUp={fetchEmployees}
      />

      {loading ? (
        <p style={{ padding: 20 }}>Loading employees...</p>
      ) : (
        <table className="emp-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Salary</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: 20 }}>
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map((e) => (
                <tr key={e._id}>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.phone}</td>
                  <td>₹ {e.salary}</td>
                  <td>{e.active ? "Yes" : "No"}</td>
                  <td>
                    <button onClick={() => { setEditData(e); setShowModal(true); }}>
                      Edit
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await api.delete(`/admin/employees/${e._id}`);
                          fetchEmployees();
                        } catch (err) {
                          alert("Delete failed");
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {showModal && (
  <AddEmployeeModal
    editData={editData}
    onClose={() => {
      setShowModal(false);
      setEditData(null);
    }}
    onSaved={() => {
      fetchEmployees();   // 👈 yahin se refresh
    }}
  />
)}
    </div>
  );
}
