import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { projectsData } from "../projectsData";
import { ExternalLink, Sparkles, Code2, ChevronDown, ChevronUp } from "lucide-react";

export default function Projects() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [gridRef, isGridRevealed] = useScrollReveal({ rootMargin: "0px 0px -50px 0px" });
  const [category, setCategory] = useState("software-engineering"); // "software-engineering" or "vibe-coding"
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const activeProjects = category === "software-engineering"
    ? projectsData.softwareEngineering
    : projectsData.vibeCoding;

  const toggleExpand = (id) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  // Helper to generate stunning CSS-based luxury abstract mockup backgrounds
  const getMockupBackground = (id) => {
    switch (id) {
      case "streamx":
        return "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)";
      case "viewtube":
        return "linear-gradient(135deg, #e53935 0%, #e35d5b 100%)";
      case "mailflow":
        return "linear-gradient(135deg, #2193b0 0%, #6dd5ed 100%)";
      case "connectrtc":
        return "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)";
      case "saasboard":
        return "linear-gradient(135deg, #00b4db 0%, #0083b0 100%)";
      case "commerceflow":
        return "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)";
      case "auroracanvas":
        return "radial-gradient(circle at 20% 30%, #8a2387 0%, #e94057 50%, #f27121 100%)";
      case "beatsynth":
        return "linear-gradient(135deg, #1d976c 0%, #93f9b9 100%)";
      case "gravitysim":
        return "radial-gradient(circle, #2c3e50 0%, #000000 100%)";
      case "codeflow":
        return "linear-gradient(135deg, #000000 0%, #53346d 100%)";
      default:
        return "linear-gradient(135deg, #1c1c1e 0%, #161616 100%)";
    }
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">My Works</span>
          <h2 className="section-title">The Curated Showcases</h2>
          <p className="section-subtitle">
            Exploring complex technical web engineering and creative browser vibe coding experiments.
          </p>
        </div>

        {/* Cinematic Category Switcher */}
        <div className="projects-switcher-container">
          <div className={`projects-switcher ${category === "software-engineering" ? "active-eng" : "active-vibe"}`}>
            {/* Sliding Pill Background Indicator */}
            <div className="switcher-indicator" />
            
            <button
              onClick={() => { setCategory("software-engineering"); setExpandedProjectId(null); }}
              className={`switcher-btn ${category === "software-engineering" ? "switcher-active" : ""}`}
            >
              <Code2 size={16} />
              <span>Software Engineering</span>
            </button>
            <button
              onClick={() => { setCategory("vibe-coding"); setExpandedProjectId(null); }}
              className={`switcher-btn ${category === "vibe-coding" ? "switcher-active" : ""}`}
            >
              <Sparkles size={16} />
              <span>Vibe Coding</span>
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div 
          ref={gridRef} 
          className={`projects-grid reveal ${isGridRevealed ? "revealed" : ""}`}
        >
          {activeProjects.map((proj) => (
            <div key={proj.id} className="glass-card project-card">
              
              {/* Premium Card Header / Visual Mockup */}
              <div 
                className="project-mockup"
                style={{ background: getMockupBackground(proj.id) }}
              >
                <div className="mockup-overlay">
                  <span className="mockup-title">{proj.title}</span>
                  <span className="mockup-tagline">{proj.subtitle}</span>
                </div>
                {/* Floating dots inside mockup screen */}
                <div className="mockup-header-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
              </div>

              {/* Card Body */}
              <div className="project-body">
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>

                {/* Technologies List */}
                <div className="project-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights Accordion Panel */}
                {expandedProjectId === proj.id && (
                  <div className="project-highlights-panel animate-expand">
                    <h5>Key Engineering Features</h5>
                    <ul>
                      {proj.highlights.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Card Controls & Actions */}
                <div className="project-actions">
                  <div className="primary-actions">
                    <a href={proj.liveUrl} className="project-action-link" target="_blank" rel="noreferrer">
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </a>
                    <a href={proj.githubUrl} className="project-action-link" target="_blank" rel="noreferrer">
                      <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                      <span>GitHub</span>
                    </a>
                  </div>
                  
                  <button 
                    onClick={() => toggleExpand(proj.id)} 
                    className="case-study-btn"
                  >
                    <span>{expandedProjectId === proj.id ? "Hide Features" : "View Features"}</span>
                    {expandedProjectId === proj.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      <style>{`
        .projects-section {
          background-color: var(--bg-primary);
          position: relative;
        }

        .projects-switcher-container {
          display: flex;
          justify-content: center;
          margin-bottom: 4.5rem;
        }

        .projects-switcher {
          display: flex;
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 0.35rem;
          border-radius: 35px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 4px 15px var(--shadow-color);
          z-index: 5;
          width: 440px;
          max-width: 100%;
        }

        .switcher-indicator {
          position: absolute;
          top: 0.35rem;
          bottom: 0.35rem;
          left: 0.35rem;
          width: calc(50% - 0.35rem - 3px);
          border-radius: 30px;
          background-color: var(--text-primary);
          z-index: 1;
          transition: transform 0.38s cubic-bezier(0.25, 1, 0.5, 1);
          will-change: transform;
        }

        .projects-switcher.active-eng .switcher-indicator {
          transform: translateX(0);
        }

        .projects-switcher.active-vibe .switcher-indicator {
          transform: translateX(calc(100% + 6px));
        }

        .switcher-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.65rem 0;
          border-radius: 30px;
          cursor: pointer;
          transition: color 0.3s ease;
          z-index: 2;
          white-space: nowrap;
        }

        .switcher-active {
          color: var(--bg-primary) !important;
        }

        .light-mode .switcher-active {
          color: var(--bg-primary) !important;
        }

        @media (max-width: 480px) {
          .projects-switcher {
            flex-direction: column;
            width: 100%;
            border-radius: 20px;
            gap: 8px;
          }
          .switcher-indicator {
            display: none;
          }
          .switcher-btn {
            flex: none;
            width: 100%;
            padding: 0.65rem 1.6rem;
          }
          .switcher-active {
            background: var(--text-primary) !important;
            color: var(--bg-primary) !important;
          }
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 2.5rem;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 1.8rem;
          }
        }

        .project-card {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          overflow: hidden;
        }

        .project-card:hover {
          transform: translateY(-8px);
          border-color: rgba(var(--accent-blue-rgb), 0.3);
        }

        /* Mockup screen style */
        .project-mockup {
          height: 190px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-bottom: 1px solid var(--border-color);
          overflow: hidden;
        }

        .mockup-overlay {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          color: #fff;
          z-index: 2;
          text-shadow: 0 4px 10px rgba(0,0,0,0.3);
          transform: translateY(5px);
          transition: var(--transition-spring);
        }

        .project-card:hover .mockup-overlay {
          transform: translateY(0px) scale(1.05);
        }

        .mockup-title {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .mockup-tagline {
          font-size: 0.8rem;
          opacity: 0.8;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .mockup-header-dots {
          position: absolute;
          top: 15px;
          left: 20px;
          display: flex;
          gap: 6px;
          z-index: 2;
        }

        .mockup-header-dots .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
        }

        .dot-red { background: #ff5f56; }
        .dot-yellow { background: #ffbd2e; }
        .dot-green { background: #27c93f; }

        .project-body {
          padding: 2.2rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          flex-grow: 1;
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .project-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .project-tag {
          font-size: 0.75rem;
          font-family: var(--font-heading);
          background: rgba(245, 245, 247, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.65rem;
          border-radius: 12px;
          color: var(--text-muted);
          font-weight: 500;
        }

        /* Highlights list panel */
        .project-highlights-panel {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.2rem;
          font-size: 0.88rem;
        }

        .project-highlights-panel h5 {
          font-size: 0.9rem;
          margin-bottom: 0.6rem;
          color: var(--accent-gold);
        }

        .project-highlights-panel ul {
          padding-left: 1.2rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        /* Actions block */
        .project-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          gap: 12px;
          flex-wrap: wrap;
        }

        .primary-actions {
          display: flex;
          gap: 12px;
        }

        .project-action-link {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          transition: var(--transition-snappy);
        }

        .project-action-link:hover {
          color: var(--accent-blue);
        }

        .case-study-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.85rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .case-study-btn:hover {
          color: var(--accent-gold);
        }

        @keyframes expandDown {
          from { opacity: 0; transform: translateY(-5px); max-height: 0; }
          to { opacity: 1; transform: translateY(0); max-height: 200px; }
        }

        .animate-expand {
          animation: expandDown 0.4s ease forwards;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}
