import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Award, Briefcase, GraduationCap, MapPin, Zap } from "lucide-react";

export default function About() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [leftRef, isLeftRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });
  const [timelineRef, isTimelineRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });

  const timelineEvents = [
    {
      year: "2024 - Present",
      title: "Senior Creative Software Architect",
      company: "Freelance & Consulting",
      icon: <Zap size={16} />,
      description: "Delivering high-end full-stack digital interfaces and modern SaaS dashboards. Advising founders on motion system designs and rapid prototyping processes.",
      accent: "blue"
    },
    {
      year: "2022 - 2024",
      title: "Core Full-Stack Engineer",
      company: "InnovateTech Solutions",
      icon: <Briefcase size={16} />,
      description: "Optimized server responses by 40% and pioneered customizable CRM analytics graphs. Directed team sprints migrating traditional apps into clean modern modular layouts.",
      accent: "gold"
    },
    {
      year: "2019 - 2022",
      title: "Software Engineering Graduate",
      company: "Tech University",
      icon: <GraduationCap size={16} />,
      description: "Specialized in data structures, mathematical modeling, and vector graphics. Formulated multiple viral canvas sandboxes and interactive tools.",
      accent: "blue"
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">My Story</span>
          <h2 className="section-title">The Engineering & Creative Mind</h2>
          <p className="section-subtitle">
            A premium blend of programmatic rigor and pixel-perfect aesthetic curation.
          </p>
        </div>

        <div className="about-grid">
          
          <div ref={leftRef} className={`about-left reveal ${isLeftRevealed ? "revealed" : ""}`}>
            <div className="glass-card about-intro-card">
              <h3>I craft expensive experiences.</h3>
              <p>
                As a <strong>Creative Software Engineer & Vibe Coder</strong>, I operate at the intersection of robust backend code architectures and fluid frontend designs. I believe that a portfolio shouldn't just list technologies—it should make the viewer feel the premium quality of your work instantly.
              </p>
              <p>
                My development workflow bridges strict engineering principles (Docker containers, clean Python/Node scripts, scalable React databases) with the aesthetic details associated with top-tier product brands like Apple.
              </p>
              
              <div className="about-details-list">
                <div className="detail-item">
                  <MapPin size={18} className="detail-icon" />
                  <span>Based in India, working globally</span>
                </div>
                <div className="detail-item">
                  <Award size={18} className="detail-icon" />
                  <span>5+ Years Experience in Digital Engineering</span>
                </div>
              </div>
            </div>
          </div>

          <div ref={timelineRef} className={`about-right reveal reveal-delay-2 ${isTimelineRevealed ? "revealed" : ""}`}>
            <h3 className="timeline-section-title">Professional Milestones</h3>
            <div className="timeline-container">
              {timelineEvents.map((event, index) => (
                <div key={index} className="timeline-card-item">
                  <div className="timeline-badge-line">
                    <div className={`timeline-dot dot-${event.accent}`}>
                      {event.icon}
                    </div>
                    {index !== timelineEvents.length - 1 && <div className="timeline-connector"></div>}
                  </div>
                  
                  <div className="glass-card timeline-card">
                    <span className={`timeline-year text-${event.accent}`}>{event.year}</span>
                    <h4>{event.title}</h4>
                    <span className="timeline-company">{event.company}</span>
                    <p className="timeline-desc">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-secondary);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .about-intro-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .about-intro-card h3 {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, var(--text-primary), var(--accent-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-intro-card p {
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--text-secondary);
        }

        .about-details-list {
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        .detail-icon {
          color: var(--accent-blue);
        }

        /* Timeline Styles */
        .timeline-section-title {
          font-size: 1.5rem;
          margin-bottom: 1.8rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .timeline-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .timeline-card-item {
          display: flex;
          gap: 1.5rem;
        }

        .timeline-badge-line {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .timeline-dot {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
        }

        .dot-blue {
          background: rgba(41, 151, 255, 0.15);
          border: 1px solid var(--accent-blue);
          color: var(--accent-blue);
        }

        .dot-gold {
          background: rgba(212, 175, 55, 0.15);
          border: 1px solid var(--accent-gold);
          color: var(--accent-gold);
        }

        .timeline-connector {
          width: 2px;
          flex-grow: 1;
          background: var(--border-color);
          margin-top: 4px;
        }

        .timeline-card {
          padding: 1.5rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .timeline-card:hover {
          transform: translateX(4px) translateY(-2px);
        }

        .timeline-year {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .text-blue { color: var(--accent-blue); }
        .text-gold { color: var(--accent-gold); }

        .timeline-card h4 {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .timeline-company {
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .timeline-desc {
          font-size: 0.92rem;
          margin-top: 0.5rem;
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
