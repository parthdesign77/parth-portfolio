import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Quote, Star } from "lucide-react";

export default function Testimonials() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [gridRef, isGridRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });

  const testimonialsData = [
    {
      name: "Marcus Vance",
      role: "Founder, StreamFlow media",
      quote: "Parth transformed our video platform interface entirely. The frame transitions are buttery smooth and the custom media player runs flawlessly. He is a phenomenal frontend engineer.",
      rating: 5
    },
    {
      name: "Sarah Jenkins",
      role: "CTO, SaaSGrid analytics",
      quote: "Working with Parth was an absolute pleasure. He delivered a complex business dashboard optimized down to the millisecond. His eye for Apple-level detail is second to none.",
      rating: 5
    },
    {
      name: "Devon Reynolds",
      role: "Creative Director, Aura Studio",
      quote: "Parth combines mathematical precision with creative vibe coding. The generative art sandbox he built for us became a viral hit. Highly recommend him for high-end UI works.",
      rating: 5
    }
  ];

  return (
    <section className="section testimonials-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">Kind Words</span>
          <h2 className="section-title">Client Transformations</h2>
          <p className="section-subtitle">
            Feedback from founders, directors, and product teams on custom creations.
          </p>
        </div>

        <div ref={gridRef} className={`testimonials-grid reveal ${isGridRevealed ? "revealed" : ""}`}>
          {testimonialsData.map((test, index) => (
            <div 
              key={test.name} 
              className="glass-card testimonial-card"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="testimonial-header">
                <Quote size={24} className="quote-accent" />
                <div className="rating-stars">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={14} className="star-icon" fill="var(--accent-gold)" />
                  ))}
                </div>
              </div>
              
              <p className="testimonial-quote">"{test.quote}"</p>
              
              <div className="testimonial-footer">
                <h4 className="client-name">{test.name}</h4>
                <span className="client-role">{test.role}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .testimonials-section {
          background-color: var(--bg-primary);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .testimonial-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .testimonial-card:hover {
          border-color: rgba(var(--accent-gold-rgb), 0.2);
          box-shadow: 0 15px 35px var(--shadow-color);
        }

        .testimonial-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .quote-accent {
          color: var(--accent-blue);
          opacity: 0.6;
        }

        .rating-stars {
          display: flex;
          gap: 2px;
        }

        .star-icon {
          color: var(--accent-gold);
        }

        .testimonial-quote {
          font-size: 1.02rem;
          line-height: 1.6;
          color: var(--text-secondary);
          font-style: italic;
          flex-grow: 1;
        }

        .testimonial-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 1.2rem;
        }

        .client-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .client-role {
          font-size: 0.82rem;
          color: var(--text-muted);
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}
