/* ============================================================
   OMAR FARUK MIAH (RIFAT HASSAN) PORTFOLIO — DATA MODULE v5.0
   Comprehensive Content for Skills, Tools, Projects, Bots, Ventures & CLI
   ============================================================ */

var PORTFOLIO_DATA = (typeof window !== 'undefined' ? (window.PORTFOLIO_DATA = window.PORTFOLIO_DATA || {}) : {});

Object.assign(PORTFOLIO_DATA, {
  // Live Vercel Serverless Function endpoint (Telegram Forum Topic + Pin + optional Turnstile):
  contactWebhook: "/api/contact",
  // Paste your Cloudflare Turnstile Site Key here to enable the human verification widget in #contact-form:
  turnstileSiteKey: "0x4AAAAAAG8gtZke1wULLnz7",
  // Live GitHub status endpoint (optional GITHUB_TOKEN in Vercel env for 5000 req/hr):
  githubStatusApi: "/api/github",
  githubUsername: "NotMrRifat",

  profile: {
    name: "Omar Faruk Miah",
    displayName: "OMAR FARUK",
    alternateName: "Rifat Hassan",
    handle: "@NotMrRifat",
    role: "Full-Stack Developer & AI Automation Engineer",
    location: "Tongi, Gazipur, Bangladesh",
    cityShort: "Bangladesh",
    timezone: "Asia/Dhaka",
    email: "md.rifat@myself.com",
    phone: "+880 1814-892163",
    whatsapp: "https://api.whatsapp.com/send?phone=%2B8801814892163",
    github: "https://github.com/NotMrRifat",
    linkedin: "https://www.linkedin.com/in/NotMrRifat",
    facebook: "https://www.facebook.com/NotMrRifat",
    instagram: "https://www.instagram.com/NotMrRifat",
    telegram: "https://t.me/NotMrRifat",
    youtube: "https://www.youtube.com/@NonTechRifat",
    heroImage: "assets/images/header.webp"
  },

  /* ── 1. COMPREHENSIVE SKILLS DATA (17 Verified Skills) ────── */
  skills: [
    /* Programming & Core */
    { id: "sk-html", name: "HTML5", cat: "code", pct: 95, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>`, desc: "Accessible HTML5 semantic layout, WAI-ARIA standards, and clean DOM architecture." },
    { id: "sk-css", name: "CSS3 & Grid", cat: "code", pct: 90, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`, desc: "Flexbox, CSS Grid, Fluid Typography, Custom Properties, and keyframe animations." },
    { id: "sk-js", name: "JavaScript", cat: "code", pct: 88, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`, desc: "Asynchronous JS, Promises, ES Modules, Canvas API, and Event Loop optimization." },
    { id: "sk-py", name: "Python", cat: "code", pct: 80, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>`, desc: "Automation scripts, Telegram bot development, API integration, and web scraping." },
    { id: "sk-cpp", name: "C++", cat: "code", pct: 65, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`, desc: "Object-oriented programming, data structures, algorithms, and logic building." },
    { id: "sk-react", name: "React & Vite", cat: "code", pct: 75, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>`, desc: "Component architecture, state management, hooks, and fast Vite bundling." },

    /* Web, 3D & Creative */
    { id: "sk-three", name: "Three.js", cat: "web", pct: 78, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`, desc: "3D particle systems, custom shaders, camera parallax, and mesh animations." },
    { id: "sk-gsap", name: "GSAP", cat: "web", pct: 85, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`, desc: "ScrollTrigger timeline sequences, stagger effects, and smooth UI reveals." },
    { id: "sk-lenis", name: "Lenis Scroll", cat: "web", pct: 88, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`, desc: "60 FPS smooth scrolling integration synced directly with GSAP render ticker." },
    { id: "sk-ui", name: "UI/UX Design", cat: "web", pct: 90, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`, desc: "Editorial typography, visual hierarchy, color systems, and responsive layouts." },
    { id: "sk-vibe", name: "Vibe Coding", cat: "web", pct: 94, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`, desc: "Rapid prototyping combining strong design taste with modern AI engineering workflows." },

    /* AI, Bots & Automation */
    { id: "sk-prompt", name: "LLMs & Prompting", cat: "ai", pct: 94, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`, desc: "System prompt tuning, structured JSON output, function calling, and context engineering." },
    { id: "sk-tgbot", name: "Telegram Bots", cat: "ai", pct: 90, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`, desc: "Automated Telegram bots with inline menus, broadcasts, webhooks, and database sync." },
    { id: "sk-n8n", name: "n8n Automation", cat: "ai", pct: 82, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`, desc: "Multi-service API orchestration, webhook listeners, and automated AI pipelines." },
    { id: "sk-botai", name: "AI Agents", cat: "ai", pct: 86, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M4 11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z"/></svg>`, desc: "Customer support bots, memory-enabled agents, and automated lead capture systems." },

    /* Tools & Infrastructure */
    { id: "sk-git", name: "Git & GitHub", cat: "tools", pct: 86, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 9v12"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`, desc: "Branch management, pull requests, automated CI/CD workflows, and repositories." },
    { id: "sk-firebase", name: "Firebase", cat: "tools", pct: 78, icon: `<svg class="icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`, desc: "Firestore, Authentication, Cloud Storage, Hosting, and Realtime Database rules." }
  ],

  /* ── 2. TOOLKIT GLOBE BADGES ──────────────────────────────── */
  globeSkills: [
    "HTML5", "CSS3", "JavaScript", "React", "Vite", "Tailwind CSS",
    "Three.js", "GSAP", "Lenis", "Python", "Node.js", "C++",
    "Telegram API", "n8n", "OpenAI API", "Gemini API", "AI Agents",
    "Firebase", "SQLite", "PDF.js", "Canvas API", "Git & GitHub",
    "Vercel", "REST APIs", "Webhooks", "UI/UX Design", "Figma", "Vibe Coding"
  ],

  /* ── 3. FREE AI & DEVELOPER TOOLS (FIXED StyResizer.html!) ── */
  tools: [
    {
      id: "tool-styphoto-resizer",
      title: "StyPhoto Resizer",
      category: "Media & Image Utilities",
      catKey: "media",
      isCustom: true,
      status: "live",
      statusLabel: "● Live Utility",
      badgeText: "Built by Omar",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
      description: "100% private in-browser photo tool to crop, resize to exact pixels/cm/inches, compress to a target KB, and export at 300 DPI for passports and applications.",
      techStack: ["Canvas API", "300 DPI Engine", "Client-Side", "Privacy-First"],
      openUrl: "tools/StyResizer.html",
      btnText: "Launch StyResizer →"
    },
    {
      id: "tool-result-countdown",
      title: "Result Countdown & Focus Clock",
      category: "Productivity & Timer",
      catKey: "productivity",
      isCustom: true,
      status: "live",
      statusLabel: "● Live Utility",
      badgeText: "Built by Omar",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      description: "High-precision live countdown timer and multi-interval study focus clock featuring audio alerts, calligraphy motifs, and persistent storage.",
      techStack: ["Tailwind CSS", "Web Audio API", "Local Storage", "Vanilla JS"],
      openUrl: "tools/timer.html",
      btnText: "Launch Timer →"
    },
    {
      id: "tool-plo-routine-syllabus",
      title: "PLO Life Routine & Syllabus",
      category: "Planning & Syllabus",
      catKey: "productivity",
      isCustom: true,
      status: "live",
      statusLabel: "● Live Utility",
      badgeText: "Built by Omar",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      description: "Master life routine and academic preparation syllabus hub with structured time blocks, prayer schedules, checklists, and clean print layout.",
      techStack: ["Interactive Table", "Tailwind CSS", "Print Engine", "Bilingual"],
      openUrl: "tools/pilodetailsnode.html",
      btnText: "Open Syllabus →"
    },
    {
      id: "tool-studious-ai",
      title: "Studious AI Study Tracker",
      category: "AI Utilities",
      catKey: "ai",
      isCustom: true,
      status: "live",
      statusLabel: "● Web Application",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
      description: "AI-driven study session manager with auto-generated routines, focus timer, analytics dashboard, and JSON progress backups.",
      techStack: ["React", "Firebase", "OpenAI API", "Tailwind"],
      openUrl: "https://studiousai.vercel.app/",
      btnText: "Open Studious AI →"
    },
    {
      id: "tool-elite-qr",
      title: "Elite QR Generator",
      category: "Media & Image Utilities",
      catKey: "media",
      isCustom: true,
      status: "live",
      statusLabel: "● Web + Bot Utility",
      badgeText: "Built by Omar",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3v2M14 19h2"/></svg>`,
      description: "Custom QR code studio with multiple design variations, styling presets, and instant generation directly on the web or via Telegram bot.",
      techStack: ["Web App", "Custom QR Engine", "Telegram Bot", "Multi-Style"],
      openUrl: "https://eliteqrgenerator.vercel.app/",
      btnText: "Launch QR Studio →"
    },
    {
      id: "tool-billing-gen",
      title: "Tenant Billing Generator",
      category: "Developer Tools",
      catKey: "devtools",
      isCustom: false,
      status: "live",
      statusLabel: "● Live Utility",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
      description: "Automated utility billing & electricity distribution manager with instant client-side PDF generation and multi-tenant tracking.",
      techStack: ["JavaScript", "PDF.js", "Local Storage"],
      openUrl: "projects.html",
      btnText: "View Details →"
    },
    {
      id: "tool-tg-notifier",
      title: "Telegram Alert System",
      category: "Telegram Utilities",
      catKey: "ai",
      isCustom: false,
      status: "live",
      statusLabel: "● Live Bot",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
      description: "Instant web-to-Telegram event notification system for server status, website forms, and scheduled automation updates.",
      techStack: ["Python", "Telegram API", "n8n Webhooks"],
      openUrl: "bots.html",
      btnText: "Open Bots →"
    }
  ],

  /* ── 4. FEATURED PROJECTS DATA (With Pastel Sticky Card Tones) ─ */
  projects: [
    {
      id: "proj-studious",
      screenshot: "assets/images/projects/studious-ai.webp",
      title: "Studious AI",
      category: "Web apps",
      catKey: "ai",
      tone: "tone-sage",
      badge: "AI · Study Tracker",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><polyline points="12 6 12 12 16 14"/></svg>`,
      description: "Full-stack AI-driven study tracking web app with automated routine generation, focus timer analytics, Firebase cloud sync, and instant JSON progress backups.",
      challenges: "Real-time Firebase sync alongside streaming AI responses without blocking the UI thread.",
      solutions: "Decoupled state listeners with optimistic updates so study logs feel instantaneous.",
      features: ["AI Routine Generator", "Focus Timer Analytics", "Firebase Cloud Sync", "JSON Backup Export"],
      tags: ["React", "Firebase", "OpenAI API", "Tailwind"],
      previewType: "dashboard",
      liveUrl: "https://studiousai.vercel.app/",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-elite-qr",
      screenshot: "assets/images/projects/elite-qr.webp",
      title: "Elite QR Generator",
      category: "Web tools",
      catKey: "tools",
      tone: "tone-blue",
      badge: "Web + Telegram Bot",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3v2M14 19h2"/></svg>`,
      description: "Custom QR code studio featuring multiple visual variations, styling presets, and instant export — available both as a fast web app and through an integrated Telegram bot.",
      challenges: "Keeping custom-styled QR codes crisp and reliably scannable across devices and lighting conditions.",
      solutions: "Balanced high error-correction rendering with clean style presets and Telegram bot automation.",
      features: ["Multiple Design Variations", "Custom QR Styling", "Telegram Bot Integration", "Instant Web Export"],
      tags: ["Web App", "Custom QR", "Telegram Bot", "Automation"],
      previewType: "qr",
      liveUrl: "https://eliteqrgenerator.vercel.app/",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-stymetics",
      screenshot: "assets/images/projects/stymetics.jpg",
      title: "StyMetics",
      category: "E-Commerce",
      catKey: "ecommerce",
      tone: "tone-lilac",
      badge: "Fashion Storefront",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
      description: "High-speed fashion storefront built with React, Vite, and Firebase featuring a real-time variant selector (size, color, stock), wishlist, and full admin dashboard.",
      challenges: "Handling multi-dimensional apparel variants (sizes, colors, stock limits) in real time.",
      solutions: "Engineered a centralized product variant matrix synced via Firebase Realtime listeners.",
      features: ["Variant Selection Matrix", "Wishlist & Cart", "Admin Manager", "Order History"],
      tags: ["React", "Vite", "Firebase", "Tailwind"],
      previewType: "store",
      liveUrl: "business.html",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-styresizer",
      screenshot: "assets/images/projects/styresizer.webp",
      title: "StyResizer",
      category: "Web tools",
      catKey: "tools",
      tone: "tone-sand",
      badge: "Live Utility",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
      description: "Privacy-first browser image studio. Crop, resize to exact pixels/cm/inches, compress to an exact target KB, and export print-ready 300 DPI files with zero server uploads.",
      challenges: "Hitting exact target KB sizes while preserving crisp visual quality purely in-browser.",
      solutions: "Binary-search JPEG quality compression loop powered by HTML5 Canvas API.",
      features: ["Target KB Compression", "300 DPI Export", "Exact cm/in/px Crop", "100% Client-Side"],
      tags: ["HTML5 Canvas", "Vanilla JS", "Privacy-First"],
      previewType: "resizer",
      liveUrl: "tools/StyResizer.html",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-billing",
      screenshot: "assets/images/projects/tenant-billing.jpg",
      title: "Tenant Billing",
      category: "Software",
      catKey: "tools",
      tone: "tone-blue",
      badge: "Billing Engine",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
      description: "Multi-tenant electricity distribution and billing manager with automated client-side PDF invoice generation, meter calculations, and persistent local ledgers.",
      challenges: "Exporting pixel-accurate print invoices directly from the browser without backend servers.",
      solutions: "Paired structured HTML canvas templates with PDF.js for instant one-click billing slips.",
      features: ["Multi-Tenant Ledger", "Instant PDF Export", "Auto-Save Storage", "Meter Calculator"],
      tags: ["JavaScript", "PDF.js", "Local Storage"],
      previewType: "invoice",
      liveUrl: "projects.html",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-routine",
      screenshot: "assets/images/projects/plo-routine.jpg",
      title: "PLO Routine Hub",
      category: "Web apps",
      catKey: "web",
      tone: "tone-sage",
      badge: "Live Utility",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
      description: "Mobile-first master routine and academic syllabus tracker with bilingual navigation, prayer time blocks, interactive checklists, and clean print-ready layout.",
      challenges: "Keeping complex multi-day schedules readable on narrow mobile screens.",
      solutions: "Fluid CSS clamp typography paired with mobile-first responsive grids.",
      features: ["Mobile-First Grid", "Anchor Navigation", "Dynamic Slot Highlight", "Print Ready"],
      tags: ["HTML5", "CSS3", "JavaScript"],
      previewType: "routine",
      liveUrl: "tools/pilodetailsnode.html",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    },
    {
      id: "proj-focus",
      screenshot: "assets/images/projects/focus-clock.jpg",
      title: "Focus Clock",
      category: "Web tools",
      catKey: "tools",
      tone: "tone-sand",
      badge: "Live Utility",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></svg>`,
      description: "High-precision countdown timer and distraction-free focus clock built for deep study blocks, featuring synthesized audio cues and persistent local settings.",
      challenges: "Maintaining drift-free countdown accuracy across background browser tabs.",
      solutions: "Timestamp-delta ticking synced with Web Audio API completion chimes.",
      features: ["Zero-Drift Timer", "Web Audio Alerts", "Pomodoro Blocks", "Persistent State"],
      tags: ["Vanilla JS", "Web Audio API", "Tailwind"],
      previewType: "timer",
      liveUrl: "tools/timer.html",
      codeUrl: "https://github.com/NotMrRifat",
      caseStudyUrl: "#"
    }
  ],

  /* ── 5. BOTS & AUTOMATION DATA ──────────────────────────── */
  bots: [
    {
      id: "bot-support",
      name: "Customer Support AI Bot",
      catKey: "website",
      category: "Website AI Bot",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
      description: "24/7 intelligent website assistant capable of answering user inquiries, fetching product info, and capturing leads.",
      features: ["Natural language understanding", "Bangla & English support", "CRM lead capture ready", "Real-time query logs"],
      tech: ["OpenAI GPT-4", "JavaScript", "Node.js"],
      roadmap: "Adding speech-to-text and multi-tenant portal management.",
      demoUrl: "index.html#contact",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-tg-auto",
      name: "Telegram Automation Bot",
      catKey: "telegram",
      category: "Telegram Bot",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
      description: "Automated community manager for Telegram channels and groups with scheduled broadcasts, inline menus, and anti-spam.",
      features: ["Scheduled broadcasts", "Inline menu navigation", "Anti-spam verification", "Custom commands"],
      tech: ["Python", "python-telegram-bot", "SQLite"],
      roadmap: "Multi-group analytics dashboard and payment webhook triggers.",
      demoUrl: "https://t.me/NotMrRifat",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-elite-qr",
      name: "Elite QR Generator Bot",
      catKey: "telegram",
      category: "Telegram Bot",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3v2M14 19h2"/></svg>`,
      description: "Companion Telegram bot & web studio for generating custom QR codes with multiple visual variations right inside Telegram or browser.",
      features: ["Custom QR variations", "Instant Telegram delivery", "Synced web studio", "High-contrast scannable output"],
      tech: ["Telegram Bot API", "Custom QR Engine", "Web App"],
      roadmap: "Adding branded logo overlays and batch QR export.",
      demoUrl: "https://eliteqrgenerator.vercel.app/",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-crypto-alert",
      name: "Crypto Price Alert Bot",
      catKey: "crypto",
      category: "Crypto Bot",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
      description: "Continuously tracks cryptocurrency price movements and dispatches instant threshold alerts to Telegram.",
      features: ["500+ coins tracked", "Threshold alerts", "Channel notifications", "Daily summary reports"],
      tech: ["Python", "CoinGecko API", "Telegram API"],
      roadmap: "Automated RSI and moving average alerts.",
      demoUrl: "https://t.me/NotMrRifat",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-n8n-workflow",
      name: "n8n Automation Pipeline",
      catKey: "automation",
      category: "Automation Pipeline",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
      description: "Visual automation workflow linking webhooks, database records, email alerts, and LLM processing nodes.",
      features: ["Multi-app API orchestration", "AI transformation nodes", "Auto retry handling", "Webhook listeners"],
      tech: ["n8n", "OpenAI API", "REST APIs"],
      roadmap: "Self-hosted workflow cluster with webhook security monitoring.",
      demoUrl: "index.html#contact",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-ai-assistant",
      name: "Custom Knowledge AI Agent",
      catKey: "ai",
      category: "AI Agent",
      statusClass: "soon",
      statusText: "◐ Growing",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M4 11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8z"/></svg>`,
      description: "Tailored AI agent trained on custom docs with persistent conversation memory and brand voice.",
      features: ["PDF/URL ingestion", "Persistent memory", "Brand voice control", "Web & Telegram ready"],
      tech: ["OpenAI GPT-4", "Python", "Vector DB"],
      roadmap: "Voice response mode and automatic vector sync.",
      demoUrl: "index.html#contact",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    },
    {
      id: "bot-content-gen",
      name: "AI Content Generation Bot",
      catKey: "ai",
      category: "AI Content Bot",
      statusClass: "active",
      statusText: "● Active",
      icon: `<svg class="icon-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
      description: "Automates article drafting, social post copy, product descriptions, and hashtags on demand.",
      features: ["Multi-platform copy", "SEO keywords", "Bulk generation", "Hashtag sets"],
      tech: ["GPT-4 API", "Python", "Telegram API"],
      roadmap: "Automated visual prompt pairing.",
      demoUrl: "index.html#contact",
      codeUrl: "https://github.com/NotMrRifat",
      telegramUrl: "https://t.me/NotMrRifat"
    }
  ],

  /* ── 6. BUSINESS VENTURES DATA (Mother Company + Brands) ── */
  businesses: [
    {
      id: "biz-rifat-industry",
      name: "Rifat Industry",
      category: "Parent Group · Mother Company",
      status: "Mother Company",
      statusClass: "new",
      isElite: true,
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>`,
      overview: "The parent umbrella group uniting all ventures across IT & software solutions, AI automation, e-commerce, fragrance & lifestyle, and digital media.",
      stats: [
        { label: "Role", val: "Parent Group" },
        { label: "Ventures", val: "6+" },
        { label: "HQ", val: "Tongi, BD" }
      ],
      services: ["TechyTuki", "Ruh-e-Khushbu", "Elite ProGen", "StyMetics"],
      contactUrl: "contact.html"
    },
    {
      id: "biz-techytuki",
      name: "TechyTuki",
      category: "All-in-One IT & Tech Company",
      status: "Active Company",
      statusClass: "active",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      overview: "All-in-one IT & software solution company hosting commercial and free apps, websites, SaaS platforms, automation tools, and developer utilities.",
      stats: [
        { label: "Type", val: "IT & SaaS" },
        { label: "Website", val: "techytuki.com" },
        { label: "Model", val: "Free + Pro" }
      ],
      services: ["Web Apps & SaaS", "Software Solutions", "Free Utilities", "AI Automation"],
      contactUrl: "https://techytuki.com/"
    },
    {
      id: "biz-ruh-e-khushbu",
      name: "Ruh-e-Khushbu",
      category: "Attar & Sunnah Lifestyle",
      status: "Active Brand",
      statusClass: "active",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
      overview: "A curated fragrance and lifestyle brand specializing in pure attar, luxury perfume oils, and authentic Sunnah lifestyle essentials.",
      stats: [
        { label: "Focus", val: "Attar & Perfume" },
        { label: "Website", val: "ruhekhushbu.com" },
        { label: "Line", val: "Sunnah Care" }
      ],
      services: ["Pure Attar", "Perfume Oils", "Sunnah Essentials", "Gift Boxes"],
      contactUrl: "https://ruhekhushbu.com/"
    },
    {
      id: "biz-elite-progen",
      name: "Elite ProGen",
      category: "AI Automation Agency",
      status: "Flagship Agency",
      statusClass: "new",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      overview: "Primary agency under Rifat Industry delivering custom AI solutions, high-converting web apps, automated Telegram bots, and n8n workflows.",
      stats: [
        { label: "Focus", val: "AI & Full-Stack" },
        { label: "Quality", val: "Editorial" },
        { label: "Founded", val: "2026" }
      ],
      services: ["Interactive Web Apps", "Telegram & AI Bots", "n8n Automation", "UI/UX Design"],
      contactUrl: "mailto:md.rifat@myself.com?subject=Elite ProGen Inquiry"
    },
    {
      id: "biz-stymetics",
      name: "StyMetics Shop",
      category: "Fashion E-Commerce",
      status: "Active Brand",
      statusClass: "active",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
      overview: "Modern fashion e-commerce storefront engineered with React, Vite, and Firebase with real-time variant selection and Facebook presence.",
      stats: [
        { label: "Catalog", val: "50+" },
        { label: "Stack", val: "React/Vite" },
        { label: "Page", val: "@StyMetics" }
      ],
      services: ["Fashion Retail", "Variant Matrix", "Order Tracking"],
      contactUrl: "contact.html"
    },
    {
      id: "biz-stytronics",
      name: "StyTronics",
      category: "Electronics & Gadgets",
      status: "Facebook Brand",
      statusClass: "growing",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>`,
      overview: "Tech gadgets and smart electronics venture operating via social commerce (@StyTronics on Facebook).",
      stats: [
        { label: "Channel", val: "Facebook" },
        { label: "Niche", val: "Gadgets" },
        { label: "Group", val: "Rifat Ind." }
      ],
      services: ["Smart Gadgets", "Tech Accessories", "Social Commerce"],
      contactUrl: "contact.html"
    },
    {
      id: "biz-cybervision",
      name: "CyberVision Media",
      category: "EdTech & Media",
      status: "Growing Channel",
      statusClass: "growing",
      icon: `<svg class="icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
      overview: "Educational content, AI tool breakdowns, and programming tutorials for developers across Bangladesh.",
      stats: [
        { label: "Followers", val: "5K+" },
        { label: "Views", val: "100K+" },
        { label: "Niche", val: "Tech Ed" }
      ],
      services: ["Video Tutorials", "AI Breakdowns", "Dev Guidance"],
      contactUrl: "contact.html"
    }
  ],

  /* ── 7. INTERACTIVE TERMINAL KNOWLEDGE BASE ──────────────── */
  terminalTools: [
    {
      id: "styresizer",
      name: "StyResizer",
      summary: "100% private in-browser photo tool that crops, resizes to exact pixels/cm/inches, compresses to a target KB, and exports 300 DPI images for passports and applications.",
      stack: "HTML5 Canvas · Vanilla JS · Privacy-First",
      url: "tools/StyResizer.html"
    },
    {
      id: "eliteqr",
      name: "Elite QR Generator",
      summary: "Custom QR code studio with multiple style variations — available directly on the web or via a companion Telegram bot.",
      stack: "Web App · Custom QR Engine · Telegram Bot",
      url: "https://eliteqrgenerator.vercel.app/"
    },
    {
      id: "timer",
      name: "Focus Clock",
      summary: "Zero-drift study focus clock and countdown timer with synthesized Web Audio API alerts and persistent local settings.",
      stack: "Tailwind CSS · Web Audio API · Local Storage",
      url: "tools/timer.html"
    },
    {
      id: "routine",
      name: "PLO Routine",
      summary: "Master daily routine and exam syllabus hub featuring prayer time blocks, interactive checklists, and clean print view.",
      stack: "Interactive Grid · Print Engine · Bilingual",
      url: "tools/pilodetailsnode.html"
    },
    {
      id: "telegram",
      name: "Telegram Bots",
      summary: "Custom Python Telegram bots for channel automation, crypto price alerts, anti-spam verification, and instant web-to-Telegram notifications.",
      stack: "Python · python-telegram-bot · n8n · SQLite",
      url: "bots.html"
    },
    {
      id: "n8n",
      name: "n8n Pipelines",
      summary: "Automated multi-service workflows connecting webhooks, databases, email alerts, and LLM nodes with error retry logic.",
      stack: "n8n · OpenAI / Gemini API · REST Webhooks",
      url: "bots.html"
    }
  ]
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
