import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
  { href: "/about", label: "About", icon: "ph-user" },
  { href: "/skills", label: "Skills", icon: "ph-wrench" },
  { href: "/projects", label: "Projects", icon: "ph-folder-open" },
  { href: "/experience", label: "Experience", icon: "ph-briefcase" },
  { href: "/contact", label: "Contact", icon: "ph-envelope-simple" },
];

function Navbar() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 720);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 720);
      setMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar__brand" onClick={closeMenu}>
        <img src={`${process.env.PUBLIC_URL}/Logo_Big.png`} alt="Marco Aichholzer" />
      </Link>

      {isMobile && (
        <button
          type="button"
          className="btn btn-secondary btn-icon navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={`ph ${menuOpen ? "ph-x" : "ph-list"}`} aria-hidden="true" />
        </button>
      )}

      <ul
        className={`navbar__links ${isMobile ? "navbar__links--mobile" : ""} ${
          menuOpen ? "is-open" : ""
        }`}
      >
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <NavLink
              to={link.href}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              <i className={`ph ${link.icon}`} aria-hidden="true" />
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
