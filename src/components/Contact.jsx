import React, { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Phone, MessageCircle, Send, CheckCircle2, Loader2, Mail } from "lucide-react";

export default function Contact() {
  const [headerRef, isHeaderRevealed] = useScrollReveal();
  const [leftRef, isLeftRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });
  const [rightRef, isRightRevealed] = useScrollReveal({ rootMargin: "0px 0px -100px 0px" });

  const [formData, setFormData] = useState({ name: "", email: "", budget: "startup", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Custom Webhook URL for direct Google Sheets / Microsoft Excel automation
  const [sheetsUrl, setSheetsUrl] = useState(() => localStorage.getItem("CONTACT_FORM_EXCEL_URL") || "https://script.google.com/macros/s/AKfycbwNKlIlKEohDla60t4OyRcnz13oXjqK1GnySzwF1SgKBukpx6jL5iEDZI_CmrAmYcRWlA/exec");
  const [showAdmin, setShowAdmin] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    const newLead = {
      timestamp: new Date().toLocaleString(),
      name: formData.name,
      email: formData.email,
      budget: formData.budget,
      message: formData.message
    };

    // 1. Local Cache Backup (provides offline sheets instantly)
    const existingLeads = JSON.parse(localStorage.getItem("portfolio_leads") || "[]");
    existingLeads.unshift(newLead);
    localStorage.setItem("portfolio_leads", JSON.stringify(existingLeads));

    // 2. Transmit to active Google Sheet / Excel Webhook if URL exists
    if (sheetsUrl) {
      try {
        await fetch(sheetsUrl, {
          method: "POST",
          mode: "no-cors", // supports sheets macro triggers without CORS errors
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newLead)
        });
      } catch (error) {
        console.warn("Spreadsheet POST error:", error);
      }
    }

    // Simulate high-fidelity premium server response latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", budget: "startup", message: "" });
    }, 1200);
  };

  const downloadExcelCSV = () => {
    const leads = JSON.parse(localStorage.getItem("portfolio_leads") || "[]");
    if (leads.length === 0) return;
    
    // Add UTF-8 BOM so Excel opens complex characters and layout correctly
    let csvContent = "\uFEFF";
    csvContent += "Timestamp,Name,Email,Budget Scope,Message\n";
    
    leads.forEach(lead => {
      const name = `"${lead.name.replace(/"/g, '""')}"`;
      const email = `"${lead.email.replace(/"/g, '""')}"`;
      const budget = `"${lead.budget.replace(/"/g, '""')}"`;
      const msg = `"${lead.message.replace(/"/g, '""')}"`;
      csvContent += `${lead.timestamp},${name},${email},${budget},${msg}\n`;
    });
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Parth_Darji_Leads.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const saveAdminUrl = (url) => {
    setSheetsUrl(url);
    localStorage.setItem("CONTACT_FORM_EXCEL_URL", url);
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/918320391624?text=Hi%20Parth,%20I'd%20love%20to%20discuss%20a%20development%20project%20with%20you!", "_blank");
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        
        <div ref={headerRef} className={`section-header reveal ${isHeaderRevealed ? "revealed" : ""}`}>
          <span className="section-tagline">Collaboration</span>
          <h2 className="section-title">Initiate A Project</h2>
          <p className="section-subtitle">
            Let's translate your initial concepts into premium high-performance digital systems.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Direct channels Column */}
          <div ref={leftRef} className={`contact-left reveal ${isLeftRevealed ? "revealed" : ""}`}>
            <div className="glass-card direct-contact-card">
              <h3>Let's sync up directly.</h3>
              <p>
                Have a freelance inquiry, a corporate opening, or a creative project idea? Choose your preferred communication channel for instant responses.
              </p>
              
              <div className="contact-buttons-stack">
                <button onClick={handleWhatsAppClick} className="direct-btn direct-whatsapp">
                  <MessageCircle size={20} />
                  <div className="btn-label-block">
                    <span className="direct-btn-title">Chat on WhatsApp</span>
                    <span className="direct-btn-subtitle">Average reply: Sub-30 mins</span>
                  </div>
                </button>

                <a href="tel:+918320391624" className="direct-btn direct-phone">
                  <Phone size={20} />
                  <div className="btn-label-block">
                    <span className="direct-btn-title">Direct Call Consult</span>
                    <span className="direct-btn-subtitle">Available Mon - Sat</span>
                  </div>
                </a>
              </div>

              <div className="contact-badge-info" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Mail size={16} className="mail-icon-badge" />
                  <span>parthdesign77@gmail.com</span>
                </div>
                <button 
                  onClick={() => setShowAdmin(!showAdmin)} 
                  style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.95rem" }}
                  title="Configure Excel Webhook URL"
                >
                  ⚙️
                </button>
              </div>

              {showAdmin && (
                <div className="excel-admin-panel animate-appear" style={{ marginTop: "1rem", padding: "1.2rem", background: "rgba(255, 255, 255, 0.02)", border: "1px dashed var(--border-color)", borderRadius: "14px" }}>
                  <h4 style={{ fontSize: "0.85rem", marginBottom: "0.4rem", color: "var(--accent-gold)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Excel spreadsheet API Connection</h4>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginBottom: "0.75rem", lineHeight: "1.4" }}>
                    Paste a Google Sheets / Microsoft Excel Webhook API URL below to dynamically push inquiries to your online spreadsheet:
                  </p>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input 
                      type="text" 
                      placeholder="https://script.google.com/macros/s/.../exec"
                      value={sheetsUrl}
                      onChange={(e) => saveAdminUrl(e.target.value)}
                      style={{ flexGrow: 1, padding: "0.5rem 0.8rem", fontSize: "0.8rem", background: "var(--bg-surface)", border: "1px solid var(--border-color)", borderRadius: "8px", color: "#fff", outline: "none" }}
                    />
                    <button 
                      onClick={downloadExcelCSV} 
                      className="inline-action-btn"
                      style={{ fontSize: "0.75rem", padding: "0.5rem 0.8rem", whiteSpace: "nowrap" }}
                      title="Download Offline Leads Backup"
                    >
                      📥 Backup
                    </button>
                  </div>
                  <small style={{ display: "block", marginTop: "0.5rem", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                    💡 Endpoint is safely saved locally in your browser storage.
                  </small>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form Column */}
          <div ref={rightRef} className={`contact-right reveal reveal-delay-2 ${isRightRevealed ? "revealed" : ""}`}>
            <div className="glass-card contact-form-card">
              {isSubmitted ? (
                <div className="form-success-state animate-appear" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
                  <CheckCircle2 size={56} className="success-check-icon" />
                  <h3>Transmission Successful!</h3>
                  <p>
                    Thank you for reaching out. Parth's digital engine has cached your request. I will respond to your registered email address shortly.
                  </p>
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap", justifyContent: "center" }}>
                    <button onClick={downloadExcelCSV} className="btn-primary" style={{ background: "var(--accent-gold)", color: "#000", border: "none" }}>
                      📥 Export Leads to Excel
                    </button>
                    <button onClick={() => setIsSubmitted(false)} className="btn-secondary">
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="premium-form">
                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name" 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email" 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget">Approximate Scope / Budget</label>
                    <select 
                      id="budget" 
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                    >
                      <option value="startup">Startup MVP ($1k - $3k)</option>
                      <option value="premium">Premium Showcase / Business ($3k - $8k)</option>
                      <option value="enterprise">Enterprise Customized Product ($8k+)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Description</label>
                    <textarea 
                      id="message" 
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Detail your application ideas and requirements..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn-primary form-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="spin-loader" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-primary);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 3rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .direct-contact-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .direct-contact-card h3 {
          font-size: 1.8rem;
          background: linear-gradient(135deg, var(--text-primary), var(--accent-gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .direct-contact-card p {
          font-size: 1.02rem;
          line-height: 1.6;
          color: var(--text-muted);
        }

        .contact-buttons-stack {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin: 1rem 0;
        }

        .direct-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 1.1rem 1.5rem;
          border-radius: 16px;
          border: 1px solid var(--border-color);
          background: var(--bg-card);
          cursor: pointer;
          transition: var(--transition-spring);
          text-align: left;
        }

        .direct-whatsapp {
          color: #25D366;
          border-color: rgba(37, 211, 102, 0.15);
        }

        .direct-whatsapp:hover {
          background: rgba(37, 211, 102, 0.05);
          border-color: #25D366;
          transform: translateY(-2px);
        }

        .direct-phone {
          color: var(--accent-blue);
          border-color: rgba(var(--accent-blue-rgb), 0.15);
        }

        .direct-phone:hover {
          background: rgba(var(--accent-blue-rgb), 0.05);
          border-color: var(--accent-blue);
          transform: translateY(-2px);
        }

        .btn-label-block {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .direct-btn-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .direct-btn-subtitle {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .contact-badge-info {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          font-size: 0.9rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.2rem;
          font-family: var(--font-mono);
        }

        .mail-icon-badge {
          color: var(--accent-gold);
        }

        /* Form Card */
        .contact-form-card {
          padding: 2.5rem;
        }

        .premium-form {
          display: flex;
          flex-direction: column;
          gap: 1.4rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.85rem;
          font-family: var(--font-heading);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .form-group input, 
        .form-group select, 
        .form-group textarea {
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.85rem 1.1rem;
          border-radius: 12px;
          font-size: 0.95rem;
          outline: none;
          transition: var(--transition-snappy);
          font-family: var(--font-body);
        }

        .form-group input:focus, 
        .form-group select:focus, 
        .form-group textarea:focus {
          border-color: var(--accent-gold);
          box-shadow: 0 0 15px rgba(var(--accent-gold-rgb), 0.1);
        }

        .form-submit-btn {
          width: 100%;
          padding: 1rem !important;
          border-radius: 12px !important;
          margin-top: 0.8rem;
        }

        .spin-loader {
          animation: spin 1.2s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Success screen */
        .form-success-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.5rem;
          padding: 3rem 1rem;
        }

        .success-check-icon {
          color: var(--accent-gold);
          animation: scaleUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .form-success-state h3 {
          font-size: 1.65rem;
          font-weight: 700;
        }

        .form-success-state p {
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 320px;
        }

        @keyframes scaleUp {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
