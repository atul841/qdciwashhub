import { useState } from "react";
import axios from "axios";
import "./Coupon.css";

export default function CreateCoupon() {
  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minAmount: "",
    expiryDate: "",
    active: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token"); // admin token

      await axios.post(
        "http://localhost:5000/api/admin/coupons",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Coupon Created Successfully ✅");

      setForm({
        code: "",
        discountType: "percentage",
        discountValue: "",
        minAmount: "",
        expiryDate: "",
        active: true,
      });

    } catch (error) {
      alert(error.response?.data?.message || "Failed ❌");
    }
  };

  return (
    <div className="coupon-container">
      <h2>Create Coupon</h2>

      <form onSubmit={handleSubmit} className="coupon-form">
        
        <input
          type="text"
          name="code"
          placeholder="Coupon Code"
          value={form.code}
          onChange={handleChange}
          required
        />

        <select
          name="discountType"
          value={form.discountType}
          onChange={handleChange}
        >
          <option value="percentage">Percentage (%)</option>
          <option value="fixed">Fixed Amount (₹)</option>
        </select>

        <input
          type="number"
          name="discountValue"
          placeholder="Discount Value"
          value={form.discountValue}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="minAmount"
          placeholder="Minimum Order Amount"
          value={form.minAmount}
          onChange={handleChange}
        />

        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate}
          onChange={handleChange}
          required
        />

        <label className="checkbox">
          <input
            type="checkbox"
            name="active"
            checked={form.active}
            onChange={handleChange}
          />
          Active
        </label>

        <button type="submit">Create Coupon</button>
      </form>
    </div>
  );
}