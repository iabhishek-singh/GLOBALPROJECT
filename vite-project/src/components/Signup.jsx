import React, { useState } from "react";
import axios from "axios";
import "../styles/Signup.css"; // Stylesheet

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { username, email, password } = formData; // ✅ Destructure state

    try {
      const res = await axios.post("/api/auth/register", {
        username,
        email,
        password,
      });

      alert("Registration successful!");
      console.log("✅ Response:", res.data);
      // Optionally: redirect to login page
      // window.location.href = "/login";
    } catch (error) {
      console.error(
        "❌ Registration error:",
        error.response?.data || error.message
      );

      // Show backend message if available
      alert(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2 className="signup-title">Create Account ✨</h2>
        <p className="signup-subtitle">Join our community and get started</p>

        <form onSubmit={handleSubmit} className="space-y-5 w-full">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              placeholder="Choose a username"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Create a password"
            />
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>
        </form>

        <p className="signup-footer">
          Already have an account?{" "}
          <a href="/login" className="login-link">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
