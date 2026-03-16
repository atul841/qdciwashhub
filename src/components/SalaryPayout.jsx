import { useEffect, useState } from "react";
import axios from "axios";
import "../css/SalaryPayout.css";

export default function SalaryPayout() {
  const [data, setData] = useState([]);
  const [month, setMonth] = useState("1");
  const [year, setYear] = useState("2026");

  const fetchSalary = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/salary-payout", {
      params: { month, year },
    });
    setData(res.data);
  };

  useEffect(() => {
    fetchSalary();
  }, [month, year]);

  return (
    <div className="salary-page">
      <h2>Salary / Payout</h2>

      <div className="salary-filters">
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="1">January</option>
          <option value="2">February</option>
        </select>

        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
      </div>

      <div className="salary-table-wrapper">
        <table className="salary-table">
  <thead>
    <tr>
      <th>Store</th>
      <th>Code</th>
      <th>Employee</th>
      <th>Absents</th>
      <th>Paid Leaves</th>
      <th>Weekly Offs</th>
      <th>Half Days</th>
      <th>Presents</th>
      <th>Payable Days</th>
      <th>Monthly Salary</th>
      <th>Payable Salary</th>
      <th>Paid</th>
    </tr>
  </thead>
 <tbody>
  {data.length === 0 ? (
    <tr>
      <td colSpan="12" className="salary-empty">No results</td>
    </tr>
  ) : (
    data.map((d, i) => (
      <tr key={i}>
        <td data-label="Store">{d.storeName}</td>
        <td data-label="Code">{d.code}</td>
        <td data-label="Employee">{d.employeeName}</td>
        <td data-label="Absents">{d.absents}</td>
        <td data-label="Paid Leaves">{d.paidLeaves}</td>
        <td data-label="Weekly Offs">{d.weeklyOffs}</td>
        <td data-label="Half Days">{d.halfDays}</td>
        <td data-label="Presents">{d.presents}</td>
        <td data-label="Payable Days">{d.payableDays}</td>
        <td data-label="Monthly Salary">₹{d.monthlySalary}</td>
        <td data-label="Payable Salary">₹{d.payableSalary}</td>
        <td data-label="Paid">
          {d.paid ? (
            <span className="badge-paid">Paid</span>
          ) : (
            <span className="badge-unpaid">Unpaid</span>
          )}
        </td>
      </tr>
    ))
  )}
</tbody>

</table>

      </div>
    </div>
  );
}
