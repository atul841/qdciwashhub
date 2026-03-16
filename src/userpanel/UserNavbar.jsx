import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./user.css";

export default function UserNavbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (userData?.name) {
      setUserName(userData.name);
    }
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const logout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    navigate("/user/login");
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`menu ${menuOpen ? "open" : ""}`}>
          
          {/* Dashboard */}
          <div className="nav-item">
            <Link to="/user/dashboard"></Link>
          </div>

          {/* Services */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("services")}>
              Services ▾
            </button>
            {openDropdown === "services" && (
              <div className="dropdown-menu">
                <Link to="/user/dashboard">All Services</Link>
                <Link to="/user/orders">My Orders</Link>
              </div>
            )}
          </div>

          {/* Account */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("account")}>
              My Account ▾
            </button>
            {openDropdown === "account" && (
              <div className="dropdown-menu">
                <Link to="/user/profile">Profile</Link>
                <Link to="/user/change-password">
                  Change Password
                </Link>
              </div>
            )}
          </div>

        </nav>
      </div>

      <div className="nav-right">
        <span className="welcome">
          Welcome {userName || "User"}
        </span>

        <button className="logout-btn" onClick={logout}>
          Sign Out
        </button>
      </div>
    </header>
  );
}