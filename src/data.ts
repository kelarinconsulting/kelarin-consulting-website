export const WHATSAPP_NUMBER = "6281278990146"; // Replace with the official WhatsApp number (digits only).
export const BRAND = {
  name: "KELARIN CONSULTING",
  descriptor: "Digital Systems · Web Engineering · Academic Technology",
  email: "kelarinconsulting@gmail.com",
  availability: "ACCEPTING Q4 / 2026 CLIENT & ACADEMIC SLOTS",
};
export type Service = {
  id: string;
  track: "Business" | "Student";
  category: string;
  title: string;
  range: string;
  min: number;
  max: number;
  base: number;
  description: string;
  features: string[];
  stack: string;
  timeline: number;
  tag: string;
};
export const SERVICES: Service[] = [
  {
    id: "landing",
    track: "Business",
    category: "Websites",
    title: "Basic Package — Conversion Landing Page",
    range: "Rp850.000 – Rp1.400.000",
    min: 850000,
    max: 1400000,
    base: 850000,
    description:
      "A focused single-page experience built to turn campaign traffic into meaningful enquiries.",
    features: [
      "Responsive desktop and mobile layout",
      "Direct WhatsApp calls to action",
      "Embedded Google Maps and contact form",
      "Pure frontend architecture; fast static deployment",
    ],
    stack: "Pure Frontend",
    timeline: 7,
    tag: "01 / ESSENTIAL",
  },
  {
    id: "profile",
    track: "Business",
    category: "Websites",
    title: "Standard Package — Multi-Page Company Profile",
    range: "Rp1.300.000 – Rp2.000.000",
    min: 1300000,
    max: 2000000,
    base: 1300000,
    description:
      "A complete digital home for organizations that need a clear, credible online presence.",
    features: [
      "Home, About, Services, Gallery and Contact",
      "On-page SEO and OpenGraph metadata",
      "Social media integration",
      "One lightweight CRUD module for articles or gallery",
    ],
    stack: "React / Static + Lightweight CMS",
    timeline: 14,
    tag: "02 / GROWTH",
  },
  {
    id: "catalog",
    track: "Business",
    category: "Websites",
    title: "Pro Package — Custom Profile & Digital Catalog",
    range: "Rp2.200.000 – Rp3.500.000",
    min: 2200000,
    max: 3500000,
    base: 2200000,
    description:
      "Bespoke art direction with a self-managed content and product showcase.",
    features: [
      "Custom UI/UX art direction and refined motion",
      "Admin CMS with complete content CRUD",
      "Digital product or service catalog",
      "Testimonials and WhatsApp enquiry mode; no automated payment gateway",
    ],
    stack: "React + Supabase / PostgreSQL",
    timeline: 21,
    tag: "03 / SIGNATURE",
  },
  {
    id: "starter-app",
    track: "Business",
    category: "Applications",
    title: "Starter Web App — Core CRUD System",
    range: "Rp1.800.000 – Rp3.500.000",
    min: 1800000,
    max: 3500000,
    base: 1800000,
    description:
      "A practical operational application with authentication, structured data and reporting.",
    features: [
      "Secure login and registration; up to 2 roles",
      "2–4 core CRUD modules",
      "Live search and multi-criteria filtering",
      "Excel (.xlsx) and PDF report export; WhatsApp transaction confirmation",
    ],
    stack: "Node.js / Go + PostgreSQL",
    timeline: 21,
    tag: "04 / OPERATIONS",
  },
  {
    id: "business-app",
    track: "Business",
    category: "Applications",
    title: "Business Web App — E-Commerce / POS / Booking System",
    range: "Rp4.000.000 – Rp8.000.000",
    min: 4000000,
    max: 8000000,
    base: 4000000,
    description:
      "Connected business workflows with role-based access and selected third-party integrations.",
    features: [
      "Granular multi-role access control",
      "Relational CRUD, stock deduction and inventory logs",
      "Revenue and gross profit calculations",
      "Select 1–2 integrations: Midtrans/Xendit, RajaOngkir or WhatsApp Gateway",
    ],
    stack: "Node.js / Go + PostgreSQL + APIs",
    timeline: 35,
    tag: "05 / INTEGRATED",
  },
  {
    id: "enterprise",
    track: "Business",
    category: "Applications",
    title: "Enterprise / Custom System — Mini-ERP / SaaS / AI Integration",
    range: "Rp8.500.000 – Rp15.000.000++",
    min: 8500000,
    max: 15000000,
    base: 8500000,
    description:
      "End-to-end business workflows designed around complex operations and measurable outcomes.",
    features: [
      "Multi-branch, mini-ERP, marketplace or AI/RAG workflows",
      "8+ complex CRUD modules",
      "Executive analytics dashboards and interactive charts",
      "Multi-API orchestration, background cronjobs and technical documentation",
    ],
    stack: "Go / Node.js + PostgreSQL + Redis",
    timeline: 60,
    tag: "06 / BESPOKE",
  },
  {
    id: "student-static",
    track: "Student",
    category: "Academic",
    title: "Static Website (Frontend Only)",
    range: "Rp50.000 – Rp200.000",
    min: 50000,
    max: 200000,
    base: 75000,
    description:
      "A clean frontend implementation aligned with university rubric criteria.",
    features: [
      "HTML/CSS/JS or React + Tailwind",
      "Responsive layout and clean source structure",
      "Project walkthrough for grading readiness",
    ],
    stack: "HTML / CSS / JS or React",
    timeline: 3,
    tag: "A / FRONTEND",
  },
  {
    id: "student-fullstack",
    track: "Student",
    category: "Academic",
    title: "Fullstack Web Application",
    range: "Rp250.000 – Rp1.000.000",
    min: 250000,
    max: 1000000,
    base: 350000,
    description:
      "A complete academic application with a local demo setup for assessment.",
    features: [
      "Frontend, backend and relational database",
      "Authentication and CRUD operations",
      "React/Node.js/Go/PHP + PostgreSQL/MySQL",
      "Local setup guide for live grading demos",
    ],
    stack: "React + Node.js / Go / PHP + SQL",
    timeline: 7,
    tag: "B / FULLSTACK",
  },
  {
    id: "student-artifacts",
    track: "Student",
    category: "Academic",
    title: "Academic Deliverables & System Artifacts",
    range: "Rp100.000 – Rp500.000",
    min: 100000,
    max: 500000,
    base: 150000,
    description:
      "Structured technical and visual artifacts for academic submissions.",
    features: [
      "Executive pitch decks and infographics",
      "Academic papers (Makalah)",
      "UML, ERD and system architecture diagrams",
      "SRS/SDLC documentation and Figma UI/UX mockups",
    ],
    stack: "Figma · Office · UML Tooling",
    timeline: 4,
    tag: "C / DOCUMENTATION",
  },
];
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  role?: string;
  codeTag?: string;
  statusBadge?: string;
  previewLabel?: string;
  image?: string; // <-- Tambahkan properti ini
  stack: string[];
  highlights: string[];
  demoUrl?: string;
  repoUrl: string;
};
export const LIVE_PROJECTS: Project[] = [
  {
    id: "mahligai",
    title: "Mahligai WO Catalog",
    subtitle: "Wedding organizer catalog and enquiry experience.",
    stack: ["React.js", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://kelarinconsulting.github.io/mahligai-wo-catalog/",
    repoUrl: "https://github.com/kelarinconsulting/mahligai-wo-catalog",
    highlights: [
      "Responsive catalog architecture",
      "Service discovery and clear enquiry paths",
      "Reusable component system",
      "Production deployment via GitHub Pages",
    ],
  },
  {
    id: "kopi",
    title: "Kopi Teras Rukun",
    subtitle: "Neighborhood coffee shop and local kitchen website.",
    stack: ["React.js", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://kelarinconsulting.github.io/kopi-teras-rukun/",
    repoUrl: "https://github.com/kelarinconsulting/kopi-teras-rukun",
    highlights: [
      "Warm local brand direction",
      "Menu and business information hierarchy",
      "Mobile-first browsing experience",
      "Static production deployment",
    ],
  },
];
export const REPO_ONLY_PROJECTS: Project[] = [
  {
    id: "laporruta",
    title: "LaporRuta — Public Infrastructure Reporting Platform",
    subtitle: "ITechnoCup 2026",
    stack: ["React", "TypeScript", "API", "Database"],
    repoUrl: "https://github.com/luthfi-indrawan/laporruta-itechnocup2026",
    codeTag: "{ LAPORRUTA }",
    image: "projects/laporruta.jpg",
    statusBadge: "COMPETITION BUILD",
    role: "Fullstack Developer & System Architect",
    previewLabel: "CIVIC REPORTING / SYSTEM OVERVIEW",
    highlights: [
      "Designed the end-to-end reporting workflow for public infrastructure issues.",
      "Structured application boundaries across interface, API and persistence layers.",
      "Built clear status visibility to support report follow-up and accountability.",
      "Focused on maintainable architecture and a straightforward citizen-facing experience.",
    ],
  },
  {
    id: "ojlite",
    title: "Online Judge Lite — Automated Code Evaluation Platform",
    subtitle: "FRONTEND + API",
    stack: ["React", "REST API", "Code Evaluation"],
    repoUrl: "https://github.com/luthfi-indrawan/online-judge-lite",
    codeTag: "{ OJ LITE }",
    image: "projects/online-judge-lite.jpg",
    statusBadge: "ENGINEERING ARCHIVE",
    role: "Frontend & Integration Engineer",
    previewLabel: "CODE SUBMISSION / EVALUATION FLOW",
    highlights: [
      "Implemented the frontend experience for programming problem workflows.",
      "Integrated interface states with backend evaluation endpoints.",
      "Presented submission feedback and evaluation status clearly.",
      "Kept the user journey focused on problem solving and iteration.",
    ],
  },
  {
    id: "sungclip",
    title: "SungClip — AI Short Video Clip Generator",
    subtitle: "CLI & RENDERER",
    stack: ["Python", "CLI", "Media Processing"],
    repoUrl: "https://github.com/luthfi-indrawan/SungClip",
    codeTag: "{ SUNGCLIP }",
    image: "projects/sungclip.jpg",
    statusBadge: "AI / MEDIA TOOLING",
    role: "Creator & Software Engineer",
    previewLabel: "AI MEDIA PIPELINE / RENDERER",
    highlights: [
      "Created a command-line workflow for short-form video generation.",
      "Connected media preparation and rendering steps into a repeatable pipeline.",
      "Designed the tool around configurable inputs and predictable outputs.",
      "Explored practical automation for content repurposing workflows.",
    ],
  },
  {
    id: "sipresi",
    title: "SIPRESI — Student Merit & Demerit Point Management System",
    subtitle: "GO + REDIS PUB/SUB",
    stack: ["Go", "Redis", "REST API"],
    repoUrl: "https://github.com/codespacedev4/SIPRESI-Services",
    codeTag: "{ SIPRESI }",
    image: "projects/sipresi.jpg",
    statusBadge: "BACKEND SYSTEM",
    role: "Backend Engineer & System Architect",
    previewLabel: "STUDENT POINTS / EVENT STREAM",
    highlights: [
      "Developed backend service foundations for student point management.",
      "Used Go service patterns to organize domain and API responsibilities.",
      "Applied Redis Pub/Sub for event-oriented communication.",
      "Prioritized clear service boundaries and operational consistency.",
    ],
  },
  {
    id: "sipala",
    title: "SIPALA — Equipment Lending & Inventory Information System",
    subtitle: "40+ REST ENDPOINTS",
    stack: ["Go", "REST API", "SQL"],
    repoUrl: "https://github.com/lttpiii/services-sipala",
    codeTag: "{ SIPALA }",
    image: "projects/sipala.jpg",
    statusBadge: "INFORMATION SYSTEM",
    role: "Backend Engineer",
    previewLabel: "EQUIPMENT LENDING / INVENTORY",
    highlights: [
      "Built backend capabilities for equipment lending and inventory workflows.",
      "Organized a broad REST API surface spanning core system operations.",
      "Supported traceable lending, return and inventory data flows.",
      "Focused on consistent API behavior and maintainable backend structure.",
    ],
  },
];
export const ADDONS = [
  { id: "domain", label: "Custom domain .com / .id setup", price: 200000 },
  {
    id: "payment",
    label: "Automated payment gateway — Midtrans / Xendit",
    price: 750000,
  },
  { id: "shipping", label: "Shipping rate API — RajaOngkir", price: 450000 },
  { id: "wa", label: "Automated WhatsApp Gateway notification", price: 500000 },
  { id: "ai", label: "AI chatbot / document Q&A integration", price: 1500000 },
  {
    id: "docs",
    label: "Source walkthrough & technical documentation PDF",
    price: 250000,
    studentPrice: 50000,
  },
];
export const formatIDR = (n: number) =>
  "Rp" + Math.round(n).toLocaleString("id-ID");
