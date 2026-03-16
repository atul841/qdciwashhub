import React, { useState } from "react";
import axios from "axios";
import "../css/DashboardSummary.css";
import DateFilter from "./DateFilter";
import MultiStoreSelect from "./MultiStoreSelect";

export default function DashboardSummary() {
  const [storesSelected, setStoresSelected] = useState([]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const storeOptions = [
    { label: "iWashHub - Andheri", value: "iWashHub - Andheri" },
    { label: "iWashHub - Bandra", value: "iWashHub - Bandra" },
    { label: "iWashHub - Noida", value: "iWashHub - Noida" },
    { label: "iWashHub - Gurgaon", value: "iWashHub - Gurgaon" },
  ];

  const fetchSummary = async ({ from, to }) => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/dashboard/summary", {
        from,
        to,
        stores: storesSelected,
      });
      setRows(res.data);
    } catch (err) {
      console.error(err);
      alert("Dashboard data load failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="breadcrumb">Dashboard / Summary</div>

        <div className="filters">
          <input className="store-input" value="Store Name" disabled />

          <MultiStoreSelect
            options={storeOptions}
            value={storesSelected}
            onChange={(vals) => setStoresSelected(vals)}
          />

          <DateFilter onApply={fetchSummary} />
        </div>
      </div>

      <div className="dashboard-card">
        {loading ? (
          <p>Loading...</p>
        ) : rows.length === 0 ? (
          <p>No data found for selected store/date.</p>
        ) : (
          <table className="summary-table">
            <thead>
              <tr>
                <th>SNo.</th>
                <th>Store Name</th>
                <th>Gross Amount</th>
                <th>Discount</th>
                <th>Net Amount</th>
                <th>Orders</th>
                <th>Garments</th>
                <th>Weight</th>
                <th>FTB</th>
                <th>Balance Pending</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{r.storeName}</td>
                  <td>{r.grossAmount}</td>
                  <td>{r.discountAmount}</td>
                  <td>{r.netAmount}</td>
                  <td>{r.orders}</td>
                  <td>{r.garments}</td>
                  <td>{r.weight}</td>
                  <td>{r.ftb}</td>
                  <td>{r.balancePending}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
