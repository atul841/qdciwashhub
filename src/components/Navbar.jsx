import React, { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "../css/navbar.css" ; 
import { Link } from "react-router-dom";

export default function Navbar({ userEmail }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fas fa-bars"></i>
        </button>

        <nav className={`menu ${menuOpen ? "open" : ""}`}>

          {/* Customer */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("customer")}>
              <i className="fas fa-user"></i> Customer <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "customer" && (
              <div className="dropdown-menu">
               <Link to="/dashboard">
  <i className="fas fa-tachometer-alt"></i> Dashboard
</Link>
                <a href="#">All</a>
                <a href="#">Merge</a>
                <a href="#">Customers Rating</a>
              </div>
            )}
          </div>

          {/* Loyalty */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("loyalty")}>
              <i className="fas fa-gift"></i> Loyalty <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "loyalty" && (
              <div className="dropdown-menu">
                <a href="#">Configuration</a>
                <a href="#">Spend and Redemption Rules</a>
                <a href="#">Analytics</a>
              </div>
            )}
          </div>

          {/* Customer Advance */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("advance")}>
              <i className="fas fa-wallet"></i> Customer Advance <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "advance" && (
              <div className="dropdown-menu">
                <a href="#">Customer Advance Adjustment</a>
                <a href="#">Customer Advances Report</a>
              </div>
            )}
          </div>

          {/* Accounts */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("accounts")}>
              <i className="fas fa-file-invoice-dollar"></i> Accounts <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "accounts" && (
              <div className="dropdown-menu">
                <a href="#">Payment Type</a>
                <a href="#">Cash/Day Book</a>
                <a href="#">Accounts Receivable</a>
                <a href="#">Expenses</a>
                <a href="#">Income</a>
                <a href="#">Tax Report</a>
              </div>
            )}
          </div>

          {/* Reports */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("reports")}>
              <i className="fas fa-chart-line"></i> Reports <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "reports" && (
              <div className="dropdown-menu">
                <a href="#">Order Report</a>
                <a href="#">Sales and Delivery</a>
                <a href="#">Payment Adjustment</a>
                <a href="#">Category Wise Report</a>
                <a href="#">Service Wise Order</a>
                <a href="#">Customer At Risk</a>
                <a href="#">Login History</a>
                <a href="#">Order Log</a>
                <a href="#">Without Ticket Delivery</a>
                <a href="#">App Customer Feedback</a>
                <a href="#">Invoice Statement</a>
                <a href="#">Daily Customer Addition</a>
                <a href="#">Order by locality</a>
                <a href="#">Garment Status</a>
                <a href="#">Customer Retention</a>
                <a href="#">Feedback Report</a>
                <a href="#">Pending Stock</a>
                <a href="#">Sales Return Note</a>
                <a href="#">Request- Non Serviceable Area</a>
                <a href="#">Garment details</a>
                <a href="#">Garment and Order Wise Report</a>
              </div>
            )}
          </div>

          {/* Master */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("master")}>
              <i className="fas fa-database"></i> Master <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "master" && (
              <div className="dropdown-menu">
                 <Link to="/admin/services">Services</Link>
                 <Link to="/admin/garments">Garment Category</Link>
                <a href="#">Garment</a>
              </div>
            )}
          </div>

          {/* Admin */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("admin")}>
              <i className="fas fa-cog"></i> Admin <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "admin" && (
              <div className="dropdown-menu">
                <Link to="/admin/change-password">Change Password</Link>

                <Link to="/admin/backup-scheduler">Schedule Backup</Link>
                <Link to="/admin/marketplace" className="dropdown-link">
  Integrations / Add-on / Marketplace
</Link>
               <Link to="/admin/users">Users & Permissions</Link>
                <a href="#">Home Pick Up Scheduler Report</a>
                <a href="#">Home Pick Up Scheduler</a>
                <a href="#">Business Rules</a>
                <a href="#">Package</a>
                <a href="#">Mobile app set up</a>
                <a href="#">Subscription</a>
                <a href="#">View Territory Mapping</a>
                <a href="#">SMS Consumption</a>
                <a href="#">Store Workshop Mapping</a>
                <a href="#">Omni-Channel Pickup Magic Link</a>
                <a href="#">Referral-Policy</a>
                <a href="#">Referral-Statistics</a>
              </div>
            )}
          </div>

          {/* Coupon */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("coupon")}>
              <i className="fas fa-ticket-alt"></i> Coupon <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "coupon" && (
              <div className="dropdown-menu">
                <a href="#">Coupons</a>
                <a href="#">Redemption</a>
              </div>
            )}
          </div>

          {/* Attendance */}
          <div className="nav-item dropdown">
            <button onClick={() => toggleDropdown("attendance")}>
              <i className="fas fa-calendar-check"></i> Attendance <i className="fas fa-chevron-down"></i>
            </button>
            {openDropdown === "attendance" && (
              <div className="dropdown-menu">
                <a href="#">Attendance</a>
                <Link to="/admin/attendance/employees">Employees</Link>   {/* 👈 YAHI IMPORTANT */}
              
                <Link to="/admin/attendance/salary">Salary/Payout</Link>
              </div>
            )}
          </div>

        </nav>
      </div>

      <div className="nav-right">
        <span className="welcome">Welcome {userEmail}</span>
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
        >
          <i className="fas fa-power-off"></i> Sign Out
        </button>
      </div>
    </header>
  );
}
