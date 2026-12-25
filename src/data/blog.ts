export interface BlogPost {
  slug: string;
  title: string;
  category: "Web Trust" | "SEO" | "UX & Design" | "Engineering";
  date: string;
  readTime: string;
  featured?: boolean;
  excerpt: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "penyebab-website-kehilangan-kepercayaan",
    title:
      "Penyebab Website Kehilangan Kepercayaan Pengunjung (Why Websites Lose Visitor Trust)",
    category: "Web Trust",
    date: "Dec 18, 2026",
    readTime: "6 min read",
    featured: true,
    excerpt:
      "A visitor decides whether to stay or bounce in the first few seconds. Here are the concrete visual, technical, and copy mistakes that silently kill credibility.",
    sections: [
      {
        heading: "1. Unclear Value Proposition Above the Fold",
        body: 'When someone lands on your homepage and still cannot explain what you sell, who it is for, and how to contact you within five seconds, they close the tab. Avoid vague slogans like "Innovative Digital Solutions" without concrete context.',
        bullets: [
          "State clearly who you help and what system/outcome you deliver.",
          "Show one primary action (Start a Project) and one low-friction channel (WhatsApp).",
        ],
      },
      {
        heading: "2. Slow Load Times & Broken Mobile Layouts",
        body: "Most Indonesian traffic arrives via Instagram, TikTok, or WhatsApp links on mid-range smartphones. Heavy unoptimized images, horizontal overflow, or jumpy buttons immediately signal amateur work.",
      },
      {
        heading: "3. Missing Social Proof, Contact Details & Security Signals",
        body: "Websites without real project documentation, SSL HTTPS certificates, updated phone/WhatsApp links, or transparent pricing tiers leave visitors hesitant to initiate payment or consultation.",
      },
      {
        heading: "4. Over-Decorated Templates That Feel Artificial",
        body: "Inconsistent typography, neon gradients on unreadable contrast, and repetitive boxed cards scream template copy-paste. Editorial spacing, strong typography (like Public Sans), and calm neutral surfaces earn far higher perceived trust.",
      },
    ],
  },
  {
    slug: "seo-on-page-website",
    title: "SEO On-Page Website: Fondasi Agar Bisnis Mudah Ditemukan di Google",
    category: "SEO",
    date: "Dec 14, 2026",
    readTime: "7 min read",
    featured: true,
    excerpt:
      "A practical breakdown of headings, metadata, sitemap.xml, robots.txt, and JSON-LD structured data so your React + Vite website actually ranks and gets indexed.",
    sections: [
      {
        heading: "Heading Hierarchy & Clear Intent",
        body: "Use exactly one descriptive <h1> per page matching the core search intent, followed by logical <h2> and <h3> sections. Never pick heading tags just for font size.",
      },
      {
        heading: "Metadata, Canonical URLs & Open Graph",
        body: "Every route should have a tailored <title> under 60 characters and a crisp meta description (140–160 characters) summarizing the offer. Open Graph tags ensure shared WhatsApp and LinkedIn links look clean.",
      },
      {
        heading: "Technical Readiness for React SPAs",
        body: "Submit sitemap.xml inside Google Search Console, verify robots.txt allows crawling, and include structured JSON-LD (ProfessionalService & FAQPage) to qualify for rich results.",
        bullets: [
          "Add SPA fallback rewrites on Vercel (vercel.json) or Netlify (netlify.toml).",
          "Compress images and define explicit aspect ratios to minimize CLS.",
          "Consider pre-rendering or SSR when publishing hundreds of content pages.",
        ],
      },
    ],
  },
  {
    slug: "user-experience-website",
    title: "Pengaruh User Experience (UX) terhadap Performa & Konversi Website",
    category: "UX & Design",
    date: "Dec 10, 2026",
    readTime: "6 min read",
    featured: true,
    excerpt:
      "Good UX is not decoration, it removes friction between curiosity and clicking WhatsApp or submitting a project brief. Practical metrics and design rules that matter.",
    sections: [
      {
        heading: "Navigation Cognitive Load",
        body: "A floating navbar works best when navigation items stay scannable, active states are unmistakable, and the primary CTA stands apart visually without shouting.",
      },
      {
        heading: "Interaction Feedback & Micro-Motion",
        body: "Subtle motion using Lenis, GSAP, or Motion gives spatial continuity, confirming taps, highlighting changes, and guiding reading flow. Always respect users who disable heavy effects and keep frame rates smooth.",
      },
      {
        heading: "Form Friction & Instant Confirmation",
        body: "Long interrogation forms cause abandonment. Pair short required inputs with clear toast feedback (Sonner) and offer an instant WhatsApp escape hatch so leads never hit a dead end.",
      },
    ],
  },
  {
    slug: "go-gin-postgresql-architecture",
    title: "Why We Pair Go (Gin) & PostgreSQL for Business Backends",
    category: "Engineering",
    date: "Nov 29, 2026",
    readTime: "5 min read",
    excerpt:
      "Fast compiled binaries, predictable memory usage inside Docker containers, and rock-solid relational integrity via pgx v5 and Supabase PostgreSQL.",
    sections: [
      {
        heading: "Predictable Cost & Performance",
        body: "Go binaries compile to tiny container images that run smoothly on modest VPS specs, keeping recurring hosting fees low for SMEs and startups.",
      },
      {
        heading: "Standardized Response Envelopes",
        body: "Consistent JSON response structures (code, message, result, metadata, errors) let frontend engineers move fast and test effortlessly inside Hoppscotch and OpenAPI specs.",
      },
    ],
  },
  {
    slug: "design-tokens-editorial-palettes",
    title:
      "Building Calm Editorial Palettes: #CFCFCF, #14181F, #4ED5F0 & #EF8263",
    category: "UX & Design",
    date: "Nov 22, 2026",
    readTime: "4 min read",
    excerpt:
      "How transitioning from a light matte hero (#CFCFCF) into a deep slate body (#14181F) creates unmistakable rhythm while keeping cyan and coral accents disciplined.",
    sections: [
      {
        heading: "The 80 / 15 / 5 Contrast Rule",
        body: "Let neutral surfaces carry the structure. Reserve #4ED5F0 (cyan) for technical clarity and active state markers, and #EF8263 (coral) for subtle highlights, warnings, or before-after comparisons.",
      },
      {
        heading: "Why Public Sans Works Across Interfaces",
        body: "Public Sans delivers balanced x-height, authoritative headline weights, and clean tabular numerals, making dashboards, pricing tiers, and editorial prose look cohesive.",
      },
    ],
  },
  {
    slug: "docker-sandboxing-online-judge",
    title: "Sandboxing Untrusted C/C++ Code in Docker for AlgoArena",
    category: "Engineering",
    date: "Nov 14, 2026",
    readTime: "8 min read",
    excerpt:
      "Lessons from isolating student code execution with network restrictions, strict CPU/memory quotas, and timeout kills.",
    sections: [
      {
        heading: "Never Execute User Code Directly on the Host",
        body: "Every submission spawns a short-lived container with read-only mounts, disabled networking, strict PID limits, and memory caps so infinite loops or fork bombs cannot stall the judge.",
      },
    ],
  },
  {
    slug: "whatsapp-funnel-optimization",
    title: "Turning Passive Website Visitors into Qualified WhatsApp Inquiries",
    category: "Web Trust",
    date: "Nov 03, 2026",
    readTime: "4 min read",
    excerpt:
      "Pre-filled package context, pricing transparency, and instant scope estimators double the quality of incoming chats for Indonesian service businesses.",
    sections: [
      {
        heading: "Context Beats Blank Chats",
        body: "Sending someone to a blank WhatsApp box forces them to write an essay. Passing their chosen package name, timeline, and budget range straight into the message parameter starts the conversation productively.",
      },
    ],
  },
  {
    slug: "core-web-vitals-react-vite",
    title: "Keeping Motion-Heavy React + Vite Sites Fast on Real Phones",
    category: "Engineering",
    date: "Oct 25, 2026",
    readTime: "5 min read",
    excerpt:
      "Code-splitting Three.js/Vanta chunks, respecting virtualized lists with react-virtuoso, and deferring non-critical animations.",
    sections: [
      {
        heading: "Split Heavy Visualization Dependencies",
        body: "Use Vite manualChunks to separate react, motion libraries, and Three.js/Vanta so initial page routes remain snappy even on slower 4G connections.",
      },
    ],
  },
];
