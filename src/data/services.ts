export type ServiceCategoryId = "static" | "fullstack" | "student";

export interface ServiceTier {
  id: string;
  name: string;
  priceLabel: string;
  priceMin: number;
  estimatedDays: number;
  featured?: boolean;
  summaryEn: string;
  summaryId: string;
  benefitsEn: string[];
  benefitsId: string[];
  deliverables: string[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  labelEn: string;
  labelId: string;
  headlineEn: string;
  headlineId: string;
  descEn: string;
  descId: string;
  tiers: ServiceTier[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "static",
    labelEn: "Static & Company Profile",
    labelId: "Web Statis & Company Profile",
    headlineEn: "High-trust web presence built to convert visitors into leads.",
    headlineId:
      "Website profesional berkepercayaan tinggi untuk mengubah pengunjung menjadi prospek.",
    descEn:
      "Ideal for SMEs, wedding organizers, cafes, clinics, and personal brands needing fast load speeds, sharp editorial UI, SEO foundations, and direct WhatsApp funnels.",
    descId:
      "Cocok untuk UMKM, wedding organizer, kafe, klinik, dan personal brand yang membutuhkan performa cepat, desain rapi, fondasi SEO, serta jalur konversi WhatsApp.",
    tiers: [
      {
        id: "static-basic",
        name: "Basic Package - Conversion Landing Page",
        priceLabel: "Rp850.000 – Rp1.400.000",
        priceMin: 850000,
        estimatedDays: 7,
        summaryEn:
          "A focused single-page experience built to turn campaign traffic into meaningful enquiries.",
        summaryId:
          "Landing page terfokus untuk mengubah trafik kampanye menjadi prospek yang relevan.",
        benefitsEn: [
          "Responsive desktop and mobile layout",
          "Direct WhatsApp calls to action",
          "Embedded Google Maps and contact form",
          "Pure frontend architecture; fast static deployment",
        ],
        benefitsId: [
          "Tampilan responsif desktop dan mobile",
          "Tombol konversi WhatsApp langsung",
          "Embed Google Maps dan form kontak",
          "Arsitektur frontend murni; deployment statis cepat",
        ],
        deliverables: [
          "Pure Frontend",
          "Responsive UI",
          "WhatsApp CTA",
          "Google Maps",
        ],
      },
      {
        id: "static-standard",
        name: "Standard Package - Multi-Page Company Profile",
        priceLabel: "Rp1.300.000 – Rp2.000.000",
        priceMin: 1300000,
        estimatedDays: 14,
        featured: true,
        summaryEn:
          "A complete digital home for organizations that need a clear, credible online presence.",
        summaryId:
          "Company profile multi-halaman lengkap dengan identitas yang jelas dan kredibel.",
        benefitsEn: [
          "Home, About, Services, Gallery and Contact",
          "On-page SEO and OpenGraph metadata",
          "Social media integration",
          "One lightweight CRUD module for articles or gallery",
        ],
        benefitsId: [
          "Halaman Home, About, Services, Gallery, dan Contact",
          "Metadata SEO on-page dan OpenGraph",
          "Integrasi media sosial",
          "Satu modul CRUD ringan untuk artikel atau galeri",
        ],
        deliverables: [
          "Multi-Page UI",
          "SEO & OpenGraph",
          "Social Links",
          "Lightweight CRUD",
        ],
      },
      {
        id: "static-pro",
        name: "Pro Package - Custom Profile & Digital Catalog",
        priceLabel: "Rp2.200.000 – Rp3.500.000",
        priceMin: 2200000,
        estimatedDays: 21,
        summaryEn:
          "Bespoke art direction with a self-managed content and product showcase.",
        summaryId:
          "Arahan visual kustom dengan CMS mandiri untuk katalog produk atau layanan.",
        benefitsEn: [
          "Custom UI/UX art direction and refined motion",
          "Admin CMS with complete content CRUD",
          "Digital product or service catalog",
          "Testimonials and WhatsApp enquiry mode; no automated payment gateway",
        ],
        benefitsId: [
          "Art direction UI/UX kustom dan animasi halus",
          "Admin CMS dengan CRUD konten lengkap",
          "Katalog produk atau layanan digital",
          "Testimoni dan alur tanya WhatsApp (tanpa payment gateway otomatis)",
        ],
        deliverables: [
          "Admin CMS",
          "Digital Catalog",
          "Custom Motion",
          "Supabase / PG",
        ],
      },
    ],
  },
  {
    id: "fullstack",
    labelEn: "Fullstack Web Apps",
    labelId: "Aplikasi Web Fullstack",
    headlineEn:
      "Scalable systems engineered with Go, Redis, PostgreSQL, and React.",
    headlineId:
      "Sistem terukur dengan fondasi Go, Redis, PostgreSQL, dan React.",
    descEn:
      "Built for operations that need authentication, dashboards, inventory/booking workflows, payment gateways, automated reports, or custom REST APIs.",
    descId:
      "Dirancang untuk kebutuhan operasional dengan autentikasi, dashboard, alur inventaris/booking, payment gateway, laporan otomatis, hingga REST API khusus.",
    tiers: [
      {
        id: "fs-starter",
        name: "Starter Web App - Core CRUD System",
        priceLabel: "Rp1.800.000 – Rp3.500.000",
        priceMin: 1800000,
        estimatedDays: 21,
        summaryEn:
          "A practical operational application with authentication, structured data and reporting.",
        summaryId:
          "Aplikasi operasional praktis dengan autentikasi, data terstruktur, dan pelaporan.",
        benefitsEn: [
          "Secure login and registration; up to 2 roles",
          "2–4 core CRUD modules",
          "Live search and multi-criteria filtering",
          "Excel (.xlsx) and PDF report export; WhatsApp transaction confirmation",
        ],
        benefitsId: [
          "Login & registrasi aman; hingga 2 role",
          "2–4 modul CRUD utama",
          "Pencarian langsung dan filter multi-kriteria",
          "Ekspor laporan Excel (.xlsx) & PDF; konfirmasi transaksi WhatsApp",
        ],
        deliverables: [
          "Auth (2 Roles)",
          "2–4 CRUD Modules",
          "XLSX / PDF Export",
          "Node / Go + PG",
        ],
      },
      {
        id: "fs-business",
        name: "Business Web App - E-Commerce / POS / Booking",
        priceLabel: "Rp4.000.000 – Rp8.000.000",
        priceMin: 4000000,
        estimatedDays: 35,
        featured: true,
        summaryEn:
          "Connected business workflows with role-based access and selected third-party integrations.",
        summaryId:
          "Alur bisnis terhubung dengan akses multi-role dan integrasi pihak ketiga terpilih.",
        benefitsEn: [
          "Granular multi-role access control",
          "Relational CRUD, stock deduction and inventory logs",
          "Revenue and gross profit calculations",
          "Select 1–2 integrations: Midtrans/Xendit, RajaOngkir or WhatsApp Gateway",
        ],
        benefitsId: [
          "Kontrol akses multi-role granular",
          "CRUD relasional, pemotongan stok, dan log inventaris",
          "Kalkulasi pendapatan dan laba kotor",
          "Pilih 1–2 integrasi: Midtrans/Xendit, RajaOngkir, atau WhatsApp Gateway",
        ],
        deliverables: [
          "Multi-Role RBAC",
          "Inventory Logs",
          "Profit Metrics",
          "1–2 API Integrations",
        ],
      },
      {
        id: "fs-enterprise",
        name: "Enterprise / Custom System",
        priceLabel: "Rp8.500.000 – Rp15.000.000++",
        priceMin: 8500000,
        estimatedDays: 60,
        summaryEn:
          "End-to-end business workflows designed around complex operations and measurable outcomes.",
        summaryId:
          "Alur bisnis end-to-end untuk mini-ERP, SaaS, marketplace, atau workflow AI/RAG.",
        benefitsEn: [
          "Multi-branch, mini-ERP, marketplace or AI/RAG workflows",
          "8+ complex CRUD modules",
          "Executive analytics dashboards and interactive charts",
          "Multi-API orchestration, background cronjobs and technical documentation",
        ],
        benefitsId: [
          "Multi-cabang, mini-ERP, marketplace, atau workflow AI/RAG",
          "8+ modul CRUD kompleks",
          "Dashboard analitik eksekutif dan grafik interaktif",
          "Orkestrasi multi-API, cronjob, dan dokumentasi teknis",
        ],
        deliverables: [
          "8+ CRUD Modules",
          "AI / RAG Ready",
          "Cronjobs & Redis",
          "Tech Docs",
        ],
      },
    ],
  },
  {
    id: "student",
    labelEn: "Student & Academic",
    labelId: "Mahasiswa & Akademik",
    headlineEn:
      "Practical technical execution and artifacts for academic projects.",
    headlineId:
      "Dukungan implementasi teknis dan artefak sistem untuk proyek akademik.",
    descEn:
      "Tailored tiers for students building frontend coursework, fullstack applications, or system documentation-with walkthroughs for grading readiness.",
    descId:
      "Paket untuk mahasiswa yang mengerjakan tugas frontend, aplikasi fullstack, atau dokumentasi sistem-lengkap panduan demo.",
    tiers: [
      {
        id: "stu-fe",
        name: "Static Website (Frontend Only)",
        priceLabel: "Rp50.000 – Rp200.000",
        priceMin: 50000,
        estimatedDays: 3,
        summaryEn:
          "A clean frontend implementation aligned with university rubric criteria.",
        summaryId: "Implementasi frontend rapi sesuai rubrik perkuliahan.",
        benefitsEn: [
          "HTML/CSS/JS or React + Tailwind",
          "Responsive layout and clean source structure",
          "Project walkthrough for grading readiness",
        ],
        benefitsId: [
          "HTML/CSS/JS atau React + Tailwind",
          "Tata letak responsif dan struktur kode rapi",
          "Walkthrough proyek untuk kesiapan penilaian",
        ],
        deliverables: ["Frontend Code", "Responsive UI", "Walkthrough"],
      },
      {
        id: "stu-fs",
        name: "Fullstack Web Application",
        priceLabel: "Rp250.000 – Rp1.000.000",
        priceMin: 250000,
        estimatedDays: 7,
        featured: true,
        summaryEn:
          "A complete academic application with a local demo setup for assessment.",
        summaryId:
          "Aplikasi akademik lengkap dengan panduan setup lokal untuk demo penilaian.",
        benefitsEn: [
          "Frontend, backend and relational database",
          "Authentication and CRUD operations",
          "React/Node.js/Go/PHP + PostgreSQL/MySQL",
          "Local setup guide for live grading demos",
        ],
        benefitsId: [
          "Frontend, backend, dan database relasional",
          "Autentikasi dan operasi CRUD",
          "React/Node.js/Go/PHP + PostgreSQL/MySQL",
          "Panduan setup lokal untuk demo sidang/penilaian",
        ],
        deliverables: [
          "Auth & CRUD",
          "SQL Database",
          "Local Setup Guide",
          "Demo Ready",
        ],
      },
      {
        id: "stu-task",
        name: "Academic Deliverables & System Artifacts",
        priceLabel: "Rp100.000 – Rp500.000",
        priceMin: 100000,
        estimatedDays: 4,
        summaryEn:
          "Structured technical and visual artifacts for academic submissions.",
        summaryId:
          "Artefak teknis dan visual terstruktur untuk kebutuhan akademik.",
        benefitsEn: [
          "Executive pitch decks and infographics",
          "Academic papers (Makalah)",
          "UML, ERD and system architecture diagrams",
          "SRS/SDLC documentation and Figma UI/UX mockups",
        ],
        benefitsId: [
          "Pitch deck dan infografis",
          "Makalah akademik",
          "Diagram UML, ERD, dan arsitektur sistem",
          "Dokumentasi SRS/SDLC dan mockup Figma UI/UX",
        ],
        deliverables: [
          "Pitch Deck",
          "UML / ERD",
          "SRS / SDLC",
          "Figma Mockups",
        ],
      },
    ],
  },
];

export const ADDONS = [
  { id: "domain", label: "Custom domain .com / .id setup", price: 200000 },
  {
    id: "payment",
    label: "Automated payment gateway - Midtrans / Xendit",
    price: 750000,
  },
  { id: "shipping", label: "Shipping rate API - RajaOngkir", price: 450000 },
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

export const WORKFLOW_STEPS = [
  {
    step: "01",
    titleEn: "Discovery & Brief",
    titleId: "Diskusi & Brief",
    duration: "Day 1–2",
    descEn:
      "We align on business goals, target users, required pages/modules, and realistic budget range via WhatsApp or quick call.",
    descId:
      "Menyelaraskan tujuan bisnis, target pengguna, fitur utama, dan estimasi anggaran melalui WhatsApp atau panggilan singkat.",
  },
  {
    step: "02",
    titleEn: "Architecture & Wireframe",
    titleId: "Arsitektur & Wireframe",
    duration: "Day 3–5",
    descEn:
      "Structure sitemap, Figma visual direction, database schema (for apps), and fixed milestone plan before heavy coding.",
    descId:
      "Menyusun sitemap, arah visual Figma, skema database (untuk aplikasi), dan rencana milestone sebelum mulai coding penuh.",
  },
  {
    step: "03",
    titleEn: "Sprint Development",
    titleId: "Pengembangan Sprint",
    duration: "Day 6–20",
    descEn:
      "Iterative build in clean Git commits with live preview URLs so you test progress early and often.",
    descId:
      "Pengerjaan bertahap dengan commit Git rapi dan preview link agar progres mudah dipantau.",
  },
  {
    step: "04",
    titleEn: "QA, SEO & Launch",
    titleId: "QA, SEO & Rilis",
    duration: "Final 2–3 Days",
    descEn:
      "Responsive testing, speed optimization, SEO tags, domain connection, source handoff, and optional add-ons.",
    descId:
      "Uji responsif, optimasi kecepatan, tag SEO, koneksi domain, serah terima kode, dan add-on opsional.",
  },
];

export const SERVICE_MODULES_DND = [
  {
    id: "ui-system",
    label: "Figma Design System & Wireframes",
    days: 3,
    cost: 400000,
    tag: "Design",
  },
  {
    id: "frontend-motion",
    label: "Responsive React UI + GSAP/Lenis Motion",
    days: 5,
    cost: 750000,
    tag: "Frontend",
  },
  {
    id: "seo-schema",
    label: "On-Page SEO, Sitemap & JSON-LD Schema",
    days: 2,
    cost: 300000,
    tag: "Growth",
  },
  {
    id: "backend-api",
    label: "Go (Gin) REST API + PostgreSQL Schema",
    days: 7,
    cost: 1400000,
    tag: "Backend",
  },
  {
    id: "auth-payments",
    label: "Auth + Midtrans / Xendit & RajaOngkir",
    days: 5,
    cost: 1100000,
    tag: "Integration",
  },
  {
    id: "qa-deploy",
    label: "QA Testing, Docker & Production Launch",
    days: 2,
    cost: 350000,
    tag: "DevOps",
  },
];
