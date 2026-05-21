import React from "react";
import { ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="container footer-content">
        
        <div className="footer-top-row">
          <div className="footer-brand" onClick={handleScrollTop}>
            <span className="brand-dot">⚡</span>
            <span className="brand-name">Parth Darji</span>
          </div>

          <div className="footer-links">
            <a href="#about" className="footer-link">About</a>
            <a href="#skills" className="footer-link">Skills</a>
            <a href="#services" className="footer-link">Services</a>
            <a href="#projects" className="footer-link">Projects</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {currentYear} Parth Darji. All rights reserved.
          </p>

          <button onClick={handleScrollTop} className="scroll-top-btn" aria-label="Scroll to top of page">
            <span className="scroll-top-text">Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>

      <style>{`
        .footer-container {
          background-color: var(--bg-primary);
          border-top: 1px solid var(--border-color);
          padding: 3rem 0;
          position: relative;
          z-index: 10;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .footer-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
        }

        .brand-dot {
          font-size: 1.25rem;
        }

        .brand-name {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }

        .footer-links {
          display: flex;
          gap: 1.8rem;
          flex-wrap: wrap;
        }

        .footer-link {
          color: var(--text-muted);
          font-size: 0.9rem;
          font-weight: 500;
          transition: var(--transition-snappy);
        }

        .footer-link:hover {
          color: var(--text-primary);
          transform: translateY(-1px);
        }

        .footer-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border-color);
          padding-top: 1.8rem;
          flex-wrap: wrap;
          gap: 1.2rem;
        }

        .copyright-text {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .scroll-top-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.82rem;
          font-family: var(--font-heading);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .scroll-top-btn:hover {
          color: var(--accent-blue);
        }
      `}</style>
    </footer>
  );
}
