import React, { useState } from "react";
import axios from "axios";
import "../css/BackupScheduler.css";

export default function BackupScheduler() {
  const [scheduleType, setScheduleType] = useState("daily");
  const [time, setTime] = useState("02:00");
  const [connected, setConnected] = useState(false);
  const [msg, setMsg] = useState("");

  const connectGoogleDrive = async () => {
    // Redirect to backend Google OAuth
    window.location.href = "http://localhost:5000/api/backup/google/connect";
  };

  const saveSchedule = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/backup/schedule", {
        scheduleType,
        time,
      });
      setMsg("Backup schedule saved successfully");
    } catch (err) {
      setMsg("Failed to save schedule");
    }
  };

  const downloadBackup = () => {
    window.open("http://localhost:5000/api/backup/download", "_blank");
  };

  return (
    <div className="backup-page">
      <div className="backup-card">
        <h2>Storage Options</h2>
        <p>
          Connect your account to cloud storage for automated database backups.
        </p>

        {/* Download */}
        <div className="backup-row">
          <div className="left">
            <i className="fas fa-cloud-download-alt"></i>
            <div>
              <strong>Download to your computer</strong>
              <p>Download backup from cloud to your system.</p>
            </div>
          </div>
          <button onClick={downloadBackup}>Download</button>
        </div>

        {/* Google Drive */}
        <div className="backup-row">
          <div className="left">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/d/da/Google_Drive_logo.png"
              alt="drive"
              height={32}
            />
            <div>
              <strong>Google Drive</strong>
              <p>Connect to backup your database to Google Drive.</p>
            </div>
          </div>
          <button onClick={connectGoogleDrive}>
            {connected ? "Connected" : "Connect"}
          </button>
        </div>

        {/* Schedule */}
        <div className="schedule-box">
          <h4>Backup Schedule</h4>
          <div className="schedule-row">
            <select value={scheduleType} onChange={(e) => setScheduleType(e.target.value)}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>

            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />

            <button onClick={saveSchedule}>Save Schedule</button>
          </div>
        </div>

        {msg && <p className="msg">{msg}</p>}
      </div>
    </div>
  );
}
