import React, { useState } from "react";
import "./LoginPage.css";

const LoginPage = ({ onLoginClick, onGoRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (validUser) {
      const username = email.split("@")[0];
      localStorage.setItem("loggedInUser", username);
      alert(`Welcome ${username}!`);
      onLoginClick(); // to move to dashboard (your UI change)
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="title">Campus Connect</h1>

        <input
          type="text"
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

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="register-text">
          Don’t have an account?{" "}
          <span className="link" onClick={onGoRegister}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
