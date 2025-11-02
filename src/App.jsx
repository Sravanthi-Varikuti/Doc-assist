import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Components
import TopNav from "./components/TopNav";
import SideNav from "./components/SideNav";
import TopNavMain from "./components/TopNavMain";

// Pages
import Landing from "./pages/Landing";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/signup";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Schemes from "./pages/Schemes";
import Locate from "./pages/Locate";
import Help from "./pages/Help";
import Account from "./pages/Account";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Eligibility from "./pages/Eligibility";
import Tracking from "./pages/Tracking";
import Payments from "./pages/Payments";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";
import Offline from "./pages/Offline";
import Benefits from "./pages/Benefits";
import AiAssist from "./pages/AiAssist";
import Support from "./pages/Support";

function App() {
  // Initialize auth state from localStorage so it persists across refreshes
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem("auth") === "true";
    } catch (_) {
      return false;
    }
  });

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem("auth", "false");
    } catch (_) {}
  };

  // Private Route Wrapper
  const PrivateRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      {/* ✅ TopNav is stable across all pages */}
      <TopNav isAuthenticated={isAuthenticated} onLogout={handleLogout} />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />

        {/* Protected Routes (after login only) */}
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/schemes" element={<PrivateRoute><Schemes /></PrivateRoute>} />
        <Route path="/locate" element={<PrivateRoute><Locate /></PrivateRoute>} />
        <Route path="/help" element={<PrivateRoute><Help /></PrivateRoute>} />
        <Route path="/account" element={<PrivateRoute><Account /></PrivateRoute>} />

        {/* Side Navigation Routes */}
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/documents" element={<PrivateRoute><Documents /></PrivateRoute>} />
        <Route path="/eligibility" element={<PrivateRoute><Eligibility /></PrivateRoute>} />
        <Route path="/tracking" element={<PrivateRoute><Tracking /></PrivateRoute>} />
        <Route path="/payments" element={<PrivateRoute><Payments /></PrivateRoute>} />
        <Route path="/feedback" element={<PrivateRoute><Feedback /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/offline" element={<PrivateRoute><Offline /></PrivateRoute>} />
        <Route path="/benefits" element={<PrivateRoute><Benefits /></PrivateRoute>} />
        <Route path="/ai-assist" element={<PrivateRoute><AiAssist /></PrivateRoute>} />
        <Route path="/support" element={<PrivateRoute><Support /></PrivateRoute>} />

        {/* Fallback */}
        <Route
          path=""
          element={
            <h1 style={{ textAlign: "center", marginTop: "50px" }}>
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
