// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const transitionTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(transitionTimer.current), []);

  const navItems = [
    { id: "home", icon: "fas fa-home" },
    { id: "about", icon: "fas fa-user" },
    { id: "portfolio", icon: "fas fa-briefcase" },
    { id: "contact", icon: "fas fa-envelope-open" }
  ];

  const handleNavigation = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    setActiveSection(id);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const sections = document.querySelectorAll(".container");
    const outgoing = document.querySelector(".container.active");

    if (outgoing?.id === id) return;

    sections.forEach((section) => section.classList.remove("is-leaving"));

    if (outgoing) {
      outgoing.classList.remove("active");
      outgoing.classList.add("is-leaving");
    }

    target.classList.add("active");

    window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      sections.forEach((section) => section.classList.remove("is-leaving"));
      transitionTimer.current = null;
    }, 240);
  };

  return (
    <div className="controls">
      {navItems.map((item) => (
        <div
          key={item.id}
          className={`control ${activeSection === item.id ? "active-btn" : ""}`}
          data-id={item.id}
          onClick={() => handleNavigation(item.id)}
        >
          <i className={item.icon}></i>
        </div>
      ))}
    </div>
  );
};

export default Navbar;
