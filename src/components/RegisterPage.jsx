import React, { useState } from "react";
import "./RegisterPage.css";

const RegisterPage = ({ onGoLogin }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = existingUsers.some((u) => u.email === email);

    if (userExists) {
      alert("User already exists! Please login.");
      return;
    }

    existingUsers.push({ fullName, email, password });
    localStorage.setItem("users", JSON.stringify(existingUsers));
    alert("Registered successfully! You can now login.");
    onGoLogin();
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h1 className="title">Create Account</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="input-field"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="input-field"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button className="register-btn" onClick={handleRegister}>
          Register
        </button>

        <p className="login-text">
          Already have an account?{" "}
          <span className="link" onClick={onGoLogin}>
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;

