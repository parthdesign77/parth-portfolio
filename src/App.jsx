import React, { useState, useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParthAI from "./components/ParthAI";

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  // 1. Initial Cinematic Loader simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  // 2. High-Fidelity Custom Cursor coordinate mapping + Physical Interactives
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Delay cursor dot slightly for smooth physical spring effect
      setDotPos({ x: clientX, y: clientY });
      
      // Secondary cursor trail lags for beautiful lag-trace
      setTimeout(() => {
        setCursorPos({ x: clientX, y: clientY });
      }, 50);

      // Card spotlight mouse coordinate mapping
      const card = e.target.closest(".glass-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      }

      // Physical Magnetic Button track loop
      const magneticBtns = document.querySelectorAll(".magnetic-btn");
      magneticBtns.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;

        const distX = clientX - btnCenterX;
        const distY = clientY - btnCenterY;
        const distance = Math.hypot(distX, distY);

        if (distance < 70) {
          // Physics-based spring pull coefficient
          const pullX = distX * 0.35;
          const pullY = distY * 0.35;
          btn.style.transform = `translate(${pullX}px, ${pullY}px)`;
        } else {
          // Snap back smoothly via index.css transition definition
          btn.style.transform = "translate(0px, 0px)";
        }
      });
    };

    const handleMouseOver = (e) => {
      // Apply active states if hovering interactive elements
      const target = e.target;
      const isInteractive = 
        target.tagName === "BUTTON" || 
        target.tagName === "A" || 
        target.tagName === "INPUT" || 
        target.tagName === "SELECT" || 
        target.tagName === "TEXTAREA" || 
        target.closest("button") || 
        target.closest("a") || 
        target.classList.contains("navbar-logo") ||
        target.classList.contains("faq-item");
        
      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="luxury-preloader">
        <div className="loader-visual-block">
          <span className="loader-logo">⚡</span>
          <div className="loader-spinner"></div>
        </div>
        <p className="loader-text">Configuring premium assets...</p>
        <style>{`
          .luxury-preloader {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: #0A0A0A;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            gap: 1.5rem;
          }

          .loader-visual-block {
            position: relative;
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .loader-logo {
            font-size: 2.2rem;
            animation: bounceLogo 1s infinite alternate ease-in-out;
            z-index: 2;
          }

          .loader-spinner {
            position: absolute;
            width: 76px;
            height: 76px;
            border-radius: 50%;
            border: 2px solid rgba(212, 175, 55, 0.05);
            border-top: 2px solid var(--accent-gold, #D4AF37);
            animation: spinLoader 1.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
            z-index: 1;
          }

          .loader-text {
            color: #A1A1A6;
            font-size: 0.8rem;
            font-family: 'Outfit', sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.25em;
            animation: pulseText 1.6s infinite ease-in-out;
          }

          @keyframes bounceLogo {
            from { transform: translateY(-4px) scale(0.95); }
            to { transform: translateY(4px) scale(1.05); }
          }

          @keyframes spinLoader {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes pulseText {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      {/* Dynamic Cursor Trails (Auto-hidden on TouchDevices via index.css) */}
      <div 
        className={`custom-cursor ${isHovered ? "cursor-hovering" : ""}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />
      <div 
        className="custom-cursor-dot"
        style={{ left: `${dotPos.x}px`, top: `${dotPos.y}px` }}
      />

      {/* Main Assembly Viewport */}
      <div className="portfolio-assembly">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <ParthAI />
      </div>

      <style>{`
        .portfolio-assembly {
          position: relative;
          width: 100%;
          min-height: 100vh;
          overflow: hidden;
        }
      `}</style>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
