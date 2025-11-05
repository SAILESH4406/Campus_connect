import React, { useState } from "react";
import "./App.css";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <LoginPage onLoginClick={() => setPage("dashboard")} onGoRegister={() => setPage("register")} />}
      {page === "register" && <RegisterPage onGoLogin={() => setPage("login")} />}
      {page === "dashboard" && <Dashboard />}
    </>
  );
}

export default App;
