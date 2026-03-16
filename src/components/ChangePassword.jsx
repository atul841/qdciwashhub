import React, { useState } from "react";
import axios from "axios";
import "../css/ChangePassword.css";

export default function ChangePassword({ userEmail }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      return setMsg("New password and confirm password do not match");
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/change-password", {
        email: userEmail,
        currentPassword,
        newPassword,
      });

      setMsg(res.data.message || "Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="change-pass-wrap">
      <div className="change-pass-card">
        <div className="change-pass-header">
          Change Password - {userEmail}
        </div>

        <form onSubmit={handleSubmit} className="change-pass-body">
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {msg && <p className="msg">{msg}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    </div>
  );
}
