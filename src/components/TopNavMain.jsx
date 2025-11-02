// src/components/TopNavMain.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/TopNavMain.css";
import "../styles/MainPage.css";

const TopNavMain = ({ setAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth(false);
    navigate("/login");
  };

  return (
    <header className="topnav-main">
      <div className="logo">DocAssist</div>
      <nav>
        <Link to="/main">Home</Link>
        <Link to="/main/schemes">Schemes</Link>
        <Link to="/main/locate">Locate Services</Link>
        <Link to="/main/help">Help</Link>
        <Link to="/main/account">Account</Link>
        <Link to="/about">About Us</Link>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </nav>
    </header>
  );
};

export default TopNavMain;
