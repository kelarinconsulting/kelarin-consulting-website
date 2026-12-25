import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import {
  Sun,
  Moon,
  Menu,
  X,
  Globe,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  labelEn: string;
  labelId: string;
}

interface DropdownNavItem extends NavItem {
  descEn: string;
  descId: string;
}

const PRIMARY_LINKS: NavItem[] = [
  { to: "/", labelEn: "Home", labelId: "Beranda" },
  { to: "/about", labelEn: "About", labelId: "Tentang" },
  { to: "/services", labelEn: "Services", labelId: "Layanan" },
  { to: "/projects", labelEn: "Projects", labelId: "Portofolio" },
  { to: "/blog", labelEn: "Blogs", labelId: "Blog" },
];

const MORE_LINKS: DropdownNavItem[] = [
  {
    to: "/testimonials",
    labelEn: "Testimonials",
    labelId: "Testimoni",
    descEn: "What clients say about working with us",
    descId: "Cerita klien yang sudah kolaborasi",
  },
  {
    to: "/faq",
    labelEn: "FAQ",
    labelId: "FAQ",
    descEn: "Process, timelines, pricing & revisions",
    descId: "Alur kerja, estimasi waktu & revisi",
  },
];

const ALL_MOBILE_LINKS: NavItem[] = [
  { to: "/", labelEn: "Home", labelId: "Beranda" },
  { to: "/about", labelEn: "About", labelId: "Tentang" },
  { to: "/services", labelEn: "Services", labelId: "Layanan" },
  { to: "/projects", labelEn: "Projects", labelId: "Portofolio" },
  { to: "/testimonials", labelEn: "Testimonials", labelId: "Testimoni" },
  { to: "/blog", labelEn: "Blogs", labelId: "Blog" },
  { to: "/contact", labelEn: "Contact", labelId: "Kontak" },
  { to: "/faq", labelEn: "FAQ", labelId: "FAQ" },
];

const isPathActive = (pathname: string, to: string) =>
  to === "/" ? pathname === "/" : pathname.startsWith(to);

export const KelarinLogoMark: React.FC<{ className?: string }> = ({
  className = "h-7 w-7",
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#14181F" />
    <rect
      x="4"
      y="4"
      width="56"
      height="56"
      rx="11"
      stroke="#4ED5F0"
      strokeOpacity="0.3"
      strokeWidth="2.5"
    />
    <path
      d="M21 17V47"
      stroke="#F1F3F5"
      strokeWidth="6"
      strokeLinecap="square"
    />
    <path
      d="M43 17L26 32L43 47"
      stroke="#4ED5F0"
      strokeWidth="6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <rect x="37" y="15" width="8" height="8" fill="#EF8263" />
  </svg>
);

export const FloatingNavbar: React.FC = () => {
  const { lang, toggleLang, heroDark, toggleHeroSurface, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;

    setScrolled(latest > 28);

    if (latest < 80 || mobileOpen || moreOpen) {
      setHidden(false);
      return;
    }

    if (Math.abs(diff) < 6) return;

    if (diff > 0 && latest > 110) {
      setHidden(true);
      setHoveredPath(null);
    } else if (diff < 0) {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
    setHoveredPath(null);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isMoreActive = MORE_LINKS.some((item) =>
    isPathActive(location.pathname, item.to),
  );
  const onDarkSurface = heroDark || location.pathname !== "/";

  return (
    <>
      {/* Subtle focus scrim when mobile deck is open */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-[#090B0F]/65 backdrop-blur-[3px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-5 sm:px-6">
        <motion.div
          initial={false}
          animate={hidden ? "hidden" : "visible"}
          variants={{
            visible: {
              y: 0,
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.42,
                ease: [0.22, 1, 0.36, 1],
              },
            },
            hidden: {
              y: "-140%",
              opacity: 0,
              scale: 0.96,
              transition: {
                duration: 0.3,
                ease: [0.4, 0, 1, 1],
              },
            },
          }}
          className={cn(
            "mx-auto transition-[max-width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "max-w-[1060px]" : "max-w-[1160px]",
            hidden ? "pointer-events-none" : "pointer-events-auto",
          )}
        >
          <nav
            aria-label="Primary navigation"
            data-scrolled={scrolled ? "true" : "false"}
            data-surface={onDarkSurface ? "dark" : "light"}
            className={cn(
              "floating-nav-glass relative flex items-center justify-between gap-2 rounded-full transition-[padding,box-shadow] duration-300",
              scrolled ? "px-2.5 py-1.5 sm:px-3.5" : "px-3 py-2 sm:px-4",
            )}
          >
            {/* Top specular rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            >
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </div>

            {/* Left: Brand Identity */}
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="relative z-10 flex min-w-0 shrink-0 items-center gap-2 pl-1 pr-2 text-[#F1F3F5] transition-opacity hover:opacity-90 sm:gap-2.5"
            >
              <KelarinLogoMark
                className={cn(
                  "shrink-0 rounded-lg shadow-sm",
                  scrolled ? "h-6 w-6" : "h-7 w-7",
                )}
              />
              <span className="truncate whitespace-nowrap text-[13px] tracking-tight sm:text-sm">
                <span className="font-bold text-white">Kelarin</span>{" "}
                <span className="font-normal text-[#CFCFCF]/75">
                  Consulting
                </span>
              </span>
            </Link>

            {/* Center: Desktop Nav Links + Gliding Hover Pill */}
            <div
              onMouseLeave={() => setHoveredPath(null)}
              className="relative z-10 hidden items-center gap-0.5 lg:flex"
            >
              {PRIMARY_LINKS.map((item) => {
                const isActive = isPathActive(location.pathname, item.to);
                const isHovered = hoveredPath === item.to;

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onMouseEnter={() => setHoveredPath(item.to)}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                      isActive
                        ? "text-white"
                        : "text-[#CFCFCF]/75 hover:text-white",
                    )}
                  >
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-white/[0.06]"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                      />
                    )}
                    <span className="relative z-10">
                      {lang === "en" ? item.labelEn : item.labelId}
                    </span>
                  </NavLink>
                );
              })}

              {/* More Dropdown Trigger */}
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((prev) => !prev)}
                  onMouseEnter={() => setHoveredPath("__more__")}
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                  className={cn(
                    "relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                    isMoreActive || moreOpen
                      ? "text-white"
                      : "text-[#CFCFCF]/75 hover:text-white",
                  )}
                >
                  {hoveredPath === "__more__" && !isMoreActive && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-white/[0.06]"
                    />
                  )}
                  {isMoreActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                    />
                  )}
                  <span className="relative z-10">{t("More", "Lainnya")}</span>
                  <ChevronDown
                    className={cn(
                      "relative z-10 h-3.5 w-3.5 transition-transform duration-300",
                      moreOpen && "rotate-180 text-[#4ED5F0]",
                    )}
                  />
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      role="menu"
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="floating-nav-glass absolute left-1/2 top-[calc(100%+14px)] w-[300px] -translate-x-1/2 rounded-2xl p-2"
                    >
                      <div className="flex flex-col gap-0.5">
                        {MORE_LINKS.map((item) => {
                          const isActive = isPathActive(
                            location.pathname,
                            item.to,
                          );
                          return (
                            <NavLink
                              key={item.to}
                              to={item.to}
                              role="menuitem"
                              onClick={() => setMoreOpen(false)}
                              className={cn(
                                "group/item flex items-start justify-between rounded-xl px-3 py-2.5 transition-colors",
                                isActive
                                  ? "bg-white/[0.1] text-white"
                                  : "text-[#CFCFCF] hover:bg-white/[0.06] hover:text-white",
                              )}
                            >
                              <div>
                                <div className="flex items-center gap-2 text-[13px] font-semibold">
                                  <span>
                                    {lang === "en"
                                      ? item.labelEn
                                      : item.labelId}
                                  </span>
                                  {isActive && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ED5F0]" />
                                  )}
                                </div>
                                <p className="mt-0.5 text-[11.5px] leading-snug text-[#CFCFCF]/55">
                                  {lang === "en" ? item.descEn : item.descId}
                                </p>
                              </div>
                              <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CFCFCF]/40 transition-transform duration-200 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#4ED5F0]" />
                            </NavLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right: Utility toggles + Tactile CTA */}
            <div className="relative z-10 flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Toggle language"
                title={
                  lang === "en"
                    ? "Switch to Bahasa Indonesia"
                    : "Switch to English"
                }
                className="hidden h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 text-[11px] font-semibold uppercase tracking-wide text-[#CFCFCF] transition hover:border-[#4ED5F0]/50 hover:text-[#4ED5F0] sm:inline-flex"
              >
                <Globe className="h-3.5 w-3.5" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={lang}
                    initial={{ y: -6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 6, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    className="inline-block w-4 text-center"
                  >
                    {lang}
                  </motion.span>
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={toggleHeroSurface}
                aria-label="Toggle hero surface contrast"
                title={
                  heroDark
                    ? "Switch hero to #CFCFCF light"
                    : "Preview dark #14181F hero"
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#CFCFCF] transition hover:border-[#4ED5F0]/50 hover:text-[#4ED5F0]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={heroDark ? "sun" : "moon"}
                    initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex"
                  >
                    {heroDark ? (
                      <Sun className="h-3.5 w-3.5" />
                    ) : (
                      <Moon className="h-3.5 w-3.5" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <Link
                to="/contact"
                className="group/cta hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F1F3F5] py-1.5 pl-4 pr-2 text-xs font-bold text-[#14181F] shadow-sm transition-all duration-300 hover:bg-[#4ED5F0] hover:shadow-[0_0_24px_-4px_rgba(78,213,240,0.65)] sm:inline-flex"
              >
                <span>{t("Start a project", "Mulai proyek")}</span>
                <span className="relative flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#14181F]/10">
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/cta:-translate-y-4 group-hover/cta:translate-x-4" />
                  <ArrowUpRight className="absolute h-3 w-3 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
                </span>
              </Link>

              {/* Mobile Hamburger with active cyan pulse when open */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className={cn(
                  "relative inline-flex h-8 w-8 items-center justify-center rounded-full border transition lg:hidden",
                  mobileOpen
                    ? "border-[#4ED5F0]/60 bg-[#4ED5F0]/15 text-[#4ED5F0]"
                    : "border-white/10 bg-white/[0.04] text-[#F1F3F5] hover:border-white/25",
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? "close" : "menu"}
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    {mobileOpen ? (
                      <X className="h-4 w-4" />
                    ) : (
                      <Menu className="h-4 w-4" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>

          {/* Mobile / Tablet Editorial Command Sheet */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="floating-nav-glass relative mt-2.5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-[28px] border border-white/12 p-4 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)] lg:hidden"
              >
                {/* Stepped pixel seam accent */}
                <div
                  aria-hidden="true"
                  className="mb-3 flex items-center justify-between gap-3 border-b border-white/10 pb-2.5"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                    {t("Navigation Index", "Indeks Navigasi")}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-[#4ED5F0]" />
                    <span className="h-1.5 w-1.5 bg-[#EF8263]" />
                    <span className="h-1.5 w-4 bg-white/15" />
                  </div>
                </div>

                {/* Editorial single-column index with hairline dividers */}
                <div className="divide-y divide-white/[0.08]">
                  {ALL_MOBILE_LINKS.map((item, idx) => {
                    const isActive = isPathActive(location.pathname, item.to);
                    const accent = idx % 2 === 0 ? "#4ED5F0" : "#EF8263";

                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: idx * 0.03,
                          duration: 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <NavLink
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="group relative flex items-center justify-between gap-3 py-3 transition-colors"
                        >
                          <div className="flex min-w-0 items-baseline gap-3.5">
                            <span
                              className={cn(
                                "font-mono text-[11px] tabular-nums transition-colors",
                                isActive
                                  ? "text-[#4ED5F0]"
                                  : "text-[#7D8798] group-hover:text-[#CFCFCF]",
                              )}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "truncate text-[17px] font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-1",
                                isActive
                                  ? "text-white"
                                  : "text-[#CFCFCF] group-hover:text-white",
                              )}
                            >
                              {lang === "en" ? item.labelEn : item.labelId}
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <ArrowUpRight
                              className={cn(
                                "h-4 w-4 transition-all duration-200",
                                isActive
                                  ? "translate-x-0.5 -translate-y-0.5 text-[#4ED5F0]"
                                  : "text-[#7D8798]/50 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#CFCFCF]",
                              )}
                            />
                          </div>
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom utility & primary CTA dock */}
                <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={toggleLang}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#CFCFCF] transition hover:border-[#4ED5F0]/50 hover:text-[#4ED5F0]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {lang === "en" ? "English" : "Indonesia"}
                    </button>

                    <button
                      type="button"
                      onClick={toggleHeroSurface}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-[#CFCFCF] transition hover:border-[#4ED5F0]/50 hover:text-[#4ED5F0]"
                    >
                      {heroDark ? (
                        <>
                          <Sun className="h-3.5 w-3.5" />
                          {t("Light Hero", "Hero Terang")}
                        </>
                      ) : (
                        <>
                          <Moon className="h-3.5 w-3.5" />
                          {t("Dark Hero", "Hero Gelap")}
                        </>
                      )}
                    </button>
                  </div>

                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="group/mcta flex w-full items-center justify-center gap-2 rounded-full bg-[#F1F3F5] px-4 py-2.5 text-xs font-bold text-[#14181F] transition hover:bg-[#4ED5F0]"
                  >
                    <span>{t("Start a project", "Mulai proyek")}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/mcta:-translate-y-0.5 group-hover/mcta:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </>
  );
};
