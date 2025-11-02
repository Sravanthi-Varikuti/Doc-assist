// src/components/SideNav.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles/SideNav.css";

const SideNav = () => {
  return (
    <aside className="sidenav">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/documents">Documents</Link>
      <Link to="/eligibility">Eligibility Checker</Link>
      <Link to="/tracking">Application Tracking</Link>
      <Link to="/payments">Payments</Link>
      <Link to="/feedback">Feedback</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/offline">Offline Mode</Link>
      <Link to="/benefits">Benefits</Link>
      <Link to="/ai-assist">AI Assist</Link>
      <Link to="/support">Support</Link>
    </aside>
  );
};

export default SideNav;
