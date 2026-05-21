import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles, User, Bot, HelpCircle } from "lucide-react";
import { projectsData } from "../projectsData";

export default function ParthAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am Parth AI, your guide. I can explain Parth's software engineering works, creative vibe coding experiments, dev services, or help you contact him instantly. What would you like to explore?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestionChips = [
    "What is vibe coding?",
    "Show engineering projects",
    "What services do you offer?",
    "How can I contact Parth?"
  ];

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Show a notification pop up after 5 seconds to entice interaction
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setShowNotification(true);
    }, 6000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    setShowNotification(false);
  };

  const executeAction = (actionType) => {
    if (actionType === "scroll-projects-eng") {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        // Dispatch click to switch tab if available
        const switcherBtn = document.querySelector(".projects-switcher button:first-child");
        if (switcherBtn) switcherBtn.click();
      }
    } else if (actionType === "scroll-projects-vibe") {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        const switcherBtn = document.querySelector(".projects-switcher button:last-of-type");
        if (switcherBtn) switcherBtn.click();
      }
    } else if (actionType === "scroll-services") {
      const el = document.getElementById("services");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (actionType === "scroll-contact") {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else if (actionType === "open-whatsapp") {
      window.open("https://wa.me/918320391624?text=Hi%20Parth,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20chat!", "_blank");
    }
  };

  // Advanced Local Client-Side NLP Intent Router
  const getAIResponse = (query) => {
    const q = query.toLowerCase().trim();

    // Comprehensive client-side Q&A database mapping topics to intents, keywords, and responses
    const qaDatabase = [
      {
        id: "greetings",
        keywords: ["hi", "hello", "hey", "yo", "sup", "greetings", "hola", "namaste", "morning", "evening", "afternoon", "welcome", "heyya", "heya", "dear", "sir", "buddy"],
        phrases: ["how are you", "how's it going", "what's up", "nice to meet you", "good day", "glad to meet"],
        text: "Hi there! I am Parth's digital twin. I'm here to show you around his engineering portfolio, explain his development services, or help you get in touch with him directly.\n\nWhat would you like to explore first?",
        actions: [
          { label: "Show Engineering Projects", type: "scroll-projects-eng" },
          { label: "Show Vibe Coding", type: "scroll-projects-vibe" },
          { label: "Connect on WhatsApp", type: "open-whatsapp" }
        ]
      },
      {
        id: "about",
        keywords: ["who", "parth", "about", "story", "background", "darji", "biography", "profile", "creator", "engineer", "designer", "developer"],
        phrases: ["who is parth", "tell me about parth", "who are you", "what is your background", "tell me your story", "introduce yourself", "profile description", "your developer biography"],
        text: "Parth Darji is a **Creative Software Engineer & Vibe Coder** who builds expensive-feeling web interfaces. Possessing a solid foundation in architectural engineering and mathematical coordinates, he focuses on delivering sub-pixel precision, cinematic entrance staggers, and lightning-fast server pipelines that impress clients globally.",
        actions: [
          { label: "Read Parth's Story", type: "scroll-contact" },
          { label: "Connect on WhatsApp", type: "open-whatsapp" }
        ]
      },
      {
        id: "location",
        keywords: ["location", "where", "live", "from", "based", "city", "country", "india", "gujarat", "located", "place", "office", "headquarters"],
        phrases: ["where do you live", "where are you based", "where are you from", "based in", "where is parth", "current location", "where is your office", "are you in india"],
        text: "Parth is based in **Gujarat, India**. He operates fully remote, collaborating with startups, high-end design agencies, and enterprise clients across the globe (including the US, Europe, and Asia) to build premium digital products.",
        actions: [
          { label: "Schedule a Consultation", type: "open-whatsapp" },
          { label: "Send Message", type: "scroll-contact" }
        ]
      },
      {
        id: "pricing",
        keywords: ["price", "pricing", "cost", "rate", "rates", "budget", "charge", "fees", "hourly", "expense", "cheap", "expensive", "money", "payment", "quote", "bills", "costing"],
        phrases: ["how much", "what are your rates", "how much do you charge", "what is the cost", "freelance pricing", "price list", "hourly rate", "cost of a website", "pricing details", "how much for a project"],
        text: "Parth delivers high-end custom software and design with flexible engagement structures:\n\n• **Premium Portfolios & single-page MVPs**: Starting at **$800 – $1,500** (3 to 7 days delivery).\n• **Full-Scale SaaS / Custom Business Ecosystems**: **$2,500+** (2 to 4 weeks delivery).\n• **Consulting / Hourly Rate**: **$45 / hour**.\n\nEvery project includes sub-pixel styling, custom micro-animations, fast responsive code, and completely optimized SEO configurations.",
        actions: [
          { label: "Get a Free Quote", type: "open-whatsapp" },
          { label: "View Services Catalog", type: "scroll-services" }
        ]
      },
      {
        id: "services",
        keywords: ["service", "services", "offer", "offers", "capabilities", "expert", "expertise", "specialty", "freelance", "work", "build", "develop", "create", "make"],
        phrases: ["what can you build", "what services do you offer", "what do you do", "can I hire you", "hiring parth", "freelance services", "what can you do", "type of websites", "list of services"],
        text: "Parth delivers custom, top-tier engineering services built to grow conversions and impress users:\n\n• **Frontend Engineering**: Gorgeous, hyper-responsive React applications featuring fluid layouts and custom CSS transitions.\n• **Backend Development**: Ultra-fast REST APIs, custom crawlers, task queues, and secure database setups in Node.js/Python.\n• **Full Product Launches**: Sleek end-to-end MVPs engineered for scale and speed.\n• **Performance Optimization Audits**: Accelerating page load times, optimizing DOM size, and resolving SEO vulnerabilities.",
        actions: [
          { label: "View Services Catalog", type: "scroll-services" },
          { label: "Chat on WhatsApp", type: "open-whatsapp" }
        ]
      },
      {
        id: "skills",
        keywords: ["skill", "skills", "tech", "stack", "language", "languages", "code", "react", "python", "javascript", "css", "html", "docker", "git", "node", "express", "mongodb", "redux", "webrtc", "technology", "technologies", "frameworks", "tools", "database"],
        phrases: ["what is your tech stack", "what tools do you use", "what languages do you know", "technologies you use", "do you know react", "programming languages", "your skills grid", "what stack do you code in"],
        text: "Parth's tech stack centers around modern, performant industry standards:\n\n• **Frontend Core**: JavaScript, React 19, Redux, Context API, CSS Grid/Flexbox keyframe engines, HTML5.\n• **Backend & DB**: Node.js, Express, REST APIs, Python, MongoDB, Socket.io.\n• **Orchestration & DevOps**: Docker virtualization, Git, CI/CD, LocalDB caching, Web Audio API, WebRTC.\n\nWould you like to examine these capabilities on the Skills grid?",
        actions: [
          { label: "View Skills Panel", type: "scroll-services" }
        ]
      },
      {
        id: "projects_general",
        keywords: ["project", "projects", "work", "portfolio", "showcase", "apps", "creations", "designs", "websites", "github", "products", "engineered"],
        phrases: ["show me your projects", "what have you built", "view portfolio", "show your work", "list of projects", "github repositories", "your dynamic apps", "completed works"],
        text: "Parth divides his creations into two premium configurations:\n\n1. **Software Engineering**: Production-ready real-world application recreations (StreamX media, ViewTube video portal, MailFlow dashboard, ConnectRTC peer calling, SaaSBoard analytics, CommerceFlow checkout).\n2. **Vibe Coding**: Mathematical visualizers, geometric sensory synthesis, and web art.\n\nWhich department would you like to inspect first?",
        actions: [
          { label: "Show Engineering Projects", type: "scroll-projects-eng" },
          { label: "Show Vibe Coding", type: "scroll-projects-vibe" }
        ]
      },
      {
        id: "streamx",
        keywords: ["streamx", "netflix", "streaming", "media", "video streaming", "watchlist"],
        phrases: ["what is streamx", "tell me about streamx", "streamx details", "netflix clone", "streamx highlights"],
        text: "**StreamX** is Parth's Netflix-inspired media streaming platform. Built with React, Node.js, and Express, it features custom server-side rendering simulations, sub-100ms API queries, a dynamically persistent client watchlist (backed by LocalStorage), and an adaptive network performance analytics panel.",
        actions: [
          { label: "Explore StreamX on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "viewtube",
        keywords: ["viewtube", "youtube", "video sharing", "video portal", "creator profiles", "sidebar", "drawer"],
        phrases: ["what is viewtube", "tell me about viewtube", "viewtube details", "youtube clone", "viewtube highlights"],
        text: "**ViewTube** is a luxury YouTube-inspired video sharing portal. It features a custom modular HTML5 video player, creator-centric profiles with dynamic routing, interactive subscriptions, search matching filters, and a fluid responsive sidebar navigation drawer.",
        actions: [
          { label: "Explore ViewTube on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "mailflow",
        keywords: ["mailflow", "gmail", "webmail", "email client", "inbox", "compose", "modal"],
        phrases: ["what is mailflow", "tell me about mailflow", "mailflow details", "gmail clone", "mailflow highlights"],
        text: "**MailFlow** is a Gmail-inspired production webmail dashboard. Built to handle heavy offline data caching instantly utilizing robust state hooks, it features custom label indexing, batch action controls, star ratings, and an expensive-feeling blur-overlay compose modal.",
        actions: [
          { label: "Explore MailFlow on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "connectrtc",
        keywords: ["connectrtc", "webrtc", "rtc", "video call", "screen sharing", "socket", "telemetry"],
        phrases: ["what is connectrtc", "tell me about connectrtc", "connectrtc details", "video call app", "connectrtc highlights"],
        text: "**ConnectRTC** is a low-latency WebRTC group communication system. It features simulated multi-peer audio/video room layouts, real-time connection handshake state transitions, active network packet telemetry trackers, and a concurrent drawing board.",
        actions: [
          { label: "Explore ConnectRTC on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "saasboard",
        keywords: ["saasboard", "dashboard", "analytics", "saas", "charts", "metrics", "csv", "export"],
        phrases: ["what is saasboard", "tell me about saasboard", "saasboard details", "admin dashboard", "saasboard highlights"],
        text: "**SaaSBoard** is an executive control panel styled after luxury SaaS dashboards. It houses interactive SVG vector charts with smooth animated plot points, multi-column database sorting with zero-lag search, customizable metrics grids, and an automated CSV data export engine.",
        actions: [
          { label: "Explore SaaSBoard on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "commerceflow",
        keywords: ["commerceflow", "ecommerce", "shopping", "checkout", "store", "cart", "checkout stepper"],
        phrases: ["what is commerceflow", "tell me about commerceflow", "commerceflow details", "shopping cart app", "commerceflow highlights"],
        text: "**CommerceFlow** highlights frictionless conversion paths. It incorporates fluid grid layouts, interactive size selectors, a smooth slide-out shopping cart drawer with instant quantity calculations, and a validated dynamic checkout stepper with detailed completion animations.",
        actions: [
          { label: "Explore CommerceFlow on Page", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "watchtogether",
        keywords: ["watchtogether", "watch together", "streaming", "video sharing", "room", "sync", "cinema", "screenshare", "voice chat", "typescript", "firebase"],
        phrases: ["what is watch together", "tell me about watch together", "watch together details", "watch together highlights", "screenshare app"],
        text: "**Watch Together** is a premium, real-time synchronized streaming theater built using **TypeScript, React, and Firebase**. It allows users to watch movies, anime, and live screenshares together with friends in perfect sub-100ms sync, complete with a Firebase-backed user presence and secure authentication system.",
        actions: [
          { label: "Explore Watch Together on Page", type: "scroll-projects-vibe" }
        ]
      },
      {
        id: "beatsynth",
        keywords: ["beatsynth", "synthesizer", "audio", "soundboard", "music", "oscillator", "wav"],
        phrases: ["what is beatsynth", "tell me about beatsynth", "sensory synthesizer", "ambient music creator", "beatsynth highlights"],
        text: "**BeatSynth** is a tactile spatial soundboard where geometric shapes map to musical layers. It leverages browser Web Audio oscillators, filters, and delays to turn pointer coordinates and keypresses into professional-sounding ambient music loops, complete with visual frequency graphs and custom WAV recordings.",
        actions: [
          { label: "Explore BeatSynth on Page", type: "scroll-projects-vibe" }
        ]
      },
      {
        id: "gravitysim",
        keywords: ["gravitysim", "gravity", "orbit", "celestial", "sandbox", "physics", "newtonian"],
        phrases: ["what is gravitysim", "tell me about gravitysim", "physics simulator", "orbit simulator", "gravitysim highlights"],
        text: "**GravitySim** is a gorgeous Newtonian physics vector orbit simulator. Users launch miniature particle clusters, place heavy solar masses, and toggle gravitational event horizons, showcasing chaos mathematics and soft orbital trail decays.",
        actions: [
          { label: "Explore GravitySim on Page", type: "scroll-projects-vibe" }
        ]
      },
      {
        id: "codeflow",
        keywords: ["codeflow", "vr", "matrix", "spatial", "coding playground", "binary"],
        phrases: ["what is codeflow", "tell me about codeflow", "codeflow vr", "syntax visualizer", "codeflow highlights"],
        text: "**CodeFlow VR** is an experimental playground where text characters drift in three dimensions based on syntax classifications. Perfect for a digital matrix ambient visualization, it maps camera tilt to mouse tracking and plays sound effects dynamically on typing triggers.",
        actions: [
          { label: "Explore CodeFlow on Page", type: "scroll-projects-vibe" }
        ]
      },
      {
        id: "vibecoding",
        keywords: ["vibe coding", "vibe code", "vibecoding", "sensory", "mathematical", "ambient", "shaders", "gpu", "creative coding"],
        phrases: ["what is vibe coding", "vibe coding meaning", "explain vibe coding", "why vibe code", "vibe coding philosophy"],
        text: "Vibe Coding is Parth's creative sandbox! It combines robust mathematics, GPU shader models, canvas elements, and the Web Audio API to build interactive, screen-melting visual and sensory experiences rather than traditional grid structures. It represents code as an artistic, interactive medium.",
        actions: [
          { label: "Show Vibe Coding", type: "scroll-projects-vibe" },
          { label: "Show Engineering Projects", type: "scroll-projects-eng" }
        ]
      },
      {
        id: "timeline",
        keywords: ["timeline", "duration", "days", "weeks", "time", "speed", "delivery", "fast", "turnaround", "urgency", "schedule", "deadline"],
        phrases: ["how long does it take", "delivery time", "project timeline", "how fast can you build", "estimated time", "turnaround time", "quickest turnaround"],
        text: "Parth is highly optimized for fast, reliable turnaround:\n\n• **Rapid Portfolios & MVPs**: Finalized and shipped in **3 to 7 days**.\n• **Full-Scale SaaS / Custom ecosystems**: Takes **2 to 4 weeks** (depending on complex backend structures and third-party API configurations).\n\nDo you have an urgent deadline? We can easily prioritize your project.",
        actions: [
          { label: "Discuss Your Timeline", type: "open-whatsapp" },
          { label: "Consult via Form", type: "scroll-contact" }
        ]
      },
      {
        id: "availability",
        keywords: ["available", "availability", "free", "working", "busy", "part time", "full time", "taking clients", "schedule", "hireable"],
        phrases: ["are you available", "are you free to work", "current availability", "can you start now", "accepting new projects", "are you looking for work", "full-time jobs"],
        text: "Parth is currently **accepting premium freelance clients** and consulting opportunities. He is also open to select high-impact full-time frontend/creative software engineering roles with progressive design-first product companies. Let him know what you're building!",
        actions: [
          { label: "Check Availability on WhatsApp", type: "open-whatsapp" },
          { label: "Send Project Scope", type: "scroll-contact" }
        ]
      },
      {
        id: "contact",
        keywords: ["contact", "reach", "email", "phone", "whatsapp", "call", "talk", "hire", "social", "github", "linkedin", "message", "mail", "number", "chat", "speak"],
        phrases: ["how to contact parth", "get in touch", "book a consultation", "send an email", "whatsapp number", "phone number", "schedule a call", "your email address"],
        text: "You can connect with Parth instantly across these direct, high-priority channels:\n\n• **WhatsApp**: Direct Chat (+918320391624 – Response in <30 min)\n• **Direct Phone / Call**: +918320391624\n• **Professional Email**: parthdesign77@gmail.com\n\nWould you like to open a direct WhatsApp chat or scroll to the project request form?",
        actions: [
          { label: "Direct WhatsApp Chat", type: "open-whatsapp" },
          { label: "Go to Contact Form", type: "scroll-contact" }
        ]
      },
      {
        id: "help",
        keywords: ["help", "menu", "features", "commands", "options", "what can I ask", "guide", "info", "support", "instructions", "list", "topics"],
        phrases: ["what can you do", "how to use this chat", "show menu", "help guide", "topics you cover", "features of parth ai", "how does this work"],
        text: "Hello! I'm Parth's digital twin. You can ask me anything about his works or custom services. Try asking me:\n\n• *\"What is StreamX?\"*\n• *\"What are your freelance pricing rates?\"*\n• *\"What technologies do you use?\"*\n• *\"Are you available for a remote React job?\"*\n• *\"Where are you located?\"*\n• *\"How can I contact you?\"*\n\nWhich of these would you like to inspect?",
        actions: [
          { label: "Show Engineering Projects", type: "scroll-projects-eng" },
          { label: "Show Vibe Coding", type: "scroll-projects-vibe" },
          { label: "Connect on WhatsApp", type: "open-whatsapp" }
        ]
      }
    ];

    // Strip punctuation and tokenize query
    const cleanQuery = q.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").replace(/\s+/g, " ");
    const words = cleanQuery.split(" ").filter(w => w.length > 0);

    let bestTopic = null;
    let highestScore = 0;

    // Specific terms list for absolute matching boosts
    const specificBoosts = {
      streamx: "streamx",
      viewtube: "viewtube",
      mailflow: "mailflow",
      connectrtc: "connectrtc",
      saasboard: "saasboard",
      watchtogether: "watchtogether",
      beatsynth: "beatsynth",
      gravitysim: "gravitysim",
      codeflow: "codeflow"
    };

    qaDatabase.forEach(topic => {
      let score = 0;

      // 1. Exact phrase matching (High weight: +3)
      if (topic.phrases) {
        topic.phrases.forEach(phrase => {
          if (cleanQuery.includes(phrase)) {
            score += 3.0;
          }
        });
      }

      // 2. Keyword token matching
      if (topic.keywords) {
        topic.keywords.forEach(keyword => {
          // Exact word matching in the words array to avoid substring false positives
          if (words.includes(keyword)) {
            score += 1.5;
          } else if (cleanQuery.includes(keyword)) {
            score += 0.5; // lower weight for substring matching
          }
        });
      }

      // 3. Specific term auto-boost (+10.0)
      if (specificBoosts[topic.id]) {
        const term = specificBoosts[topic.id];
        if (cleanQuery.includes(term)) {
          score += 10.0;
        }
      }

      // 4. Special override for greetings
      if (topic.id === "greetings") {
        const isExactGreeting = topic.keywords.some(word => words.length === 1 && words[0] === word);
        if (isExactGreeting) {
          score += 5.0;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestTopic = topic;
      }
    });

    // Threshold check (must have at least score > 0.8 to match)
    if (bestTopic && highestScore > 0.8) {
      return {
        text: bestTopic.text,
        actions: bestTopic.actions || []
      };
    }

    // Dynamic, premium, informative fallback listing all queryable items
    return {
      text: "I want to make sure I answer that correctly! As Parth's AI twin, I can detail his development stack (React, Node, Python, Docker), demonstrate his Vibe Coding art canvas layouts, or provide custom freelance service rates. What can I navigate for you?",
      actions: [
        { label: "View Premium Projects", type: "scroll-projects-eng" },
        { label: "Book Direct WhatsApp", type: "open-whatsapp" }
      ]
    };
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const newUserMsg = { sender: "user", text: textToSend, timestamp: new Date() };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate elite AI streaming latency
    setTimeout(() => {
      const responseObj = getAIResponse(textToSend);
      const newBotMsg = {
        sender: "bot",
        text: responseObj.text,
        actions: responseObj.actions || [],
        timestamp: new Date()
      };
      setMessages(prev => [...prev, newBotMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <>
      {/* Floating Sparkles AI Notification popup */}
      {showNotification && !isOpen && (
        <div className="ai-notification animate-float" onClick={handleOpenToggle}>
          <div className="notif-content">
            <Sparkles size={14} className="notif-icon" />
            <span>Chat with Parth AI twin!</span>
          </div>
          <button className="notif-close" onClick={(e) => { e.stopPropagation(); setShowNotification(false); }}>
            <X size={12} />
          </button>
        </div>
      )}

      {/* Main Floating Button */}
      <button 
        onClick={handleOpenToggle}
        className={`floating-ai-trigger ${isOpen ? "trigger-active" : ""}`}
        aria-label="Ask Parth AI"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
        <span className="pulse-glow-dot"></span>
      </button>

      {/* Expandable Chat Window */}
      <div className={`ai-chat-window glass-card ${isOpen ? "chat-window-open" : ""}`}>
        
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-header-identity">
            <div className="bot-avatar">
              <Bot size={18} />
            </div>
            <div className="bot-header-text">
              <h4>Parth AI</h4>
              <span>Digital Twin • Online</span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="chat-header-close">
            <X size={18} />
          </button>
        </div>

        {/* Chat Messages Log */}
        <div className="chat-messages-container">
          {messages.map((msg, index) => (
            <div key={index} className={`message-row row-${msg.sender}`}>
              <div className="msg-avatar">
                {msg.sender === "bot" ? <Bot size={14} /> : <User size={14} />}
              </div>
              <div className="msg-bubble-wrapper">
                <div className="msg-bubble">
                  {msg.text.split("\n").map((para, i) => (
                    <p key={i} style={{ marginBottom: i !== msg.text.split("\n").length - 1 ? "8px" : 0 }}>
                      {para.startsWith("• ") ? <span>{para}</span> : para}
                    </p>
                  ))}
                </div>

                {/* Inline Action Buttons inside bubble */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="msg-bubble-actions">
                    {msg.actions.map((act) => (
                      <button
                        key={act.label}
                        onClick={() => executeAction(act.type)}
                        className="inline-action-btn"
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="message-row row-bot">
              <div className="msg-avatar">
                <Bot size={14} />
              </div>
              <div className="msg-bubble typing-bubble">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        {messages.length === 1 && !isTyping && (
          <div className="chat-chips-container">
            {suggestionChips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleSendMessage(chip)}
                className="chat-chip-btn"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        {/* Input Form Footer */}
        <form onSubmit={handleFormSubmit} className="chat-input-bar">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask anything about projects or service rates..."
            className="chat-text-input"
          />
          <button type="submit" className="chat-send-btn" disabled={!inputValue.trim()}>
            <Send size={16} />
          </button>
        </form>

      </div>

      <style>{`
        /* Floating Button and Notification */
        .floating-ai-trigger {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--text-primary);
          color: var(--bg-primary);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 998;
          box-shadow: 0 10px 30px var(--shadow-color);
          transition: var(--transition-spring);
        }

        .floating-ai-trigger:hover {
          transform: scale(1.08) rotate(5deg);
          box-shadow: 0 15px 35px var(--shadow-color), 0 0 20px rgba(var(--accent-blue-rgb), 0.3);
        }

        .trigger-active {
          background: var(--bg-card);
          color: var(--text-primary);
          border-color: var(--accent-blue);
        }

        .pulse-glow-dot {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 10px;
          height: 10px;
          background: var(--accent-blue);
          border-radius: 50%;
          border: 1.5px solid var(--bg-primary);
          animation: pulseDot 2s infinite;
        }

        @keyframes pulseDot {
          0% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 1; }
          100% { transform: scale(0.9); opacity: 0.6; }
        }

        .ai-notification {
          position: fixed;
          bottom: 100px;
          right: 30px;
          background: var(--bg-card);
          border: 1px solid rgba(var(--accent-blue-rgb), 0.25);
          box-shadow: 0 10px 25px var(--shadow-color), 0 0 15px rgba(var(--accent-blue-rgb), 0.08);
          border-radius: 15px;
          padding: 0.8rem 1.2rem;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 997;
          cursor: pointer;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .notif-content {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          font-family: var(--font-heading);
          color: var(--text-primary);
          font-weight: 600;
        }

        .notif-icon {
          color: var(--accent-blue);
        }

        .notif-close {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        /* Chat window panel */
        .ai-chat-window {
          position: fixed;
          bottom: 100px;
          right: 30px;
          width: 380px;
          height: 520px;
          max-height: 80vh;
          max-width: calc(100vw - 60px);
          z-index: 997;
          display: flex;
          flex-direction: column;
          opacity: 0;
          pointer-events: none;
          transform: translateY(20px) scale(0.95);
          transition: var(--transition-spring);
        }

        .chat-window-open {
          opacity: 1;
          pointer-events: auto;
          transform: translateY(0) scale(1);
        }

        .chat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.2rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
        }

        .chat-header-identity {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .bot-avatar {
          width: 32px;
          height: 32px;
          background: rgba(var(--accent-blue-rgb), 0.1);
          border: 1px solid rgba(var(--accent-blue-rgb), 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-blue);
        }

        .bot-header-text h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .bot-header-text span {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        .chat-header-close {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .chat-header-close:hover {
          color: var(--text-primary);
        }

        /* Message board */
        .chat-messages-container {
          flex-grow: 1;
          overflow-y: auto;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .message-row {
          display: flex;
          gap: 10px;
          max-width: 85%;
        }

        .row-bot {
          align-self: flex-start;
        }

        .row-user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .msg-avatar {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .row-user .msg-avatar {
          background: rgba(var(--accent-blue-rgb), 0.1);
          color: var(--accent-blue);
        }

        .msg-bubble-wrapper {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .msg-bubble {
          padding: 0.85rem 1.1rem;
          border-radius: 16px;
          font-size: 0.9rem;
          line-height: 1.45;
        }

        .msg-bubble p {
          color: inherit !important;
        }

        .row-bot .msg-bubble {
          background: var(--bg-surface);
          color: var(--text-secondary);
          border-top-left-radius: 4px;
          border: 1px solid var(--border-color);
        }

        .row-user .msg-bubble {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-top-right-radius: 4px;
        }

        .light-mode .row-user .msg-bubble {
          background: var(--text-primary);
          color: var(--bg-primary);
        }

        .msg-bubble-actions {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 4px;
        }

        .inline-action-btn {
          align-self: flex-start;
          background: rgba(var(--accent-blue-rgb), 0.08);
          border: 1px solid rgba(var(--accent-blue-rgb), 0.2);
          color: var(--accent-blue);
          padding: 0.4rem 0.85rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-family: var(--font-heading);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .inline-action-btn:hover {
          background: var(--accent-blue);
          color: #fff;
          transform: translateY(-1px);
        }

        /* Chips suggestion */
        .chat-chips-container {
          padding: 0 1.5rem 1rem;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .chat-chip-btn {
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 0.35rem 0.75rem;
          border-radius: 12px;
          font-size: 0.78rem;
          font-family: var(--font-body);
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-snappy);
        }

        .chat-chip-btn:hover {
          background: rgba(var(--accent-blue-rgb), 0.08);
          color: var(--accent-blue);
          border-color: rgba(var(--accent-blue-rgb), 0.25);
        }

        /* Input area */
        .chat-input-bar {
          display: flex;
          padding: 1rem 1.2rem;
          border-top: 1px solid var(--border-color);
          background: rgba(0,0,0,0.15);
          border-bottom-left-radius: 20px;
          border-bottom-right-radius: 20px;
          align-items: center;
          gap: 10px;
        }

        .chat-text-input {
          flex-grow: 1;
          background: var(--bg-surface);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.6rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          outline: none;
          transition: var(--transition-snappy);
        }

        .chat-text-input:focus {
          border-color: var(--accent-blue);
          box-shadow: 0 0 10px rgba(var(--accent-blue-rgb), 0.1);
        }

        .chat-send-btn {
          background: var(--accent-blue);
          color: #fff;
          border: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-spring);
        }

        .chat-send-btn:hover {
          transform: scale(1.08);
        }

        .chat-send-btn:disabled {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          cursor: not-allowed;
        }

        /* Typing dots indicator */
        .typing-bubble {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0.6rem 0.9rem !important;
        }

        .typing-dot {
          width: 6px;
          height: 6px;
          background: var(--text-muted);
          border-radius: 50%;
          display: inline-block;
          animation: bounceDots 1.4s infinite ease-in-out both;
        }

        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounceDots {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }
      `}</style>
    </>
  );
}
