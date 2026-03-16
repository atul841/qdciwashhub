import axios from "axios";
import { useState } from "react"; 
import '../css/employeeLogin.css'

export default function EmployeeLogin({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [storeName, setStoreName] = useState("");
  const [error, setError] = useState("");
    
  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/employee/login", {
        email,
        password,
        storeName
      });

      sessionStorage.setItem("employeeToken", res.data.token);
      onSuccess?.();   
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } 
    
  };    

  return (
    <div className="employee-login-page">
      <div className="employee-login-card">
        <h2>User Login</h2>

        <input placeholder="Store Name" onChange={e => setStoreName(e.target.value)} />
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        
        <button onClick={handleLogin}>Login</button>
        {error && <p className="employee-login-error">{error}</p>}
      </div>
    </div>
  );
}  