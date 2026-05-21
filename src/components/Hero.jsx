import React, { useEffect, useRef } from "react";
import { ArrowDown, Code2, Sparkles } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic particles list
    const particles = [];
    const keywords = ["const", "let", "function", "React", "=>", "{}", "import", "npm", "Docker", "API", "UX", "HTML", "CSS", "UI"];
    const maxParticles = Math.min(60, Math.floor(width / 25));

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 12 + 10;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = (Math.random() - 0.5) * 0.35;
        this.text = keywords[Math.floor(Math.random() * keywords.length)];
        this.opacity = Math.random() * 0.2 + 0.05;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Boundaries bounce
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }

      draw() {
        ctx.font = `500 ${this.size}px var(--font-mono)`;
        ctx.fillStyle = `rgba(245, 245, 247, ${this.opacity})`;
        ctx.fillText(this.text, this.x, this.y);
      }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    // Connect particles with faint lines
    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const dist = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y);
          if (dist < 180) {
            const opacity = (1 - dist / 180) * 0.04;
            ctx.strokeStyle = `rgba(41, 151, 255, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw a subtle background grid
      ctx.strokeStyle = "rgba(245, 245, 247, 0.007)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Parallax offset tracking for background cinematic depths
  const [parallaxOffset, setParallaxOffset] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseParallax = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) * 0.035; // Parallax motion coefficient
      const y = (clientY - window.innerHeight / 2) * 0.035;
      setParallaxOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseParallax);
    return () => {
      window.removeEventListener("mousemove", handleMouseParallax);
    };
  }, []);

  const handleExploreClick = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleContactClick = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      <canvas ref={canvasRef} className="hero-canvas" />
      
      {/* Dynamic Multi-layered Parallax Accent Blobs */}
      <div 
        className="blur-bg-accent animate-float" 
        style={{ 
          top: "15%", 
          left: "10%",
          transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`
        }}
      />
      <div 
        className="blur-bg-accent-gold animate-float-delayed" 
        style={{ 
          bottom: "10%", 
          right: "15%",
          transform: `translate(${-parallaxOffset.x}px, ${-parallaxOffset.y}px)`
        }}
      />

      <div className="hero-content">
        <div className="hero-tag-badge reveal-stagger-parent animate-float">
          <span className="reveal-stagger-child" style={{ display: "inline-flex", alignItems: "center", gap: "8px", animationDelay: "0.1s" }}>
            <Code2 size={14} className="badge-icon-left" />
            <span>CREATIVE SOFTWARE ENGINEER & VIBE CODER</span>
            <Sparkles size={12} className="badge-icon-right" />
          </span>
        </div>

        <h1 className="hero-name">
          <span className="name-top reveal-stagger-parent">
            <span className="reveal-stagger-child" style={{ animationDelay: "0.3s" }}>Parth Darji</span>
          </span>
          <span className="name-headline reveal-stagger-parent">
            <span className="reveal-stagger-child gradient-text" style={{ animationDelay: "0.5s" }}>Turning Ideas Into Digital Reality</span>
          </span>
        </h1>

        <p className="hero-intro reveal-stagger-parent">
          <span className="reveal-stagger-child" style={{ animationDelay: "0.7s" }}>
            Building premium digital experiences, scalable web applications, creative interfaces, and modern digital products. Let's architect the future, one elegant line at a time.
          </span>
        </p>

        <div className="hero-buttons">
          <div className="reveal-stagger-parent">
            <span className="reveal-stagger-child" style={{ animationDelay: "0.9s" }}>
              <button onClick={handleExploreClick} className="btn-primary magnetic-btn">
                Explore Projects
              </button>
            </span>
          </div>
          <div className="reveal-stagger-parent">
            <span className="reveal-stagger-child" style={{ animationDelay: "1.1s" }}>
              <button onClick={handleContactClick} className="btn-secondary magnetic-btn">
                Contact Me
              </button>
            </span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator" onClick={handleExploreClick}>
        <span className="scroll-text">Explore</span>
        <ArrowDown size={16} className="scroll-arrow" />
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 2rem 40px;
          overflow: hidden;
          background: radial-gradient(circle at 50% 50%, #0d0d0d 0%, #050505 100%);
        }

        .hero-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.8rem;
        }

        .hero-tag-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(245, 245, 247, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1.2rem;
          border-radius: 30px;
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--text-primary);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .badge-icon-left {
          color: var(--accent-blue);
        }
        
        .badge-icon-right {
          color: var(--accent-gold);
        }

        .hero-name {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .name-top {
          font-size: 1.75rem;
          font-weight: 500;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .name-headline {
          font-size: 4.8rem;
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.04em;
        }

        @media (max-width: 1024px) {
          .name-headline {
            font-size: 3.5rem;
          }
        }
        
        @media (max-width: 640px) {
          .name-headline {
            font-size: 2.5rem;
          }
          .name-top {
            font-size: 1.25rem;
          }
        }

        .hero-intro {
          font-size: 1.25rem;
          color: var(--text-muted);
          max-width: 680px;
          line-height: 1.6;
          animation: float 8s ease-in-out infinite;
          animation-delay: 1s;
        }

        @media (max-width: 640px) {
          .hero-intro {
            font-size: 1.05rem;
          }
        }

        .hero-buttons {
          display: flex;
          gap: 1.2rem;
          margin-top: 1rem;
        }

        @media (max-width: 480px) {
          .hero-buttons {
            flex-direction: column;
            width: 100%;
            max-width: 280px;
          }
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          z-index: 2;
          opacity: 0.6;
          transition: opacity 0.3s;
        }

        .hero-scroll-indicator:hover {
          opacity: 1;
        }

        .scroll-text {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          font-family: var(--font-heading);
          color: var(--text-muted);
        }

        .scroll-arrow {
          animation: scrollBounce 2s infinite;
          color: var(--accent-blue);
        }

        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
