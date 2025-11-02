import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Signup.css";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if user already exists
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === email) {
      alert("User already exists! Please login.");
      navigate("/login");
      return;
    }

    if (email && password && name) {
      // Save user to localStorage
      const newUser = { name, email, password };
      localStorage.setItem("user", JSON.stringify(newUser));

      alert("Signup successful! Please login.");
      navigate("/login");
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="title">Create Account ✨</h2>
        <p className="subtitle">Start your journey with <b>DocAssist</b></p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn primary">Signup</button>
        </form>
        <p className="switch-text">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
