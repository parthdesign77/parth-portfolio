import React, { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { Sun, Moon, Menu, X, Terminal, Cpu } from "lucide-react";

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Simple active section detection
      const scrollPosition = window.scrollY + 200;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className={`navbar-container ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-content">
          <div className="navbar-logo" onClick={() => handleNavClick("home")}>
            <span className="logo-spark">⚡</span>
            <span className="logo-text">Parth Darji</span>
          </div>

          <div className="navbar-links-desktop">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`nav-link-btn ${activeSection === item.id ? "nav-link-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="navbar-actions">
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Toggle theme mode"
            >
              {isDark ? (
                <Sun size={20} className="theme-icon sun-icon animate-spin-hover" />
              ) : (
                <Moon size={20} className="theme-icon moon-icon animate-pulse-hover" />
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-menu-btn"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer menu */}
      <div className={`mobile-drawer-overlay ${isMobileMenuOpen ? "drawer-open" : ""}`} onClick={() => setIsMobileMenuOpen(false)}>
        <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <span className="logo-text">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="drawer-close-btn">
              <X size={22} />
            </button>
          </div>
          <div className="drawer-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`drawer-link ${activeSection === item.id ? "drawer-link-active" : ""}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 2rem;
          transition: var(--transition-smooth);
        }

        .navbar-scrolled {
          padding: 0.8rem 2rem;
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .navbar-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .logo-spark {
          font-size: 1.5rem;
          animation: float 4s ease-in-out infinite;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }

        .navbar-links-desktop {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: rgba(var(--accent-blue-rgb), 0.03);
          border: 1px solid var(--border-color);
          padding: 0.4rem 1.2rem;
          border-radius: 30px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        @media (max-width: 768px) {
          .navbar-links-desktop {
            display: none;
          }
        }

        .nav-link-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          transition: var(--transition-snappy);
        }

        .nav-link-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-link-active {
          color: var(--text-primary);
          background: rgba(var(--accent-blue-rgb), 0.1) !important;
          border: 1px solid rgba(var(--accent-blue-rgb), 0.15);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .theme-toggle-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-spring);
          color: var(--text-primary);
        }

        .theme-toggle-btn:hover {
          background: var(--bg-surface);
          transform: scale(1.08) rotate(15deg);
        }

        .mobile-menu-btn {
          display: none;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-snappy);
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex;
          }
        }

        /* Mobile Drawer */
        .mobile-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(8px);
          z-index: 999;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.4s ease;
        }

        .drawer-open {
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-drawer {
          position: fixed;
          top: 0;
          right: -300px;
          width: 280px;
          height: 100%;
          background: var(--bg-card);
          border-left: 1px solid var(--border-color);
          box-shadow: -10px 0 30px rgba(0,0,0,0.25);
          z-index: 1000;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .drawer-open .mobile-drawer {
          right: 0;
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
        }

        .drawer-close-btn {
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        .drawer-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .drawer-link {
          background: transparent;
          border: none;
          text-align: left;
          color: var(--text-muted);
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.6rem 1rem;
          border-radius: 12px;
          transition: var(--transition-snappy);
        }

        .drawer-link:hover {
          color: var(--text-primary);
          background: rgba(255,255,255,0.05);
        }

        .drawer-link-active {
          color: var(--accent-blue);
          background: rgba(var(--accent-blue-rgb), 0.08) !important;
          border-left: 3px solid var(--accent-blue);
        }
      `}</style>
    </>
  );
}
