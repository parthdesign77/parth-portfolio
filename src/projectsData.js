export const projectsData = {
  softwareEngineering: [
    {
      id: "streamx",
      title: "StreamX",
      subtitle: "Netflix-inspired streaming platform",
      description: "A high-performance media streaming platform featuring custom server-side rendering, sub-100ms content catalog queries, dynamic dashboard analytics, and adaptive bitrate visualization.",
      longDescription: "StreamX is an enterprise-grade media streaming platform designed with a high-fidelity dark interface. Built using React and Node.js, it includes deep dynamic watchlists, content categorizations, and interactive video playback simulation. Engineered with strict performance optimization techniques that deliver instantaneous page responses and lightweight DOM footprint.",
      tags: ["React", "Node.js", "Express", "Tailwind CSS", "MongoDB"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/streamx",
      image: "streamx", // We will render a stunning SVG/CSS mockup dynamically
      highlights: [
        "Dynamic categorization with instant layout rendering",
        "Custom media player simulation with state persistence",
        "Integrated client watchlist dashboard with LocalStorage backup",
        "Adaptive network bandwidth visualization tool"
      ]
    },
    {
      id: "viewtube",
      title: "ViewTube",
      subtitle: "YouTube-inspired video platform",
      description: "A comprehensive video ecosystem containing immersive search capabilities, fluid content-creator profile routing, trending metrics, and an active comment framework.",
      longDescription: "ViewTube addresses modern media delivery patterns with premium responsive designs. It showcases creator-oriented pages, an interactive likes/subscription flow, custom sidebar layouts, and custom search metrics. Styled with strict adherence to luxury dark grid designs that focus user attention on rich media assets.",
      tags: ["React", "HTML5 Video", "CSS Grid", "REST API", "Framer Motion"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/viewtube",
      image: "viewtube",
      highlights: [
        "Deep routing for dynamic creator profile views",
        "Search-query engine with fuzzy matching logic",
        "Responsive sidebar drawer navigation with Apple-style fluid transitions",
        "Animated layout panels reflecting premium grid spacing"
      ]
    },
    {
      id: "mailflow",
      title: "MailFlow",
      subtitle: "Gmail-inspired mail platform",
      description: "A modern, responsive secure client portal offering nested labeling, multi-criteria filtering, immediate state management, and an integrated editor console.",
      longDescription: "MailFlow delivers a frictionless webmail experience inspired by productivity software. It leverages advanced state caching to load and filter thousands of mock emails instantly. Includes custom labels, star ratings, read/unread states, and a gorgeous glassmorphism compose modal that slides in smoothly.",
      tags: ["React", "Redux", "CSS Modules", "Context API", "LocalDB"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/mailflow",
      image: "mailflow",
      highlights: [
        "Instant-load offline inbox cache utilizing robust state hooks",
        "Custom slide-out compose drawer with rich input handling",
        "Interactive multi-select batch controls with sleek animations",
        "Comprehensive tag and category indexing system"
      ]
    },
    {
      id: "connectrtc",
      title: "ConnectRTC",
      subtitle: "Real-time communication platform",
      description: "A low-latency WebRTC group system featuring immersive video/voice channel rooms, high-fidelity screen sharing, and active network latency telemetry.",
      longDescription: "ConnectRTC is an engineering showcase focusing on real-time web socket operations and peer configurations. Features fluid group audio spaces, high-definition screen sharing, live chat modules, and interactive connection latency trackers designed to help users debug network performance.",
      tags: ["React", "WebRTC", "Socket.io", "Node.js", "Web Audio API"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/connectrtc",
      image: "connectrtc",
      highlights: [
        "Simulated multi-peer audio/video room layouts",
        "Real-time connection handshake state transitions",
        "Interactive latency and network packet telemetry visualizer",
        "High-performance drawing board with concurrent user displays"
      ]
    },
    {
      id: "saasboard",
      title: "SaaSBoard",
      subtitle: "Business analytics dashboard",
      description: "An elegant executive SaaS metrics portal housing live CRM widgets, dynamic conversion graphs, interactive table grids, and configurable layout modules.",
      longDescription: "SaaSBoard is an executive control panel styled after luxury SaaS dashboards. Featuring complex chart components, customizable drag-and-drop metrics, dark mode responsive tables, and rapid download pipelines. It provides an intuitive look into modern operational and customer CRM funnels.",
      tags: ["React", "Chart.js", "CSS variables", "SVG Canvas", "CSV Export"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/saasboard",
      image: "saasboard",
      highlights: [
        "Dynamic SVG vector charts with smooth animated plot points",
        "Interactive multi-column table sorting with zero-lag search",
        "Custom layout modules for custom-designed metrics placement",
        "Comprehensive export engine for immediate CSV data generation"
      ]
    },
    {
      id: "commerceflow",
      title: "CommerceFlow",
      subtitle: "E-commerce checkout ecosystem",
      description: "A high-fidelity modern shopping experience featuring smooth dynamic carts, interactive product filters, secure form workflows, and custom transition grids.",
      longDescription: "CommerceFlow highlights frictionless conversion paths. It incorporates fluid grid layouts, interactive size selectors, instant sliding cart drawers, checkout validation steps, and premium success notification states that feel incredibly expensive and secure.",
      tags: ["React", "CSS Transitions", "Validation API", "State Hooks", "JSON DB"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/commerceflow",
      image: "commerceflow",
      highlights: [
        "Frictionless slide-out shopping cart with instant quantity calculations",
        "Dynamic multi-axis filter panel that works in real-time",
        "Luxury product zoom and layout grids utilizing premium borders",
        "Validated dynamic checkout stepper with detailed completion animations"
      ]
    }
  ],
  vibeCoding: [
    {
      id: "watchtogether",
      title: "Watch Together",
      subtitle: "Real-time synchronized theater & streaming platform",
      description: "A premium real-time synchronized streaming platform built with TypeScript, React, and Firebase at watch-together7.vercel.app, allowing users to watch movies, anime, and live streams together in perfect sync.",
      longDescription: "Watch Together merges real-time Socket.io and WebRTC signaling with a sleek, premium dark cinema UI. Powered by Firebase for secure user authentication, room state-persistence, and live database synchronizations, it supports HLS streams, YouTube embeds, and peer screen-sharing with high-quality system audio.",
      tags: ["TypeScript", "React", "Firebase", "Tailwind CSS", "Socket.io", "WebRTC"],
      liveUrl: "https://watch-together7.vercel.app",
      githubUrl: "",
      image: "watchtogether",
      highlights: [
        "Sub-100ms real-time playback synchronization engine with drift auto-correction",
        "Discord-style WebRTC live voice rooms and peer screen sharing with audio",
        "Firebase-backed user profiles, watchlist storage, and secure authentication flow",
        "TMDB and Jikan API integrations for real-time trending movies and anime catalog searches",
        "Buttery-smooth cinematic dark UI with responsive chat panels and emoji reactions"
      ]
    },
    {
      id: "beatsynth",
      title: "BeatSynth",
      subtitle: "Sensory ambient synthesizer",
      description: "A tactile spatial soundboard where geometric shapes map to musical layers, creating an immersive custom visual audio composition.",
      longDescription: "BeatSynth turns simple keystrokes and pointer coordinates into professional-sounding ambient music loops. Utilizes the browser's Web Audio API to schedule oscillators, filter nodes, and reverb delays, coupled with sleek dark geometry ripples.",
      tags: ["Web Audio API", "React", "SVG Vectors", "Keyboard Handlers", "CSS Variables"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/beatsynth",
      image: "beatsynth",
      highlights: [
        "Low-latency Web Audio API synthesizers built from scratch",
        "Dynamic vector-based frequency analysis visualization",
        "Custom recording capability with direct WAV output download",
        "Luxury dark interface incorporating interactive radial grid sliders"
      ]
    },
    {
      id: "gravitysim",
      title: "GravitySim",
      subtitle: "Gravitational orbit orbital sandbox",
      description: "A beautiful celestial orbit modeling system where users launch particle clusters that interact through realistic Newtonian physics vectors.",
      longDescription: "GravitySim is an experimental playground demonstrating mathematical modeling in the browser. Users place solar nodes, fire trails of miniature particle items, and adjust gravitational forces, witnessing elegant orbital mechanics and chaos math.",
      tags: ["React", "Vector Physics", "HTML5 Canvas", "Stagger Animations", "CSS Flexbox"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/gravity-sim",
      image: "gravitysim",
      highlights: [
        "Multi-body Newtonian gravity vector mathematics resolved in JS",
        "Custom path tracing trailing lines with soft opacity decay",
        "Interactive black hole creation and event horizon simulations",
        "Adjustable speed constants and warp multipliers"
      ]
    },
    {
      id: "codeflow",
      title: "CodeFlow VR",
      subtitle: "Creative spatial coding playground",
      description: "An experimental editor where text characters drift in three dimensions based on syntax classifications, creating a digital matrix visualization.",
      longDescription: "CodeFlow is an exploration of code as an aesthetic medium. Typings emit code fragments that fall down the screen or gather in structured constellations. Perfect for background ambient decoration or demonstrating vibe coding aesthetics.",
      tags: ["React", "CSS 3D Transforms", "Syntax Engine", "Matrix Math", "Text Reveal"],
      liveUrl: "#",
      githubUrl: "https://github.com/parthdarji/codeflow",
      image: "codeflow",
      highlights: [
        "Faux syntax highlighting parser executed locally in the browser",
        "CSS 3D perspective grids mapping camera tilt to mouse tracking",
        "Ambient sound effects clicking dynamically on keypress triggers",
        "Beautiful binary data streams cascading down the margins"
      ]
    }
  ]
};
