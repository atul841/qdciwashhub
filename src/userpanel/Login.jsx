import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    storeName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const store = formData.storeName.trim().toLowerCase();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password.trim();

    /* ✅ Special Hardcoded Login */
    if (
      store === "iw75" &&
      email === "atulpande433@gmail.com" &&
      password === "111"
    ) {
      const user = {
        storeName: "iw75",
        email: "atulpande433@gmail.com",
      };

      localStorage.setItem("userToken", "demoToken123");
      localStorage.setItem("userData", JSON.stringify(user));

      alert("Special Login Successful!");
      navigate("/user/dashboard");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user-auth/login",
        formData
      );

      localStorage.setItem("userToken", res.data.token);
      localStorage.setItem("userData", JSON.stringify(res.data.user));

      alert("Login Successful!");
      navigate("/user/dashboard");

    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>User Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="storeName"
            placeholder="Store Name"
            value={formData.storeName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/user/register">Register</Link>
        </p>
      </div>
    </div>
  );
}