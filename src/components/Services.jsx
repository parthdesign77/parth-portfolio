import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Laptop, Cpu, Layers, BarChart, Zap, Hammer, ShieldAlert, CheckSquare } from "lucide-react";

export default function Services() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [gridRef, isGridRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });

  const servicesData = [
    {
      title: "Frontend Engineering",
      icon: <Layers size={22} />,
      description: "Crafting fluid client-side platforms using React and modular architecture. Strict focus on sub-pixel layout alignment, micro-animations, and interactive visualizations."
    },
    {
      title: "Backend Development",
      icon: <Cpu size={22} />,
      description: "Engineering secure, scalable server systems using Node.js and Python. Formulating low-latency RESTful APIs, solid database queries, and custom task scheduling engines."
    },
    {
      title: "Full Website Development",
      icon: <Laptop size={22} />,
      description: "Delivering complete end-to-end web products from structural schema formulation to deployment. Optimized for SEO, user experience pathways, and conversions."
    },
    {
      title: "Performance Optimization",
      icon: <Zap size={22} />,
      description: "Accelerating paint scores, reducing JS package bloat, and configuring state storage layers to guarantee sub-second page delivery and 60 FPS performance."
    },
    {
      title: "Rapid Prototyping",
      icon: <Hammer size={22} />,
      description: "Translating napkin concepts into functional, interactive MVPs within days, allowing founders to pitch ideas, validate users, and scale rapidly."
    },
    {
      title: "Custom SaaS Solutions",
      icon: <BarChart size={22} />,
      description: "Building tailormade dashboards, interactive charts, and business pipelines with rich spreadsheet integrations and granular role control schemas."
    }
  ];

  return (
    <section id="services" className="section services-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">Offerings</span>
          <h2 className="section-title">Premium Development Services</h2>
          <p className="section-subtitle">
            Providing expert-level software execution and interactive product curation designed to maximize value.
          </p>
        </div>

        <div ref={gridRef} className={`services-grid reveal ${isGridRevealed ? "revealed" : ""}`}>
          {servicesData.map((service, index) => (
            <div 
              key={service.title} 
              className="glass-card service-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-card-footer">
                <span className="learn-more-accent">Inquire Service →</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .services-section {
          background-color: var(--bg-secondary);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .service-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.2rem;
          cursor: pointer;
        }

        .service-card:hover {
          border-color: rgba(var(--accent-blue-rgb), 0.3);
          box-shadow: 0 20px 40px var(--shadow-color), 0 0 25px rgba(var(--accent-blue-rgb), 0.08);
        }

        .service-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: rgba(var(--accent-blue-rgb), 0.08);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-blue);
          transition: var(--transition-spring);
        }

        .service-card:hover .service-icon-wrapper {
          background: var(--text-primary);
          color: var(--bg-primary);
          transform: scale(1.08) translateY(-2px);
        }

        .service-title {
          font-size: 1.45rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .service-description {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-muted);
          flex-grow: 1;
        }

        .service-card-footer {
          margin-top: 1rem;
          width: 100%;
        }

        .learn-more-accent {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-blue);
          font-family: var(--font-heading);
          transition: var(--transition-snappy);
        }

        .service-card:hover .learn-more-accent {
          color: var(--accent-gold);
          padding-left: 5px;
        }
      `}</style>
    </section>
  );
}
