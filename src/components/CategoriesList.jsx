import { useEffect, useState } from "react";
import AddCategoryModal from "./AddCategoryModal";
import "../css/Categories.css";
import api from "../api/axiosConfig";   // ✅ api instance (token auto attach)

export default function CategoriesList() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/categories", {
        params: { search },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Fetch categories failed:", err.response?.data || err.message);
      alert("Failed to load categories (Unauthorized or server error)");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="categories-page">
      {/* Top bar */}
      <div className="categories-filters">
        <input
          placeholder="Search garment category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyUp={fetchCategories}   // 🔎 live search
        />

        <button className="btn-sequence">SET GARMENT CATEGORY SEQUENCE</button>

        <button className="btn-new" onClick={() => setShowModal(true)}>
          NEW CATEGORY
        </button>
      </div>

      {/* Table */}
      <div className="categories-table">
        <div className="categories-head">
          <span>Category</span>
          <span>Count</span>
          <span>Local Language</span>
        </div>

        {loading ? (
          <p style={{ padding: 20 }}>Loading...</p>
        ) : categories.length === 0 ? (
          <p style={{ padding: 20 }}>No categories found</p>
        ) : (
          categories.map((c) => (
            <div className="categories-row" key={c._id}>
              <div>{c.name}</div>
              <div>{c.count}</div>
              <div>{c.localName || "-"}</div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <AddCategoryModal
          onClose={() => setShowModal(false)}
          onSaved={() => {
            setShowModal(false);
            fetchCategories();   // 🔥 add ke baad turant refresh
          }}
        />
      )}
    </div>
  );
}
