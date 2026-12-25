export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: "Live Web" | "Fullstack App" | "Data & AI" | "Academic / Platform";
  status: "Live" | "Shipped" | "In Development";
  year: string;
  client: string;
  role: string;
  summaryEn: string;
  summaryId: string;
  challengeEn: string;
  solutionEn: string;
  demoUrl?: string;
  repoUrl: string;
  image?: string;
  codeTag?: string;
  statusBadge?: string;
  previewLabel?: string;
  beforeMetrics: { label: string; value: string; pct: number }[];
  afterMetrics: { label: string; value: string; pct: number }[];
  outcomes: { value: number; suffix: string; label: string }[];
  tech: string[];
  accent: "cyan" | "coral";
  previewTheme: { bg: string; bar: string; blockA: string; blockB: string };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "mahligai-wo",
    slug: "mahligai-wo-catalog",
    title: "Mahligai WO Catalog",
    category: "Live Web",
    status: "Live",
    year: "2026",
    client: "Mahligai Wedding Organizer",
    role: "UI/UX Design & Frontend Engineering",
    summaryEn:
      "Wedding organizer catalog and enquiry experience helping couples compare wedding packages and book directly via WhatsApp.",
    summaryId:
      "Katalog digital wedding organizer dan alur konsultasi paket yang membantu calon pengantin membandingkan paket pernikahan dan booking lewat WhatsApp.",
    challengeEn:
      "Prospective clients previously asked repetitive pricing questions through scattered Instagram DMs and static PDF brochures that loaded poorly on phones.",
    solutionEn:
      "Built a fast, mobile-first React + TypeScript + Tailwind catalog deployed on GitHub Pages with clear service discovery and enquiry paths.",
    demoUrl: "https://kelarinconsulting.github.io/mahligai-wo-catalog/",
    repoUrl: "https://github.com/kelarinconsulting/mahligai-wo-catalog",
    beforeMetrics: [
      { label: "Catalog Load Time (Mobile)", value: "6.8s PDF", pct: 28 },
      { label: "Inquiry Clarity Score", value: "Low / Repetitive", pct: 32 },
      { label: "Mobile Usability", value: "Pinch-to-zoom", pct: 38 },
    ],
    afterMetrics: [
      { label: "Catalog Load Time (Mobile)", value: "1.1s Web", pct: 92 },
      { label: "Inquiry Clarity Score", value: "Package Pre-filled", pct: 90 },
      { label: "Mobile Usability", value: "Native Responsive", pct: 96 },
    ],
    outcomes: [
      { value: 84, suffix: "%", label: "Faster Catalog Access" },
      { value: 3, suffix: "x", label: "Clearer Lead Briefs" },
      { value: 96, suffix: "", label: "Performance Score" },
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    accent: "coral",
    previewTheme: {
      bg: "#1D1A18",
      bar: "#EF8263",
      blockA: "#2B2522",
      blockB: "#CFCFCF",
    },
  },
  {
    id: "kopi-teras-rukun",
    slug: "kopi-teras-rukun",
    title: "Kopi Teras Rukun",
    category: "Live Web",
    status: "Live",
    year: "2026",
    client: "Kopi Teras Rukun",
    role: "Web Design & Full Deployment",
    summaryEn:
      "Neighborhood coffee shop and local kitchen website featuring menu hierarchy, brand story, and mobile-first browsing.",
    summaryId:
      "Website kedai kopi dan dapur lokal dengan hierarki menu, informasi bisnis, dan pengalaman browsing mobile-first.",
    challengeEn:
      "Customers could only find the cafe menu via outdated story highlights and struggled to locate opening hours and exact directions.",
    solutionEn:
      "Designed a static React + TypeScript + Tailwind production site deployed on GitHub Pages with clear menu and business information.",
    demoUrl: "https://kelarinconsulting.github.io/kopi-teras-rukun/",
    repoUrl: "https://github.com/kelarinconsulting/kopi-teras-rukun",
    beforeMetrics: [
      { label: "Menu Discovery", value: "IG Highlights Only", pct: 30 },
      { label: "Search Visibility", value: "Unindexed", pct: 18 },
      { label: "Order Friction", value: "Manual Chat", pct: 40 },
    ],
    afterMetrics: [
      { label: "Menu Discovery", value: "Categorized Web", pct: 94 },
      { label: "Search Visibility", value: "Indexed + Schema", pct: 86 },
      { label: "Order Friction", value: "1-Tap Link", pct: 89 },
    ],
    outcomes: [
      { value: 94, suffix: "%", label: "Menu Clarity" },
      { value: 1.2, suffix: "s", label: "First Paint" },
      { value: 100, suffix: "%", label: "Mobile Fit" },
    ],
    tech: ["React.js", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    accent: "cyan",
    previewTheme: {
      bg: "#181E24",
      bar: "#4ED5F0",
      blockA: "#232B34",
      blockB: "#D8D4CE",
    },
  },
  {
    id: "laporruta",
    slug: "laporruta-reporting",
    title: "LaporRuta - Public Infrastructure Reporting Platform",
    category: "Fullstack App",
    status: "Shipped",
    year: "2026",
    client: "ITechnoCup 2026",
    role: "Fullstack Developer & System Architect",
    summaryEn:
      "End-to-end reporting workflow for public infrastructure issues with clear status visibility and accountability.",
    summaryId:
      "Platform pelaporan infrastruktur publik (ITechnoCup 2026) dengan batas arsitektur antarmuka, API, dan persistensi.",
    challengeEn:
      "Unstructured citizen reports caused lost follow-ups, duplicated tickets, and zero accountability on resolution times.",
    solutionEn:
      "Structured application boundaries across interface, API, and database layers with clear status visibility.",
    repoUrl: "https://github.com/luthfi-indrawan/laporruta-itechnocup2026",
    image: "projects/laporruta.jpg",
    codeTag: "{ LAPORRUTA }",
    statusBadge: "COMPETITION BUILD",
    previewLabel: "CIVIC REPORTING / SYSTEM OVERVIEW",
    beforeMetrics: [
      { label: "Ticket Tracking", value: "Chat Scrollback", pct: 24 },
      { label: "Resolution Logging", value: "No History", pct: 20 },
    ],
    afterMetrics: [
      { label: "Ticket Tracking", value: "Status Pipeline", pct: 91 },
      { label: "Resolution Logging", value: "Indexed DB", pct: 93 },
    ],
    outcomes: [
      { value: 4, suffix: "", label: "Triage Stages" },
      { value: 2, suffix: "x", label: "Faster Dispatch" },
    ],
    tech: ["React", "TypeScript", "API", "Database"],
    accent: "cyan",
    previewTheme: {
      bg: "#171C23",
      bar: "#4ED5F0",
      blockA: "#222A35",
      blockB: "#9BA4B5",
    },
  },
  {
    id: "ojlite",
    slug: "online-judge-lite",
    title: "Online Judge Lite - Automated Code Evaluation Platform",
    category: "Academic / Platform",
    status: "Shipped",
    year: "2026",
    client: "Engineering Archive",
    role: "Frontend & Integration Engineer",
    summaryEn:
      "Frontend experience and API integration for programming problem workflows and submission feedback.",
    summaryId:
      "Antarmuka dan integrasi API untuk alur pengerjaan soal pemrograman serta status evaluasi submisi.",
    challengeEn:
      "Students and reviewers needed clear submission states and feedback loops during iterative coding workflows.",
    solutionEn:
      "Integrated React interface states directly with backend evaluation endpoints.",
    repoUrl: "https://github.com/luthfi-indrawan/online-judge-lite",
    image: "projects/online-judge-lite.jpg",
    codeTag: "{ OJ LITE }",
    statusBadge: "ENGINEERING ARCHIVE",
    previewLabel: "CODE SUBMISSION / EVALUATION FLOW",
    beforeMetrics: [
      { label: "Feedback Loop", value: "Manual Check", pct: 25 },
      { label: "State Clarity", value: "Fragmented", pct: 30 },
    ],
    afterMetrics: [
      { label: "Feedback Loop", value: "API Verdict", pct: 92 },
      { label: "State Clarity", value: "Unified UI", pct: 94 },
    ],
    outcomes: [
      { value: 100, suffix: "%", label: "API-Driven States" },
      { value: 1, suffix: "x", label: "Unified Flow" },
    ],
    tech: ["React", "REST API", "Code Evaluation"],
    accent: "coral",
    previewTheme: {
      bg: "#151921",
      bar: "#EF8263",
      blockA: "#232936",
      blockB: "#4ED5F0",
    },
  },
  {
    id: "sungclip",
    slug: "sungclip-ai-video",
    title: "SungClip - AI Short Video Clip Generator",
    category: "Data & AI",
    status: "Shipped",
    year: "2026",
    client: "AI / Media Tooling",
    role: "Creator & Software Engineer",
    summaryEn:
      "Command-line workflow and renderer for repeatable short-form video generation.",
    summaryId:
      "Pipeline CLI dan renderer untuk otomasi pembuatan klip video pendek dengan output yang dapat diprediksi.",
    challengeEn:
      "Manual clip preparation and rendering slowed down content repurposing workflows.",
    solutionEn:
      "Connected media preparation and rendering steps into a configurable Python CLI pipeline.",
    repoUrl: "https://github.com/luthfi-indrawan/SungClip",
    image: "projects/sungclip.jpg",
    codeTag: "{ SUNGCLIP }",
    statusBadge: "AI / MEDIA TOOLING",
    previewLabel: "AI MEDIA PIPELINE / RENDERER",
    beforeMetrics: [
      { label: "Render Pipeline", value: "Manual Steps", pct: 25 },
      { label: "Repeatability", value: "Ad-hoc", pct: 30 },
    ],
    afterMetrics: [
      { label: "Render Pipeline", value: "CLI Automated", pct: 90 },
      { label: "Repeatability", value: "Config-Driven", pct: 92 },
    ],
    outcomes: [
      { value: 1, suffix: " CLI", label: "Repeatable Flow" },
      { value: 100, suffix: "%", label: "Configurable Output" },
    ],
    tech: ["Python", "CLI", "Media Processing"],
    accent: "cyan",
    previewTheme: {
      bg: "#141B26",
      bar: "#4ED5F0",
      blockA: "#1E293B",
      blockB: "#EF8263",
    },
  },
  {
    id: "sipresi",
    slug: "sipresi-services",
    title: "SIPRESI - Student Merit & Demerit Point Management System",
    category: "Fullstack App",
    status: "Shipped",
    year: "2026",
    client: "Backend System",
    role: "Backend Engineer & System Architect",
    summaryEn:
      "Go backend service with Redis Pub/Sub for event-driven student merit and demerit point management.",
    summaryId:
      "Layanan backend Go dengan Redis Pub/Sub untuk pengelolaan poin prestasi dan pelanggaran siswa.",
    challengeEn:
      "Required clear service boundaries and operational consistency across event-driven modules.",
    solutionEn:
      "Used Go service patterns and Redis Pub/Sub for decoupled domain and API communication.",
    repoUrl: "https://github.com/codespacedev4/SIPRESI-Services",
    image: "projects/sipresi.jpg",
    codeTag: "{ SIPRESI }",
    statusBadge: "BACKEND SYSTEM",
    previewLabel: "STUDENT POINTS / EVENT STREAM",
    beforeMetrics: [
      { label: "Event Sync", value: "Coupled Calls", pct: 30 },
      { label: "Audit Trace", value: "Partial", pct: 35 },
    ],
    afterMetrics: [
      { label: "Event Sync", value: "Redis Pub/Sub", pct: 93 },
      { label: "Audit Trace", value: "Structured API", pct: 95 },
    ],
    outcomes: [
      { value: 2, suffix: "x", label: "Decoupled Events" },
      { value: 100, suffix: "%", label: "Service Isolation" },
    ],
    tech: ["Go", "Redis", "REST API"],
    accent: "coral",
    previewTheme: {
      bg: "#1B1D24",
      bar: "#EF8263",
      blockA: "#2A2D38",
      blockB: "#4ED5F0",
    },
  },
  {
    id: "sipala",
    slug: "sipala-services",
    title: "SIPALA - Equipment Lending & Inventory Information System",
    category: "Fullstack App",
    status: "Shipped",
    year: "2026",
    client: "Information System",
    role: "Backend Engineer",
    summaryEn:
      "Go + SQL backend with 40+ REST endpoints for traceable equipment lending, returns, and inventory.",
    summaryId:
      "Backend Go + SQL dengan 40+ endpoint REST untuk alur peminjaman, pengembalian, dan inventaris alat.",
    challengeEn:
      "Tracking lending, returns, and stock balances across broad operational workflows.",
    solutionEn:
      "Organized a 40+ REST endpoint surface with consistent API behavior and SQL persistence.",
    repoUrl: "https://github.com/lttpiii/services-sipala",
    image: "projects/sipala.jpg",
    codeTag: "{ SIPALA }",
    statusBadge: "INFORMATION SYSTEM",
    previewLabel: "EQUIPMENT LENDING / INVENTORY",
    beforeMetrics: [
      { label: "Stock Traceability", value: "Manual Log", pct: 28 },
      { label: "API Coverage", value: "Limited", pct: 32 },
    ],
    afterMetrics: [
      { label: "Stock Traceability", value: "SQL Audited", pct: 94 },
      { label: "API Coverage", value: "40+ Endpoints", pct: 96 },
    ],
    outcomes: [
      { value: 40, suffix: "+", label: "REST Endpoints" },
      { value: 100, suffix: "%", label: "Lending Trace" },
    ],
    tech: ["Go", "REST API", "SQL"],
    accent: "cyan",
    previewTheme: {
      bg: "#171C23",
      bar: "#4ED5F0",
      blockA: "#222A35",
      blockB: "#EF8263",
    },
  },
];
