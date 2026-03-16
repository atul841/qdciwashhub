import React from "react";  
import { FaWhatsapp, FaBell, FaUserCircle } from "react-icons/fa";

export default function Topbar() {
  return (
    <>
      <div className="topbar">
        <div className="alert">
          You have <b>13 pending pick up requests.</b>
        </div> 
        
        <div className="icons"> 
          <FaWhatsapp />
          <FaBell />
          <FaUserCircle />
        </div>
      </div>
    </>
  );
}