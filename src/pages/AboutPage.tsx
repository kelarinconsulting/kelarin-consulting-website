import React, { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Cloud,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Database,
  Globe,
  Instagram,
  Layers,
  MapPin,
  MessageSquare,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";

import { PixelTransition } from "@/components/effects/PixelTransition";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const VALUE_ICONS = [Compass, Code2, Layers, ShieldCheck];

type Accent = "cyan" | "coral";

interface TechGroupConfig {
  id: string;
  labelEn: string;
  labelId: string;
  accent: Accent;
  items: string[];
}

const TECH_GROUPS: TechGroupConfig[] = [
  {
    id: "backend",
    labelEn: "Backend & Languages",
    labelId: "Backend & Bahasa",
    accent: "cyan",
    items: [
      "Go (Gin Framework)",
      "PHP",
      "Laravel",
      "Python",
      "Node.js & Express",
      "TypeScript",
      "JavaScript (ES6+)",
      "C / C++",
      "RESTful API & OpenAPI",
    ],
  },
  {
    id: "frontend",
    labelEn: "Frontend & UI/UX",
    labelId: "Frontend & UI/UX",
    accent: "coral",
    items: [
      "React.js & Vite",
      "Next.js",
      "Tailwind CSS",
      "GSAP & Lenis",
      "Framer Motion & Lottie",
      "Vanta.js",
      "Figma Design Systems",
    ],
  },
  {
    id: "data-ops",
    labelEn: "Data, Cloud & DevOps",
    labelId: "Data, Cloud & DevOps",
    accent: "cyan",
    items: [
      "PostgreSQL / Supabase",
      "MySQL / MariaDB",
      "pgx v5",
      "Redis (Cache & Pub/Sub)",
      "Docker",
      "Git & GitHub Actions",
      "Linux & Nginx",
      "Hoppscotch / Postman",
      "Vercel & Netlify",
    ],
  },
  {
    id: "integrations",
    labelEn: "APIs, Payments & AI",
    labelId: "Integrasi, Pembayaran & AI",
    accent: "coral",
    items: [
      "Midtrans / Xendit",
      "RajaOngkir",
      "WhatsApp Gateway",
      "Google Calendar API",
      "AI Automation & MCP",
    ],
  },
];

const TECH_ICON_SLUGS: Record<string, string> = {
  "Go (Gin Framework)": "go",
  PHP: "php",
  Laravel: "laravel",
  Python: "python",
  "Node.js & Express": "nodedotjs",
  TypeScript: "typescript",
  "JavaScript (ES6+)": "javascript",
  "C / C++": "cplusplus",
  "RESTful API & OpenAPI": "openapiinitiative",

  "PostgreSQL / Supabase": "supabase",
  "MySQL / MariaDB": "mysql",
  "pgx v5": "postgresql",
  "Redis (Cache & Pub/Sub)": "redis",

  "React.js & Vite": "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  "GSAP & Lenis": "greensock",
  "Framer Motion & Lottie": "framer",
  "Vanta.js": "threedotjs",
  "Figma Design Systems": "figma",

  Docker: "docker",
  "Git & GitHub Actions": "githubactions",
  "Linux & Nginx": "nginx",
  "Hoppscotch / Postman": "postman",
  "Vercel & Netlify": "vercel",
};

const TECH_FALLBACK_ICONS: Record<string, React.ElementType> = {
  "Go (Gin Framework)": Code2,
  PHP: Code2,
  Laravel: Layers,
  Python: Code2,
  "Node.js & Express": Server,
  TypeScript: Code2,
  "JavaScript (ES6+)": Code2,
  "C / C++": Cpu,
  "RESTful API & OpenAPI": Globe,

  "PostgreSQL / Supabase": Database,
  "MySQL / MariaDB": Database,
  "pgx v5": Database,
  "Redis (Cache & Pub/Sub)": Database,

  "React.js & Vite": Code2,
  "Next.js": Layers,
  "Tailwind CSS": Palette,
  "GSAP & Lenis": Workflow,
  "Framer Motion & Lottie": Workflow,
  "Vanta.js": Cpu,
  "Figma Design Systems": Palette,

  Docker: Layers,
  "Git & GitHub Actions": Workflow,
  "Linux & Nginx": Server,
  "Hoppscotch / Postman": Terminal,
  "Vercel & Netlify": Cloud,

  "Midtrans / Xendit": CreditCard,
  RajaOngkir: Globe,
  "WhatsApp Gateway": MessageSquare,
  "Google Calendar API": Workflow,
  "AI Automation & MCP": Bot,
};

const TICKER_ITEMS = [
  "BACKEND ENGINEERING",
  "EDITORIAL UI/UX",
  "GO, LARAVEL & PYTHON",
  "REACT & TYPESCRIPT",
  "DOCKERIZED SYSTEMS",
  "FIGMA DESIGN SYSTEMS",
  "API ARCHITECTURE",
];

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();

const TechVisual: React.FC<{
  name: string;
  accent: Accent;
}> = ({ name, accent }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const slug = TECH_ICON_SLUGS[name];
  const FallbackIcon = TECH_FALLBACK_ICONS[name] ?? Terminal;
  const showImage = Boolean(slug) && !imgFailed;

  return (
    <div
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11",
        "border border-white/[0.08] bg-white/[0.035]",
        "transition-all duration-300 group-hover:border-white/15",
        accent === "cyan"
          ? "group-hover:bg-[#4ED5F0]/10"
          : "group-hover:bg-[#EF8263]/10",
      )}
    >
      {showImage ? (
        <img
          src={`https://cdn.simpleicons.org/${slug}/F1F3F5`}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-5 w-5 object-contain opacity-80 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
        />
      ) : (
        <FallbackIcon
          className={cn(
            "h-5 w-5",
            accent === "cyan" ? "text-[#4ED5F0]" : "text-[#EF8263]",
          )}
        />
      )}
    </div>
  );
};

const SectionEyebrow: React.FC<{
  index: string;
  label: string;
  accent?: Accent;
}> = ({ label }) => (
  <p className="mb-3 flex items-center gap-2 text-xs font-medium text-[#8E98A8] sm:mb-4">
    <span>{label}</span>
  </p>
);

export const AboutPage: React.FC = () => {
  const { lang, t, heroDark } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [activeValueIdx, setActiveValueIdx] = useState(0);
  const [techFilter, setTechFilter] = useState<string>("all");

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 65%"],
  });
  const smoothTimelineScale = useSpring(timelineProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const missions = lang === "id" ? COMPANY.missionsId : COMPANY.missionsEn;

  const founder = useMemo(
    () => COMPANY.leadership.find((m) => m.isFounder) ?? COMPANY.leadership[0],
    [],
  );

  const partnerMembers = useMemo(
    () => COMPANY.leadership.filter((m) => m !== founder),
    [founder],
  );

  const groupedTech = useMemo(() => {
    const assigned = new Set<string>();

    const groups = TECH_GROUPS.map((group) => {
      const matched = group.items.filter((item) =>
        COMPANY.techStack.includes(item),
      );
      matched.forEach((item) => assigned.add(item));
      return { ...group, items: matched };
    }).filter((group) => group.items.length > 0);

    const unassigned = COMPANY.techStack.filter((item) => !assigned.has(item));
    if (unassigned.length > 0) {
      groups.push({
        id: "other",
        labelEn: "Additional Stack",
        labelId: "Teknologi Lainnya",
        accent: "cyan",
        items: unassigned,
      });
    }

    return groups;
  }, []);

  const visibleTechGroups = useMemo(
    () =>
      techFilter === "all"
        ? groupedTech
        : groupedTech.filter((g) => g.id === techFilter),
    [groupedTech, techFilter],
  );

  const activeValue = COMPANY.values[activeValueIdx] ?? COMPANY.values[0];
  const ActiveValueIcon = VALUE_ICONS[activeValueIdx % VALUE_ICONS.length];

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  return (
    <div className={heroDark ? "mode-dark-hero" : "mode-light-hero"}>
      {/* HERO SECTION */}
      <section
        className={cn(
          "hero-canvas relative flex min-h-[68vh] flex-col justify-between overflow-hidden pt-28 transition-colors duration-300 sm:min-h-[72vh] sm:pt-36 lg:pt-40",
          heroDark
            ? "bg-[#14181F] bg-grid-subtle text-[#F1F3F5]"
            : "bg-[#CFCFCF] bg-grid-light text-[#14181F]",
        )}
      >
        <div className="container relative z-10 mx-auto max-w-6xl flex-1 px-4 pb-10 sm:px-6 sm:pb-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <h1 className="text-[34px] font-bold leading-[1.05] tracking-tight min-[400px]:text-4xl sm:text-6xl lg:text-[62px]">
                {t(
                  "A lean engineering partner built on practical craft.",
                  "Mitra rekayasa ramping berbasis eksekusi nyata.",
                )}
              </h1>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
              className={cn(
                "border-t pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
                heroDark ? "border-white/12" : "border-[#14181F]/15",
              )}
            >
              <p
                className={cn(
                  "hero-sub text-sm leading-relaxed sm:text-base",
                  heroDark ? "text-[#A8B1C0]" : "text-[#2D323A]",
                )}
              >
                {t(
                  "Kelarin Consulting blends backend engineering rigor, crisp editorial UI/UX design, and direct engineer communication to deliver dependable web systems.",
                  "Kelarin Consulting memadukan ketelitian rekayasa backend, desain UI/UX editorial yang bersih, dan komunikasi langsung untuk menghadirkan sistem web yang andal.",
                )}
              </p>

              <div
                className={cn(
                  "mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 font-mono text-[11px] sm:mt-6 sm:gap-4",
                  heroDark ? "border-white/10" : "border-[#14181F]/12",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5",
                    heroDark ? "text-[#CFCFCF]" : "text-[#14181F]/80",
                  )}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#EF8263]" />
                  <span>{COMPANY.location}</span>
                </span>

                <a
                  href={COMPANY.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "group inline-flex min-w-0 items-center gap-1 transition hover:underline",
                    heroDark ? "text-[#4ED5F0]" : "text-[#14181F]",
                  )}
                >
                  <Instagram className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {COMPANY.socials.instagram.replace(/^https?:\/\//, "")}
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-0 -mt-6 sm:-mt-16 lg:-mt-24">
          <PixelTransition inverted={heroDark} />
        </div>
      </section>

      {/* BELOW THE FOLD */}
      <div className="bg-[#14181F] text-[#F1F3F5]">
        {/* Ticker */}
        <section
          aria-hidden="true"
          className="overflow-hidden border-b border-white/[0.08] py-3.5"
        >
          <motion.div
            animate={prefersReduced ? undefined : { x: ["0%", "-50%"] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 32, repeat: Infinity, ease: "linear" }
            }
            className="flex w-max items-center gap-8 whitespace-nowrap"
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 font-mono text-[10px] font-medium tracking-[0.22em] text-[#7D8798]"
              >
                <span>{item}</span>
                <span
                  className={cn(
                    "h-1.5 w-1.5 shrink-0",
                    idx % 2 === 0 ? "bg-[#4ED5F0]/70" : "bg-[#EF8263]/70",
                  )}
                />
              </span>
            ))}
          </motion.div>
        </section>

        {/* History Timeline */}
        <section className="py-14 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <motion.div
                {...reveal()}
                className="lg:sticky lg:top-28 lg:col-span-4"
              >
                <SectionEyebrow
                  index="01"
                  label={t("Company History", "Sejarah Perusahaan")}
                  accent="coral"
                />
                <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  {t(
                    "From backend fundamentals to full-cycle systems.",
                    "Dari fondasi backend hingga sistem end-to-end.",
                  )}
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-[#9BA4B5] sm:mt-4">
                  {COMPANY.locationNote}
                </p>
              </motion.div>

              <div
                ref={timelineRef}
                className="relative pl-6 sm:pl-10 lg:col-span-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-2 left-0 w-px bg-white/10"
                />
                <motion.div
                  aria-hidden="true"
                  style={{
                    scaleY: prefersReduced
                      ? timelineProgress
                      : smoothTimelineScale,
                  }}
                  className="absolute inset-y-2 left-0 w-px origin-top bg-[#4ED5F0]"
                />

                <div className="space-y-11 sm:space-y-16">
                  {COMPANY.history.map((item, idx) => {
                    const isCyan = idx % 2 === 0;
                    return (
                      <motion.article
                        key={item.year}
                        {...reveal(idx * 0.05)}
                        className="group relative border-b border-white/[0.06] pb-8 last:border-b-0 last:pb-0 sm:pb-10"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -left-[29px] top-2 h-2.5 w-2.5 ring-4 ring-[#14181F] transition-transform duration-300 group-hover:scale-125 sm:-left-[45px]",
                            isCyan ? "bg-[#4ED5F0]" : "bg-[#EF8263]",
                          )}
                        />

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span
                            className={cn(
                              "font-mono text-xs font-semibold tracking-wider tabular-nums",
                              isCyan ? "text-[#4ED5F0]" : "text-[#EF8263]",
                            )}
                          >
                            {item.year}
                          </span>
                          <span
                            aria-hidden="true"
                            className="font-mono text-2xl font-bold tracking-tight text-white/[0.06] transition-colors duration-300 group-hover:text-white/[0.12] sm:text-4xl"
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="mt-1 text-lg font-bold tracking-tight text-[#F1F3F5] sm:-mt-3 sm:text-2xl">
                          {t(item.titleEn, item.titleId)}
                        </h3>

                        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#9BA4B5] sm:mt-3 sm:text-base">
                          {t(item.descEn, item.descId)}
                        </p>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <motion.div {...reveal()} className="lg:col-span-6">
                <SectionEyebrow
                  index="02"
                  label={t("Vision", "Visi")}
                  accent="cyan"
                />
                <blockquote className="border-l-2 border-[#4ED5F0] pl-5 text-xl font-semibold leading-snug tracking-tight text-[#F1F3F5] sm:pl-8 sm:text-3xl">
                  {t(COMPANY.visionEn, COMPANY.visionId)}
                </blockquote>
              </motion.div>

              <motion.div {...reveal(0.08)} className="lg:col-span-6">
                <SectionEyebrow
                  index="03"
                  label={t("Mission", "Misi")}
                  accent="coral"
                />
                <ol className="divide-y divide-white/10 border-y border-white/10">
                  {missions.map((mission, idx) => (
                    <li
                      key={mission}
                      className="group flex items-start gap-3.5 py-4 text-sm leading-relaxed text-[#CFCFCF] transition-transform duration-200 hover:translate-x-1 sm:gap-4 sm:text-[15px]"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-[#4ED5F0] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values — inline accordion on < lg, sticky split on lg+ */}
        {activeValue && (
          <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
              <motion.div {...reveal()} className="max-w-2xl">
                <SectionEyebrow
                  index="04"
                  label={t("Core Values", "Nilai Perusahaan")}
                  accent="cyan"
                />
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  {t(
                    "Principles that keep every sprint predictable.",
                    "Prinsip kerja agar setiap sprint terarah.",
                  )}
                </h2>
              </motion.div>

              <div className="mt-8 grid items-start gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-14">
                <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
                  {COMPANY.values.map((v, idx) => {
                    const isActive = idx === activeValueIdx;
                    const isCoral = idx % 2 === 1;
                    const ItemIcon = VALUE_ICONS[idx % VALUE_ICONS.length];

                    return (
                      <div key={v.code} className="relative">
                        <button
                          type="button"
                          aria-expanded={isActive}
                          aria-pressed={isActive}
                          onClick={() => setActiveValueIdx(idx)}
                          onMouseEnter={() => {
                            if (
                              window.matchMedia("(min-width: 1024px)").matches
                            ) {
                              setActiveValueIdx(idx);
                            }
                          }}
                          className="group relative flex w-full items-center justify-between gap-3 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] sm:gap-4 lg:py-5"
                        >
                          {isActive && (
                            <motion.span
                              layoutId="about-value-active-rail"
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 34,
                                    }
                              }
                              className={cn(
                                "absolute inset-y-3 -left-4 hidden w-[2px] rounded-full lg:block",
                                isCoral ? "bg-[#EF8263]" : "bg-[#4ED5F0]",
                              )}
                            />
                          )}

                          <div className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                            <span
                              className={cn(
                                "shrink-0 font-mono text-xs tabular-nums transition-colors",
                                isActive
                                  ? isCoral
                                    ? "text-[#EF8263]"
                                    : "text-[#4ED5F0]"
                                  : "text-[#7D8798]",
                              )}
                            >
                              {v.code}
                            </span>
                            <span
                              className={cn(
                                "truncate text-base font-bold tracking-tight transition-colors sm:text-xl",
                                isActive
                                  ? "text-[#F1F3F5]"
                                  : "text-[#9BA4B5] group-hover:text-[#F1F3F5]",
                              )}
                            >
                              {t(v.titleEn, v.titleId)}
                            </span>
                          </div>

                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 transition-transform duration-300 lg:hidden",
                              isActive
                                ? cn(
                                    "rotate-180",
                                    isCoral
                                      ? "text-[#EF8263]"
                                      : "text-[#4ED5F0]",
                                  )
                                : "text-[#7D8798]",
                            )}
                          />
                          <ArrowUpRight
                            className={cn(
                              "hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block",
                              isActive
                                ? cn(
                                    "-translate-y-0.5 translate-x-0.5",
                                    isCoral
                                      ? "text-[#EF8263]"
                                      : "text-[#4ED5F0]",
                                  )
                                : "text-[#7D8798]/40 group-hover:text-[#CFCFCF]",
                            )}
                          />
                        </button>

                        {/* Mobile/Tablet inline explanation */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: EASE_OUT }}
                              className="overflow-hidden lg:hidden"
                            >
                              <div
                                className={cn(
                                  "mb-4 border-l-2 pl-4 pt-1",
                                  isCoral
                                    ? "border-[#EF8263]"
                                    : "border-[#4ED5F0]",
                                )}
                              >
                                <div className="mb-1.5 flex items-center gap-2">
                                  <ItemIcon
                                    className={cn(
                                      "h-4 w-4",
                                      isCoral
                                        ? "text-[#EF8263]"
                                        : "text-[#4ED5F0]",
                                    )}
                                  />
                                  <span className="font-mono text-[10px] text-[#7D8798] tabular-nums">
                                    PRINCIPLE {v.code}
                                  </span>
                                </div>
                                <p className="text-sm leading-relaxed text-[#A8B1C0]">
                                  {t(v.descEn, v.descId)}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop sticky detail */}
                <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeValue.code}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className={cn(
                        "relative overflow-hidden border-l-2 pl-6 sm:pl-10",
                        activeValueIdx % 2 === 1
                          ? "border-[#EF8263]"
                          : "border-[#4ED5F0]",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-4 right-0 font-mono text-7xl font-bold leading-none text-white/[0.04] sm:text-8xl"
                      >
                        {activeValue.code}
                      </span>

                      <div className="relative z-10">
                        <div className="flex items-center gap-3">
                          <ActiveValueIcon
                            className={cn(
                              "h-5 w-5",
                              activeValueIdx % 2 === 1
                                ? "text-[#EF8263]"
                                : "text-[#4ED5F0]",
                            )}
                          />
                          <span className="font-mono text-xs text-[#7D8798] tabular-nums">
                            PRINCIPLE {activeValue.code}
                          </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#F1F3F5] sm:text-3xl">
                          {t(activeValue.titleEn, activeValue.titleId)}
                        </h3>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A8B1C0] sm:text-lg">
                          {t(activeValue.descEn, activeValue.descId)}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Leadership & Network */}
        <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...reveal()}>
              <SectionEyebrow
                index="05"
                label={t("Leadership & Network", "Profil Manajemen & Jaringan")}
                accent="coral"
              />
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                {t(
                  "Led by engineers who still ship daily.",
                  "Dipimpin langsung oleh engineer aktif.",
                )}
              </h2>
            </motion.div>

            <div className="mt-8 grid items-start gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-16">
              {founder && (
                <motion.div
                  {...reveal(0.05)}
                  className="border-l-2 border-[#4ED5F0] pl-5 sm:pl-8 lg:col-span-7"
                >
                  <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1A2029] font-mono text-base font-bold tracking-tight text-[#F1F3F5] ring-1 ring-[#4ED5F0]/35 sm:h-14 sm:w-14 sm:text-lg">
                      {getInitials(founder.name)}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 -right-1 h-2.5 w-2.5 bg-[#4ED5F0] ring-2 ring-[#14181F]"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold tracking-tight text-[#F1F3F5] sm:text-2xl">
                        {founder.name}
                      </h3>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ED5F0] sm:text-xs">
                        {founder.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A8B1C0] sm:mt-6 sm:text-base">
                    {t(founder.bioEn, founder.bioId)}
                  </p>

                  <p className="mt-4 font-mono text-xs text-[#7D8798] sm:mt-5">
                    {founder.tags.join("  •  ")}
                  </p>

                  <div className="mt-6 sm:mt-7">
                    <a
                      href={COMPANY.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED5F0] transition hover:underline"
                    >
                      {t("View Founder Portfolio", "Lihat Portofolio Founder")}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </motion.div>
              )}

              <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
                {partnerMembers.map((member, idx) => (
                  <motion.div
                    key={member.name}
                    {...reveal(0.08 + idx * 0.05)}
                    className="py-5 sm:py-6"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-bold text-[#F1F3F5] sm:text-lg">
                        {member.name}
                      </h3>
                      <span className="font-mono text-[11px] text-[#7D8798] tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#EF8263]">
                      {member.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5] sm:mt-2.5">
                      {t(member.bioEn, member.bioId)}
                    </p>
                    <p className="mt-2.5 font-mono text-[11px] text-[#7D8798] sm:mt-3">
                      {member.tags.join("  •  ")}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Interactive Tech Stack Index */}
        <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            {/* Section Header */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
              <motion.div {...reveal()} className="max-w-2xl">
                <SectionEyebrow
                  index="06"
                  label={t("Core Stack", "Teknologi Utama")}
                  accent="cyan"
                />

                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  {t(
                    "Production Experience & Core Stack",
                    "Pengalaman & Teknologi Utama",
                  )}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
                  {t(
                    "Proven across commercial SME websites, civic reporting builds like LaporRuta, school ERP & borrowing systems (SIPRESI, SIPALA), code evaluation platforms, and AI media tooling.",
                    "Teruji di website UMKM komersial, platform pelaporan publik seperti LaporRuta, sistem ERP sekolah & peminjaman (SIPRESI, SIPALA), evaluasi kode, hingga otomasi media berbasis AI.",
                  )}
                </p>
              </motion.div>

              {/* Filters — horizontal scroll on mobile, clean wrap on sm+ */}
              <div className="flex flex-nowrap items-center gap-4 overflow-x-auto border-b border-white/10 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-5 sm:overflow-visible">
                <button
                  type="button"
                  onClick={() => setTechFilter("all")}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap pb-2.5 text-xs font-semibold transition-colors",
                    techFilter === "all"
                      ? "text-[#F1F3F5]"
                      : "text-[#8E98A8] hover:text-[#CFCFCF]",
                  )}
                >
                  {t("All", "Semua")}

                  {techFilter === "all" && (
                    <motion.span
                      layoutId="about-tech-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[#4ED5F0]"
                    />
                  )}
                </button>

                {groupedTech.map((g) => {
                  const active = techFilter === g.id;

                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setTechFilter(g.id)}
                      className={cn(
                        "relative shrink-0 whitespace-nowrap pb-2.5 text-xs font-semibold transition-colors",
                        active
                          ? "text-[#F1F3F5]"
                          : "text-[#8E98A8] hover:text-[#CFCFCF]",
                      )}
                    >
                      {t(g.labelEn, g.labelId)}

                      {active && (
                        <motion.span
                          layoutId="about-tech-underline"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className={cn(
                            "absolute inset-x-0 -bottom-px h-[2px]",
                            g.accent === "coral"
                              ? "bg-[#EF8263]"
                              : "bg-[#4ED5F0]",
                          )}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technology Groups */}
            <motion.div
              layout
              className={cn(
                "mt-8 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10",
                techFilter === "all"
                  ? "grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4"
                  : "flex flex-col gap-8 sm:gap-10",
              )}
            >
              {visibleTechGroups.map((group) => (
                <motion.div
                  key={group.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : {
                          layout: {
                            type: "spring",
                            stiffness: 350,
                            damping: 32,
                          },
                          opacity: { duration: 0.25 },
                          y: { duration: 0.3 },
                        }
                  }
                  className="min-w-0"
                >
                  <div className="mb-4 flex items-center justify-between sm:mb-5">
                    <h3
                      className={cn(
                        "text-sm font-semibold",
                        group.accent === "cyan"
                          ? "text-[#4ED5F0]"
                          : "text-[#EF8263]",
                      )}
                    >
                      {t(group.labelEn, group.labelId)}
                    </h3>

                    <span className="font-mono text-[10px] text-[#7D8798]">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <motion.div
                    layout
                    className={cn(
                      techFilter === "all"
                        ? "grid grid-cols-1 gap-2"
                        : "flex flex-wrap gap-2",
                    )}
                  >
                    {group.items.map((tech) => (
                      <motion.div
                        key={tech}
                        layout={!prefersReduced}
                        className={cn(
                          "group flex min-w-0 items-center gap-3 rounded-xl p-2.5 sm:p-3",
                          "border border-white/[0.07] bg-white/[0.02]",
                          "transition-all duration-300",
                          "hover:-translate-y-0.5 hover:bg-white/[0.055]",
                          "hover:border-white/[0.15]",
                          techFilter !== "all" &&
                            "w-full sm:w-[calc(50%-4px)] lg:w-[calc(33.333%-6px)]",
                        )}
                      >
                        <TechVisual name={tech} accent={group.accent} />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#DCE1E8] transition-colors group-hover:text-white">
                            {tech}
                          </p>

                          <p className="mt-0.5 text-[10px] text-[#7D8798]">
                            {t("Technology", "Teknologi")}
                          </p>
                        </div>

                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 shrink-0 opacity-0 transition-all",
                            "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100",
                            group.accent === "cyan"
                              ? "text-[#4ED5F0]"
                              : "text-[#EF8263]",
                          )}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};
