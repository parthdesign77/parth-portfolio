import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Code, Database, Terminal, GitBranch, Shield, Globe, Cpu, Layers } from "lucide-react";

export default function Skills() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [gridRef, isGridRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const skillCategories = [
    { id: "all", label: "All Technologies" },
    { id: "frontend", label: "Frontend & UI" },
    { id: "backend", label: "Backend & Systems" },
    { id: "devops", label: "DevOps & Tools" }
  ];

  const skillsData = [
    { name: "React", category: "frontend", icon: <Layers size={20} />, level: "Expert", desc: "Hooks, Redux, Context API, state machines, structural composition." },
    { name: "JavaScript", category: "frontend", icon: <Code size={20} />, level: "Expert", desc: "ES6+, Async/Await, Canvas API, closures, performance optimizations." },
    { name: "CSS / HTML", category: "frontend", icon: <Globe size={20} />, level: "Expert", desc: "Flexbox, Grid, keyframe motion systems, custom design system design tokens." },
    { name: "Node.js", category: "backend", icon: <Cpu size={20} />, level: "Advanced", desc: "RESTful endpoints, file stream buffers, socket architectures." },
    { name: "Python", category: "backend", icon: <Database size={20} />, level: "Advanced", desc: "Data structures, scripting, custom NLP classifiers, automation pipelines." },
    { name: "Docker", category: "devops", icon: <Terminal size={20} />, level: "Intermediate", desc: "Isolated environment virtualization, compose orchestration." },
    { name: "GitHub", category: "devops", icon: <GitBranch size={20} />, level: "Advanced", desc: "CI/CD action runners, branch models, semantic version controls." },
    { name: "Secure Systems", category: "backend", icon: <Shield size={20} />, level: "Advanced", desc: "Encryption algorithms, token tokens, cross-site mitigation frameworks." }
  ];

  const filteredSkills = activeCategory === "all" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">Capabilities</span>
          <h2 className="section-title">The Technical Architecture</h2>
          <p className="section-subtitle">
            A cohesive collection of modular programming platforms and creative engineering libraries.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="skills-tabs">
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`skill-tab-btn ${activeCategory === cat.id ? "skill-tab-active" : ""}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div ref={gridRef} className={`skills-grid reveal ${isGridRevealed ? "revealed" : ""}`}>
          {filteredSkills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="glass-card skill-card animate-appear"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="skill-card-header">
                <div className="skill-icon-frame">
                  {skill.icon}
                </div>
                <span className="skill-level-badge">{skill.level}</span>
              </div>
              <h3 className="skill-title">{skill.name}</h3>
              <p className="skill-description">{skill.desc}</p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .skills-section {
          background-color: var(--bg-primary);
        }

        .skills-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3.5rem;
          flex-wrap: wrap;
        }

        .skill-tab-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 0.6rem 1.4rem;
          border-radius: 25px;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-spring);
        }

        .skill-tab-btn:hover {
          color: var(--text-primary);
          background: var(--bg-surface);
          transform: translateY(-2px);
        }

        .skill-tab-active {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: transparent;
        }

        .light-mode .skill-tab-active {
          background: var(--text-primary);
          color: var(--bg-primary);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.5rem;
        }

        .skill-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
        }

        .skill-card:hover {
          border-color: var(--accent-gold);
          box-shadow: 0 15px 35px var(--shadow-color), 0 0 20px rgba(var(--accent-gold-rgb), 0.08);
        }

        .skill-card-header {
          display: flex;
          justify-content: space-between;
          width: 100%;
          align-items: center;
        }

        .skill-icon-frame {
          width: 44px;
          height: 44px;
          background: rgba(var(--accent-blue-rgb), 0.06);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-blue);
          transition: var(--transition-snappy);
        }

        .skill-card:hover .skill-icon-frame {
          background: var(--accent-blue);
          color: #fff;
          transform: scale(1.05) rotate(5deg);
        }

        .skill-level-badge {
          font-size: 0.75rem;
          font-family: var(--font-heading);
          background: rgba(245, 245, 247, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.2rem 0.6rem;
          border-radius: 10px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-title {
          font-size: 1.35rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-top: 0.5rem;
        }

        .skill-description {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--text-muted);
        }

        @keyframes appear {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .animate-appear {
          animation: appear 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}
