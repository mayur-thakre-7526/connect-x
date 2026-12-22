import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  // Close the mobile menu using Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " is-active" : ""}`;

  return (
    <header className={`site-header${isHomePage ? " site-header-dark" : ""}`}>
      <div className="container nav-container">
        {/* Connect-X Brand */}
        <Link
          to="/"
          className="site-brand"
          aria-label="Connect-X Home"
          onClick={closeMenu}
        >
          <img
            src={
              isHomePage
                ? "/branding/logo-dark.svg"
                : "/branding/logo-light.svg"
            }
            alt=""
            width="750"
            height="112"
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            className="menu-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M5 5L19 19 M19 5L5 19" />
            ) : (
              <path d="M2 6H22 M2 12H22 M2 18H22" />
            )}
          </svg>
        </button>

        {/* Primary Navigation */}
        <nav
          id="primary-navigation"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <div className="nav-links">
            <NavLink
              to="/discover"
              className={navLinkClass}
              onClick={closeMenu}
            >
              Discover Teams
            </NavLink>

            <a href="/#how-it-works" className="nav-link" onClick={closeMenu}>
              How It Works
            </a>
          </div>

          {/* Authentication Actions */}
          <div className="nav-actions">
            <NavLink to="/login" className={navLinkClass} onClick={closeMenu}>
              Log In
            </NavLink>

            <Link to="/register" className="nav-cta" onClick={closeMenu}>
              Get Started
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
