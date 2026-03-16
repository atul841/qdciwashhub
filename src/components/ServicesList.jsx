import { useEffect, useState } from "react";
import "../css/Services.css";
import NewServiceModal from "./NewServiceModal";
import api from "../api/axiosConfig";   // ✅ token auto attach hoga

export default function ServicesList() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchServices = async () => {
    try {
      setLoading(true);

      const res = await api.get("/admin/services", {
        params: { search, type, category },   // ✅ filters backend ko ja rahe
      });

      setServices(res.data);
    } catch (err) {
      console.error("Fetch services failed:", err.response?.data || err.message);
      alert("Failed to load services (Unauthorized or server error)");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="services-page">
      {/* Filters */}
      <div className="services-filters">
        <input
          placeholder="Search service"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyUp={fetchServices}   // 🔍 live search
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setTimeout(fetchServices, 0);
          }}
        >
          <option value="">Laundry/Dry Cleaning</option>
          <option value="Dry Cleaning">Dry Cleaning</option>
          <option value="Laundry">Laundry</option>
        </select>

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setTimeout(fetchServices, 0);
          }}
        >
          <option value="">Primary/Top Up</option>
          <option value="Primary">Primary</option>
          <option value="Top Up">Top Up</option>
        </select>

        <button onClick={fetchServices}>SHOW</button>

        {/* 🔥 NEW SERVICE BUTTON */}
        <button className="btn-new" onClick={() => setShowModal(true)}>
          NEW SERVICE
        </button>
      </div>

      {/* Table */}
      <div className="services-table">
        <div className="services-head">
          <span>Services</span>
          <span>Code</span>
          <span>Primary / Top Up</span>
          <span>Dry Cleaning / Laundry</span>
        </div>

        {loading ? (
          <div className="empty">Loading services...</div>
        ) : services.length === 0 ? (
          <div className="empty">No services added yet</div>
        ) : (
          services.map((s) => (
            <div className="services-row" key={s._id}>
              <div className="service-name">
                <img src={s.icon || "/icons/service.png"} alt="" />
                {s.name}
              </div>
              <div>{s.code}</div>
              <div>{s.type}</div>
              <div>{s.category}</div>
            </div>
          ))
        )}
      </div>

      {/* 🔥 NEW SERVICE MODAL */}
      {showModal && (
        <NewServiceModal
          onClose={() => setShowModal(false)}
          onSaved={() => {
            setShowModal(false);
            fetchServices();   // ✅ add ke baad list refresh
          }}
        />
      )}
    </div>
  );
}