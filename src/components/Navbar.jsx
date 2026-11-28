// src/components/Navbar.jsx
import React from "react";

const navItems = [
  { id: "home", icon: "fas fa-home", label: "Home" },
  { id: "about", icon: "fas fa-user", label: "About" },
  { id: "portfolio", icon: "fas fa-briefcase", label: "Projects" },
  { id: "contact", icon: "fas fa-envelope-open", label: "Contact" }
];

const Navbar = ({ activeSection, onNavigate }) => (
  <div className="controls">
    {navItems.map((item) => (
      <div
        key={item.id}
        className={`control ${activeSection === item.id ? "active-btn" : ""}`}
        data-id={item.id}
        onClick={() => onNavigate(item.id)}
        title={item.label}
      >
        <i className={item.icon}></i>
      </div>
    ))}
  </div>
);

export default Navbar;
