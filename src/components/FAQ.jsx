import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [listRef, isListRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      q: "What services do you provide?",
      a: "I provide world-class Frontend Engineering (React, fluid animations, dynamic data rendering), secure Backend Development (Node.js, Python scripting, REST APIs), custom SaaS metric dashboards, rapid high-fidelity prototyping, and performance optimizations to make sure your pages load in sub-seconds."
    },
    {
      q: "How do we work together?",
      a: "We begin with a brief discovery call (or WhatsApp consult) to align on your core product goals. Once requirements are mapped, I provide a crystal-clear implementation plan and design mockups. Development happens iteratively in transparent sprints, culminating in a fully verified and optimized launch."
    },
    {
      q: "What technologies do you use?",
      a: "My standard production stack centers on React, JavaScript (ES6+), Node.js, Express, HTML5/CSS3 keyframe animations, Python, and SQL/NoSQL databases. For delivery and orchestration, I leverage Docker virtualization and GitHub Actions CI/CD workflows."
    },
    {
      q: "Can you build custom products?",
      a: "Absolutely. I specialize in custom, tailormade software applications tailored around your specific business logic. From multi-user CRM structures and client-side audio synths to adaptive streaming visualizers, I engineer solutions matching your requirements exactly."
    },
    {
      q: "How fast can projects be completed?",
      a: "Fast turnaround is a hallmark of my work. Standard single-page high-converting portals and interactive portfolios can be finalized in 3 to 7 days. Large-scale custom full-stack software ecosystems typically require 2 to 4 weeks depending on architectural scope."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="section faq-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">Inquiries</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about working together to bring your ideas to life.
          </p>
        </div>

        <div ref={listRef} className={`faq-list reveal ${isListRevealed ? "revealed" : ""}`}>
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`glass-card faq-item ${isOpen ? "faq-item-open" : ""}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question-row">
                  <h4>{faq.q}</h4>
                  <button className="faq-toggle-trigger">
                    {isOpen ? <Minus size={18} className="icon-rotate" /> : <Plus size={18} className="icon-rotate" />}
                  </button>
                </div>
                
                <div className={`faq-answer-panel ${isOpen ? "panel-expanded" : ""}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .faq-section {
          background-color: var(--bg-secondary);
        }

        .faq-list {
          max-width: 750px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .faq-item {
          padding: 1.8rem 2rem;
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .faq-item:hover {
          border-color: rgba(var(--accent-blue-rgb), 0.2);
          transform: translateY(-2px);
        }

        .faq-item-open {
          border-color: rgba(var(--accent-blue-rgb), 0.25) !important;
          box-shadow: 0 10px 25px var(--shadow-color);
        }

        .faq-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
        }

        .faq-question-row h4 {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .faq-toggle-trigger {
          background: transparent;
          border: none;
          color: var(--accent-blue);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .faq-answer-panel {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.4s ease, opacity 0.4s ease, margin-top 0.3s ease;
        }

        .panel-expanded {
          max-height: 250px;
          opacity: 1;
          margin-top: 1.2rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.2rem;
        }

        .faq-answer-panel p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .icon-rotate {
          animation: spinIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes spinIn {
          from { transform: rotate(-45deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
}
