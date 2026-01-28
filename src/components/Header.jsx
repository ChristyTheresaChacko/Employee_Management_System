import React from "react";

const Header = ({ isLoggedIn, onLogout }) => {
  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-dark shadow-sm px-4 py-2 mb-0"
       style={{
          background:
            "linear-gradient(120deg, rgba(25,135,84,0.95), rgba(13,202,240,0.85))",
        }}
      >
        <div className="container-fluid d-flex align-items-center justify-content-between">
          <a
            className="navbar-brand fw-bold fs-3 text-white"
            href="#"
            style={{
              letterSpacing: "0.5px",
              textShadow: "0 1px 2px rgba(0,0,0,0.2)",
            }}
          >
            Employee Management System
          </a>

          {isLoggedIn && (
            <button
              className="btn btn-light fw-semibold px-4 py-2 rounded-pill shadow-sm"
              onClick={onLogout}
              style={{
                color: "#0d6efd",
                border: "none",
                backgroundColor: "white",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#e8f0ff")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "white")}
            >
              Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
