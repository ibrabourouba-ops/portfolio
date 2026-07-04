export const PROJECT_CATEGORIES = ["All", "Web App", "Mobile", "AI", "Open Source"];

export const PROJECTS = [
  {
    id: "proj-1",
    title: "Nimbus — Team Analytics Dashboard",
    category: "Web App",
    description:
      "A real-time analytics dashboard for product teams, with customizable widgets and role-based access.",
    features: [
      "Real-time data sync with WebSockets",
      "Drag-and-drop dashboard builder",
      "Role-based access control",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["Full-stack", "Dashboard"],
  },
  {
    id: "proj-2",
    title: "Fable — AI Writing Companion",
    category: "AI",
    description:
      "An AI-assisted long-form writing tool with tone control, outline generation, and version history.",
    features: ["Streaming AI completions", "Version diffing", "Custom style presets"],
    tech: ["Next.js", "OpenAI API", "Prisma", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["AI", "SaaS"],
  },
  {
    id: "proj-3",
    title: "Transit — Ride-share Mobile App",
    category: "Mobile",
    description:
      "Cross-platform ride-share client with live map tracking and offline-first architecture.",
    features: ["Live driver tracking", "Offline caching", "Push notifications"],
    tech: ["React Native", "Expo", "Mapbox", "Firebase"],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["Mobile", "Maps"],
  },
  {
    id: "proj-4",
    title: "Formkit-lite",
    category: "Open Source",
    description:
      "A 3kb headless form-validation library with a Zod-compatible schema adapter.",
    features: ["Zero dependencies", "Zod adapter", "Tree-shakeable"],
    tech: ["TypeScript", "Vitest", "Rollup"],
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["Library", "DX"],
  },
  {
    id: "proj-5",
    title: "Ledger — Personal Finance Tracker",
    category: "Web App",
    description:
      "A privacy-first budgeting app that categorizes spending automatically and forecasts cash flow.",
    features: ["Bank statement import", "Auto-categorization", "Cash-flow forecasts"],
    tech: ["React", "Node.js", "MongoDB", "Chart.js"],
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["Fintech", "Full-stack"],
  },
  {
    id: "proj-6",
    title: "Aria — Voice-controlled Docs",
    category: "AI",
    description:
      "Voice-to-structured-document editor for note-taking, powered by speech recognition and LLM formatting.",
    features: ["Live transcription", "Auto formatting", "Multi-language support"],
    tech: ["React", "Whisper API", "Node.js"],
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1200&auto=format&fit=crop",
    github: "https://github.com/ibrabourouba-ops",
    demo: "#",
    tags: ["AI", "Productivity"],
  },
];
