import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

const Login = ({ setAuth }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      setAuth(true);
      try {
        localStorage.setItem("auth", "true");
      } catch (_) {}
      alert(`Welcome back, ${savedUser.name}!`);
      navigate("/home");
    } else {
      alert("Invalid credentials! Please signup first.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="title">Welcome Back 👋</h2>
        <p className="subtitle">Login to continue using <b>DocAssist</b></p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn primary">Login</button>
        </form>
        <p className="switch-text">
          Don’t have an account? <Link to="/signup">Signup here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
