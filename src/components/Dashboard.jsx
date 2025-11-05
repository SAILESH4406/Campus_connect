import React from "react";
import "./Dashboard.css";
import logo from "../assets/logo.png";

const Dashboard = () => {
  // safely fetch username
  const username = localStorage.getItem("loggedInUser") || "User";

  return (
    <div className="dashboard">
      {/* 🔹 HEADER */}
      <header className="header">
        <div className="logo-area">
          <img src={logo} alt="Campus Connect logo" className="logo" />
          <h2>Campus Connect</h2>
        </div>

        <div className="header-right">
          <h3 className="welcome-text">Welcome, {username}!</h3>
          <div className="icons">
            <button className="icon-btn" title="Notifications">
              🔔
            </button>
            <button className="icon-btn" title="Profile">
              👤
            </button>
          </div>
        </div>
      </header>

      {/* 🔹 MAIN SECTION */}
      <main className="main-area">
        <input
          type="text"
          placeholder="Search for skills, people..."
          className="search-bar"
        />

        <section className="top-searches">
          <h4>Top Searches</h4>
          <div className="tags">
            <span>Web Development</span>
            <span>AI / ML</span>
            <span>Data Structures</span>
            <span>Python</span>
            <span>Graphic Design</span>
            <span>Communication Skills</span>
            <span>Embedded Systems</span>
          </div>
        </section>
      </main>

      {/* 🔹 FOOTER */}
      <footer className="footer">
        <p>© Campus Connect 2025</p>
      </footer>
    </div>
  );
};

export default Dashboard;

