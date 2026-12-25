import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  ExternalLink,
  GitBranch,
  Layers,
  Lock,
  Maximize2,
  MessageCircle,
  Monitor,
  MousePointerClick,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { PixelTransition } from "@/components/effects/PixelTransition";
import { VantaBackdrop } from "@/components/effects/VantaBackdrop";
import { ProjectCaseStudyModal } from "@/components/interactive/ProjectCaseStudyModal";
import { COMPANY } from "@/data/company";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import {
  SERVICE_CATEGORIES,
  formatIDR,
  type ServiceCategory,
} from "@/data/services";
import { BLOG_POSTS } from "@/data/blog";
import { CLIENT_LOGOS, WRITTEN_TESTIMONIALS } from "@/data/testimonials";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const VALUE_ICONS = [Compass, Code2, Layers, ShieldCheck];

const resolveAssetPath = (path?: string): string | undefined => {
  if (!path) return undefined;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("/")) {
    return path;
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

const getCategoryPriceRange = (category: ServiceCategory): string => {
  const minPrice = Math.min(...category.tiers.map((tier) => tier.priceMin));
  let maxNumeric = minPrice;
  let maxDisplay = formatIDR(minPrice);

  for (const tier of category.tiers) {
    const tokens = tier.priceLabel.match(/Rp[\d.]+\+*/g);
    if (!tokens) continue;
    for (const token of tokens) {
      const numeric = Number(token.replace(/[^\d]/g, ""));
      if (numeric > maxNumeric) {
        maxNumeric = numeric;
        maxDisplay = token;
      }
    }
  }

  return `${formatIDR(minPrice)} – ${maxDisplay}`;
};

const getCategoryDaysRange = (category: ServiceCategory): string => {
  const days = category.tiers.map((tier) => tier.estimatedDays);
  const min = Math.min(...days);
  const max = Math.max(...days);
  return min === max ? `${min}` : `${min}–${max}`;
};

const RatingStars: React.FC<{ rating: number }> = ({ rating }) => {
  const clamped = Math.max(0, Math.min(5, rating));
  const fillPct = (clamped / 5) * 100;

  return (
    <div className="inline-flex items-center gap-2.5">
      <div
        className="relative inline-flex"
        aria-label={`${clamped.toFixed(1)} out of 5 stars`}
      >
        <div className="flex items-center gap-1 text-[#EF8263]/25">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4" />
          ))}
        </div>
        <div
          style={{ width: `${fillPct}%` }}
          className="absolute inset-y-0 left-0 flex items-center gap-1 overflow-hidden text-[#EF8263]"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 shrink-0 fill-current" />
          ))}
        </div>
      </div>
      <span className="font-mono text-xs text-[#9BA4B5] tabular-nums">
        {clamped.toFixed(1)}/5
      </span>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { lang, t, heroDark } = useLanguage();
  const prefersReduced = useReducedMotion();

  // Interactive Services Index (defaults to Fullstack / index 1)
  const [activeServiceIdx, setActiveServiceIdx] = useState(
    SERVICE_CATEGORIES.length > 1 ? 1 : 0,
  );

  // Proof Shipped — Live Demo & Screenshot Showcase
  const [projectFilter, setProjectFilter] = useState<
    "all" | "live" | "systems"
  >("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    PROJECTS[0]?.id ?? "",
  );
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">(
    "desktop",
  );
  const [iframeInteractive, setIframeInteractive] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null,
  );

  // Testimonials Showcase
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);

  const visibleProjects = useMemo(() => {
    if (projectFilter === "live")
      return PROJECTS.filter((p) => Boolean(p.demoUrl));
    if (projectFilter === "systems") return PROJECTS.filter((p) => !p.demoUrl);
    return PROJECTS;
  }, [projectFilter]);

  const currentProject = useMemo(() => {
    return (
      visibleProjects.find((p) => p.id === selectedProjectId) ??
      visibleProjects[0] ??
      PROJECTS[0] ??
      null
    );
  }, [visibleProjects, selectedProjectId]);

  const featuredPosts = useMemo(
    () => BLOG_POSTS.filter((post) => post.featured).slice(0, 3),
    [],
  );

  useEffect(() => {
    setIframeInteractive(false);
    setIframeLoaded(false);
  }, [currentProject?.id, iframeKey]);

  useEffect(() => {
    if (
      visibleProjects.length > 0 &&
      !visibleProjects.some((p) => p.id === selectedProjectId)
    ) {
      setSelectedProjectId(visibleProjects[0].id);
    }
  }, [visibleProjects, selectedProjectId]);

  useEffect(() => {
    if (
      testimonialPaused ||
      prefersReduced ||
      WRITTEN_TESTIMONIALS.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveTestimonialIdx(
        (prev) => (prev + 1) % WRITTEN_TESTIMONIALS.length,
      );
    }, 7500);
    return () => window.clearInterval(timer);
  }, [testimonialPaused, prefersReduced]);

  const activeService =
    SERVICE_CATEGORIES[activeServiceIdx] ?? SERVICE_CATEGORIES[0];
  const activeTestimonial =
    WRITTEN_TESTIMONIALS[activeTestimonialIdx] ?? WRITTEN_TESTIMONIALS[0];

  const currentImageSrc = resolveAssetPath(currentProject?.image);
  const showScreenshot = Boolean(
    currentProject &&
    currentImageSrc &&
    !failedImages[currentProject.id] &&
    !currentProject.demoUrl,
  );

  const heroTitle = t(COMPANY.taglineEn, COMPANY.taglineId);
  const heroSplitIndex = heroTitle
    .toLowerCase()
    .indexOf(lang === "id" ? "tanpa" : "without");
  const heroLine1 =
    heroSplitIndex > 0 ? heroTitle.slice(0, heroSplitIndex).trim() : heroTitle;
  const heroLine2 =
    heroSplitIndex > 0 ? heroTitle.slice(heroSplitIndex).trim() : "";

  const heroWaMsg =
    lang === "id"
      ? "Halo Kelarin Consulting, saya ingin konsultasi via WhatsApp mengenai proyek digital."
      : "Hi Kelarin Consulting, I'd like to consult via WhatsApp about a digital project.";

  const ctaWaMsg =
    lang === "id"
      ? "Halo Kelarin Consulting, saya siap diskusi proyek baru."
      : "Hi Kelarin Consulting, I'm ready to discuss a new project.";

  return (
    <div className={heroDark ? "mode-dark-hero" : "mode-light-hero"}>
      {/* HERO SECTION */}
      <section
        className={cn(
          "hero-canvas relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 transition-colors duration-300 sm:min-h-[92vh] sm:pt-32 lg:pt-36",
          heroDark
            ? "bg-[#14181F] bg-grid-subtle text-[#F1F3F5]"
            : "bg-[#CFCFCF] bg-grid-light text-[#14181F]",
        )}
      >
        <div className="container relative z-10 mx-auto max-w-6xl flex-1 px-4 pt-8 sm:px-6 sm:pt-16">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="max-w-3xl"
          >
            <h1 className="text-[34px] font-bold leading-[1.06] tracking-tight min-[400px]:text-4xl sm:text-6xl lg:text-[68px]">
              <span className="block">{heroLine1}</span>
              {heroLine2 && (
                <span
                  className={cn(
                    "block",
                    heroDark ? "text-[#4ED5F0]" : "text-[#14181F]/58",
                  )}
                >
                  {heroLine2}
                </span>
              )}
            </h1>

            <p
              className={cn(
                "hero-sub mt-5 max-w-xl text-[15px] leading-relaxed sm:mt-6 sm:text-lg",
                heroDark ? "text-[#A8B1C0]" : "text-[#2D323A]",
              )}
            >
              {t(
                "Kelarin Consulting is a technology partner for businesses, organizations, and academic institutions, helping to design, develop, and launch functional websites and web applications.",
                "Kelarin Consulting adalah mitra teknologi bagi bisnis, organisasi, dan institusi akademik untuk merancang, mengembangkan, dan meluncurkan website maupun aplikasi web fungsional.",
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-5">
              <Button
                variant={heroDark ? "cyan" : "dark"}
                size="lg"
                shape="pill"
                asChild
              >
                <Link to="/contact">
                  {t("Start a Project", "Mulai Proyek")}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>

              <a
                href={buildWhatsAppUrl(heroWaMsg)}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "group inline-flex items-center gap-2 text-sm font-semibold transition-colors",
                  heroDark
                    ? "text-[#F1F3F5] hover:text-[#4ED5F0]"
                    : "text-[#14181F] hover:text-[#1F2937]/75",
                )}
              >
                <span>
                  {t("Consultation via WhatsApp", "Konsultasi via WhatsApp")}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="relative z-0 -mt-8 sm:-mt-28 lg:-mt-40">
          <PixelTransition inverted={heroDark} />
        </div>
      </section>

      {/* BELOW THE FOLD — ALL SECTIONS ON #14181F */}
      <div className="bg-[#14181F] text-[#F1F3F5]">
        {/* KPI LEDGER STRIP */}
        <section className="border-b border-white/10 py-8 sm:py-12">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4 md:gap-x-0 md:divide-x md:divide-white/10">
              {COMPANY.stats.map((s, idx) => (
                <div
                  key={s.labelEn}
                  className={cn(
                    "flex flex-col justify-between md:pr-4",
                    idx > 0 && "md:pl-8",
                  )}
                >
                  <div className="text-2xl font-bold tracking-tight text-[#F1F3F5] tabular-nums min-[400px]:text-3xl sm:text-4xl">
                    <NumberFlow
                      value={s.value}
                      suffix={s.suffix}
                      format={
                        s.decimals
                          ? {
                              minimumFractionDigits: s.decimals,
                              maximumFractionDigits: s.decimals,
                            }
                          : undefined
                      }
                    />
                  </div>
                  <p className="mt-1.5 text-[10.5px] font-medium uppercase tracking-wider text-[#8E98A8] sm:text-[11px]">
                    {t(s.labelEn, s.labelId)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE ARE + COMPANY.VALUES LEDGER */}
        <section className="py-14 sm:py-20 lg:py-28">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                  {t(
                    "Engineering discipline meets clean editorial design.",
                    "Disiplin engineering bertemu desain editorial bersih.",
                  )}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#9BA4B5] sm:mt-5 sm:text-base">
                  {t(COMPANY.visionEn, COMPANY.visionId)}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8">
                  <Button variant="outline" size="sm" shape="pill" asChild>
                    <Link to="/about">
                      {t("Read Our Story", "Baca Kisah Kami")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <Link
                    to="/blog/penyebab-website-kehilangan-kepercayaan"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF8263] transition-colors hover:text-[#F3967C]"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="underline-offset-4 group-hover:underline">
                      {t(
                        "Why Websites Lose Trust",
                        "Penyebab Website Kehilangan Kepercayaan",
                      )}
                    </span>
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
                {COMPANY.values.map((val, idx) => {
                  const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
                  const accent = idx % 2 === 0 ? "#4ED5F0" : "#EF8263";
                  return (
                    <div
                      key={val.code}
                      className="group relative flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-6 sm:py-8"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: accent }}
                        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                      />

                      <div className="flex items-center gap-3 sm:w-20 sm:shrink-0 sm:flex-col sm:items-start sm:gap-2">
                        <span className="font-mono text-xs text-[#7D8798] tabular-nums transition-colors group-hover:text-[#F1F3F5]">
                          {val.code}
                        </span>
                        <Icon
                          className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: accent }}
                        />
                      </div>

                      <div className="min-w-0 flex-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:group-hover:translate-x-1">
                        <h3 className="text-lg font-bold tracking-tight text-[#F1F3F5] sm:text-xl">
                          {t(val.titleEn, val.titleId)}
                        </h3>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#9BA4B5] sm:mt-2">
                          {t(val.descEn, val.descId)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CORE SERVICES — ACCORDION ON MOBILE (zero scroll back-and-forth), SPLIT ON DESKTOP */}
        {activeService && (
          <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                    {t(
                      "Built for every stage of growth.",
                      "Solusi untuk setiap tahap kebutuhan.",
                    )}
                  </h2>
                </div>
                <Button variant="outline" size="sm" shape="pill" asChild>
                  <Link to="/services">
                    {t("See All Pricing & FAQ", "Lihat Semua Harga & FAQ")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>

              <div className="mt-8 grid items-start gap-8 sm:mt-12 sm:gap-10 lg:grid-cols-12 lg:gap-14">
                {/* Category Rows — inline accordion expansion on < lg */}
                <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-6">
                  {SERVICE_CATEGORIES.map((category, idx) => {
                    const isActive = idx === activeServiceIdx;
                    const isCoral = category.id === "fullstack";
                    const range = getCategoryPriceRange(category);
                    const days = getCategoryDaysRange(category);

                    return (
                      <div key={category.id} className="relative">
                        <button
                          type="button"
                          aria-expanded={isActive}
                          aria-pressed={isActive}
                          onClick={() => setActiveServiceIdx(idx)}
                          onMouseEnter={() => {
                            if (
                              window.matchMedia("(min-width: 1024px)").matches
                            ) {
                              setActiveServiceIdx(idx);
                            }
                          }}
                          className="group relative flex w-full items-center justify-between gap-3 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] sm:gap-4 lg:py-8"
                        >
                          {isActive && (
                            <motion.span
                              layoutId="service-active-rail"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className={cn(
                                "absolute inset-y-4 -left-4 hidden w-[2px] rounded-full lg:block",
                                isCoral ? "bg-[#EF8263]" : "bg-[#4ED5F0]",
                              )}
                            />
                          )}

                          <div className="flex min-w-0 items-baseline gap-3 sm:gap-5">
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
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0">
                              <h3
                                className={cn(
                                  "text-lg font-bold tracking-tight transition-colors sm:text-2xl",
                                  isActive
                                    ? "text-[#F1F3F5]"
                                    : "text-[#9BA4B5] group-hover:text-[#F1F3F5]",
                                )}
                              >
                                {t(category.labelEn, category.labelId)}
                              </h3>
                              <p className="mt-1 font-mono text-[11px] text-[#7D8798] tabular-nums sm:mt-1.5 sm:text-xs">
                                {range} • {days} {t("days", "hari")}
                              </p>
                            </div>
                          </div>

                          {/* Chevron on mobile, ArrowUpRight on desktop */}
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 shrink-0 transition-transform duration-300 lg:hidden",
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
                              "hidden h-5 w-5 shrink-0 transition-all duration-300 lg:block",
                              isActive
                                ? cn(
                                    "translate-x-0.5 -translate-y-0.5",
                                    isCoral
                                      ? "text-[#EF8263]"
                                      : "text-[#4ED5F0]",
                                  )
                                : "text-[#7D8798]/45 group-hover:text-[#CFCFCF]",
                            )}
                          />
                        </button>

                        {/* Mobile/Tablet Inline Expandable Detail (directly under tapped item) */}
                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: EASE_OUT }}
                              className="overflow-hidden lg:hidden"
                            >
                              <div className="border-t border-white/[0.06] pb-6 pt-4">
                                <p className="text-sm font-semibold leading-snug text-[#F1F3F5]">
                                  {t(category.headlineEn, category.headlineId)}
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#9BA4B5]">
                                  {t(category.descEn, category.descId)}
                                </p>

                                <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                                  {category.tiers.map((tier) => (
                                    <div key={tier.id} className="py-3">
                                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="text-[13px] font-bold text-[#F1F3F5]">
                                            {tier.name.split(" — ")[0]}
                                          </span>
                                          {tier.featured && (
                                            <Badge
                                              variant={
                                                isCoral ? "coral" : "cyan"
                                              }
                                              size="sm"
                                            >
                                              {t("Popular", "Populer")}
                                            </Badge>
                                          )}
                                        </div>
                                        <span
                                          className={cn(
                                            "font-mono text-[11px] font-semibold tabular-nums",
                                            isCoral
                                              ? "text-[#EF8263]"
                                              : "text-[#4ED5F0]",
                                          )}
                                        >
                                          {tier.priceLabel}
                                        </span>
                                      </div>
                                      <p className="mt-1 text-xs leading-relaxed text-[#8E98A8]">
                                        {t(tier.summaryEn, tier.summaryId)} • ~
                                        {tier.estimatedDays} {t("days", "hari")}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-3">
                                  <Button
                                    variant={isCoral ? "coral" : "cyan"}
                                    size="sm"
                                    shape="pill"
                                    asChild
                                  >
                                    <Link to="/services">
                                      {t(
                                        "Compare Full Scope",
                                        "Bandingkan Paket",
                                      )}
                                      <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                  </Button>
                                  <Link
                                    to="/contact"
                                    className="text-xs font-semibold text-[#9BA4B5] underline-offset-4 transition hover:text-[#F1F3F5] hover:underline"
                                  >
                                    {t("Discuss add-ons", "Tanya add-on")}
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Right Sheet (hidden on mobile because accordion handles it inline) */}
                <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeService.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className="border-l border-white/12 pl-8"
                    >
                      <h3 className="text-2xl font-bold leading-snug tracking-tight text-[#F1F3F5]">
                        {t(activeService.headlineEn, activeService.headlineId)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5]">
                        {t(activeService.descEn, activeService.descId)}
                      </p>

                      <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                        {activeService.tiers.map((tier) => (
                          <div key={tier.id} className="py-4">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-[#F1F3F5]">
                                  {tier.name.split(" — ")[0]}
                                </span>
                                {tier.featured && (
                                  <Badge
                                    variant={
                                      activeService.id === "fullstack"
                                        ? "coral"
                                        : "cyan"
                                    }
                                    size="sm"
                                  >
                                    {t("Popular", "Populer")}
                                  </Badge>
                                )}
                              </div>
                              <span
                                className={cn(
                                  "font-mono text-xs font-semibold tabular-nums",
                                  activeService.id === "fullstack"
                                    ? "text-[#EF8263]"
                                    : "text-[#4ED5F0]",
                                )}
                              >
                                {tier.priceLabel}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#8E98A8]">
                              {t(tier.summaryEn, tier.summaryId)} • ~
                              {tier.estimatedDays} {t("days", "hari")}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Button
                          variant={
                            activeService.id === "fullstack" ? "coral" : "cyan"
                          }
                          size="sm"
                          shape="pill"
                          asChild
                        >
                          <Link to="/services">
                            {t("Compare Full Scope", "Bandingkan Paket")}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                        <Link
                          to="/contact"
                          className="text-xs font-semibold text-[#9BA4B5] underline-offset-4 transition hover:text-[#F1F3F5] hover:underline"
                        >
                          {t(
                            "Discuss add-ons & timeline",
                            "Tanya add-on & jadwal",
                          )}
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PROOF SHIPPED — SWIPEABLE CHIP RAIL ABOVE PREVIEW ON MOBILE */}
        {currentProject && (
          <section className="border-t border-white/10 py-14 sm:py-20 lg:py-28">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                    {t(
                      "Proof shipped, not just promises.",
                      "Bukti nyata, bukan sekadar janji.",
                    )}
                  </h2>
                </div>

                {/* Inline Filter Tabs */}
                <div className="flex flex-wrap items-center gap-4 border-b border-white/10 sm:gap-5">
                  {(
                    [
                      {
                        id: "all",
                        label: `${t("All", "Semua")} (${PROJECTS.length})`,
                      },
                      {
                        id: "live",
                        label: `${t("Live Demo", "Demo Live")} (${PROJECTS.filter((p) => Boolean(p.demoUrl)).length})`,
                      },
                      {
                        id: "systems",
                        label: `${t("Systems", "Sistem")} (${PROJECTS.filter((p) => !p.demoUrl).length})`,
                      },
                    ] as const
                  ).map((tab) => {
                    const active = projectFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setProjectFilter(tab.id)}
                        className={cn(
                          "relative whitespace-nowrap pb-2.5 text-xs font-semibold transition-colors",
                          active
                            ? "text-[#F1F3F5]"
                            : "text-[#8E98A8] hover:text-[#CFCFCF]",
                        )}
                      >
                        {tab.label}
                        {active && (
                          <motion.span
                            layoutId="proof-filter-underline"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute inset-x-0 -bottom-px h-[2px] bg-[#4ED5F0]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Horizontal Project Selector — right above preview so zero scroll jump */}
              <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {visibleProjects.map((project, idx) => {
                  const active = project.id === currentProject.id;
                  const isLive = Boolean(project.demoUrl);
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      aria-pressed={active}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                        active
                          ? project.accent === "cyan"
                            ? "border-[#4ED5F0]/70 bg-[#4ED5F0]/15 text-[#F1F3F5]"
                            : "border-[#EF8263]/70 bg-[#EF8263]/15 text-[#F1F3F5]"
                          : "border-white/10 bg-white/[0.03] text-[#9BA4B5] hover:text-[#F1F3F5]",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          active
                            ? project.accent === "cyan"
                              ? "text-[#4ED5F0]"
                              : "text-[#EF8263]"
                            : "text-[#7D8798]",
                        )}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{project.title}</span>
                      {isLive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ED5F0]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid items-start gap-8 sm:mt-6 lg:mt-10 lg:grid-cols-12 lg:gap-10">
                {/* Main Stage: Real Live Iframe OR Real Screenshot */}
                <div className="min-w-0 lg:col-span-8">
                  <div className="overflow-hidden rounded-2xl bg-[#0D1117] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/12">
                    {/* Browser / System Chrome Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#161C26] px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#EF8263]/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#CFCFCF]/30" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#4ED5F0]/80" />
                        </div>
                        <span className="truncate font-mono text-[10.5px] text-[#8E98A8] sm:text-[11px]">
                          {currentProject.demoUrl
                            ? currentProject.demoUrl.replace(/^https?:\/\//, "")
                            : (currentProject.previewLabel ??
                              `repo/${currentProject.slug}`)}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                        {currentProject.demoUrl && (
                          <>
                            <div className="mr-1 hidden rounded-lg border border-white/10 bg-white/[0.04] p-0.5 sm:inline-flex">
                              <button
                                type="button"
                                aria-label={t(
                                  "Desktop preview",
                                  "Tampilan desktop",
                                )}
                                onClick={() => setPreviewViewport("desktop")}
                                className={cn(
                                  "rounded-md p-1 transition",
                                  previewViewport === "desktop"
                                    ? "bg-[#4ED5F0] text-[#14181F]"
                                    : "text-[#8E98A8] hover:text-white",
                                )}
                              >
                                <Monitor className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={t(
                                  "Mobile preview",
                                  "Tampilan mobile",
                                )}
                                onClick={() => setPreviewViewport("mobile")}
                                className={cn(
                                  "rounded-md p-1 transition",
                                  previewViewport === "mobile"
                                    ? "bg-[#4ED5F0] text-[#14181F]"
                                    : "text-[#8E98A8] hover:text-white",
                                )}
                              >
                                <Smartphone className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              aria-label={t("Reload demo", "Muat ulang demo")}
                              onClick={() => setIframeKey((k) => k + 1)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9BA4B5] transition hover:bg-white/10 hover:text-white"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                            </button>

                            <a
                              href={currentProject.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={t(
                                "Open live site",
                                "Buka situs live",
                              )}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9BA4B5] transition hover:bg-white/10 hover:text-[#4ED5F0]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </>
                        )}

                        <button
                          type="button"
                          aria-label={t("Expand preview", "Perbesar preview")}
                          onClick={() => setLightboxOpen(true)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9BA4B5] transition hover:bg-white/10 hover:text-white"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Preview Surface */}
                    <div className="relative h-[260px] w-full overflow-hidden bg-[#0F131A] sm:h-[380px] lg:h-[440px]">
                      {currentProject.demoUrl ? (
                        <div className="flex h-full w-full items-center justify-center bg-[#0C1016]">
                          <div
                            className={cn(
                              "relative h-full overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                              previewViewport === "mobile"
                                ? "w-full max-w-[390px] border-x border-white/15 bg-white shadow-2xl"
                                : "w-full bg-white",
                            )}
                          >
                            {!iframeLoaded && (
                              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#14181F] text-xs text-[#9BA4B5]">
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#4ED5F0]/30 border-t-[#4ED5F0]" />
                                <span className="font-mono text-[11px]">
                                  {t(
                                    "Loading live demo...",
                                    "Memuat demo live...",
                                  )}
                                </span>
                              </div>
                            )}

                            <iframe
                              key={`${currentProject.id}-${iframeKey}`}
                              src={currentProject.demoUrl}
                              title={`${currentProject.title} live preview`}
                              loading="lazy"
                              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                              referrerPolicy="no-referrer-when-downgrade"
                              onLoad={() => setIframeLoaded(true)}
                              data-lenis-prevent={
                                iframeInteractive ? true : undefined
                              }
                              className={cn(
                                "h-full w-full border-0 transition-opacity duration-300",
                                iframeLoaded ? "opacity-100" : "opacity-0",
                                iframeInteractive
                                  ? "pointer-events-auto"
                                  : "pointer-events-none",
                              )}
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => setIframeInteractive((v) => !v)}
                            className={cn(
                              "absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md transition sm:bottom-3.5 sm:right-3.5 sm:px-3.5",
                              iframeInteractive
                                ? "border-[#4ED5F0]/60 bg-[#14181F]/90 text-[#4ED5F0]"
                                : "border-white/15 bg-[#14181F]/80 text-[#F1F3F5] hover:border-[#4ED5F0]/50 hover:text-[#4ED5F0]",
                            )}
                          >
                            {iframeInteractive ? (
                              <>
                                <Lock className="h-3 w-3" />
                                {t("Lock Scroll", "Kunci Scroll")}
                              </>
                            ) : (
                              <>
                                <MousePointerClick className="h-3 w-3" />
                                {t("Interact Live", "Coba Langsung")}
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentProject.id}
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, scale: 1.01 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReduced ? undefined : { opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE_OUT }}
                            className="relative h-full w-full"
                          >
                            {showScreenshot && currentImageSrc ? (
                              <>
                                <img
                                  src={currentImageSrc}
                                  alt={currentProject.title}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [currentProject.id]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover object-top"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1117]/90 via-transparent to-[#0D1117]/40" />
                              </>
                            ) : (
                              <div
                                className="flex h-full w-full flex-col justify-between p-5 sm:p-8"
                                style={{
                                  backgroundColor:
                                    currentProject.previewTheme.bg,
                                }}
                              >
                                <div className="flex items-center justify-between">
                                  <span
                                    className="h-2.5 w-20 rounded-full"
                                    style={{
                                      backgroundColor:
                                        currentProject.previewTheme.bar,
                                    }}
                                  />
                                  <span className="font-mono text-[10px] tracking-widest text-[#9BA4B5]">
                                    {currentProject.statusBadge ??
                                      currentProject.status}
                                  </span>
                                </div>

                                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                                  <div
                                    className="col-span-2 flex h-28 items-end rounded-xl p-3 sm:h-48 sm:p-4"
                                    style={{
                                      backgroundColor:
                                        currentProject.previewTheme.blockA,
                                    }}
                                  >
                                    <span className="truncate font-mono text-sm font-bold text-[#F1F3F5]/85 sm:text-2xl">
                                      {currentProject.codeTag ??
                                        currentProject.title}
                                    </span>
                                  </div>
                                  <div
                                    className="h-28 rounded-xl opacity-85 sm:h-48"
                                    style={{
                                      backgroundColor:
                                        currentProject.previewTheme.blockB,
                                    }}
                                  />
                                </div>

                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                  {currentProject.tech.map((tech) => (
                                    <span
                                      key={tech}
                                      className="rounded-full bg-black/30 px-2 py-0.5 font-mono text-[10px] text-[#CFCFCF] sm:px-2.5 sm:py-1"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {showScreenshot && (
                              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-4 sm:gap-3 sm:p-5">
                                <div>
                                  {currentProject.codeTag && (
                                    <span className="font-mono text-xs font-semibold text-[#4ED5F0]">
                                      {currentProject.codeTag}
                                    </span>
                                  )}
                                  {currentProject.statusBadge && (
                                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-[#CFCFCF]/80">
                                      {currentProject.statusBadge}
                                    </p>
                                  )}
                                </div>
                                <div className="hidden flex-wrap gap-1.5 sm:flex">
                                  {currentProject.tech
                                    .slice(0, 4)
                                    .map((tech) => (
                                      <span
                                        key={tech}
                                        className="rounded-full border border-white/15 bg-[#14181F]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#F1F3F5] backdrop-blur-sm"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                </div>
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      )}
                    </div>
                  </div>

                  {/* Active Project Meta & Real Outcomes Strip */}
                  <div className="mt-5 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:mt-6 sm:flex-row sm:items-end sm:gap-6">
                    <div className="min-w-0 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                        <Badge
                          variant={
                            currentProject.accent === "cyan" ? "cyan" : "coral"
                          }
                        >
                          {currentProject.category}
                        </Badge>
                        {currentProject.demoUrl && (
                          <Badge variant="cyan" dot size="sm">
                            {t("Interactive Demo", "Demo Interaktif")}
                          </Badge>
                        )}
                        <span className="font-mono text-xs text-[#7D8798] tabular-nums">
                          {currentProject.year} • {currentProject.client}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold text-[#F1F3F5] sm:text-2xl">
                        {currentProject.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5]">
                        {t(currentProject.summaryEn, currentProject.summaryId)}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <Button
                        variant={
                          currentProject.accent === "cyan" ? "cyan" : "coral"
                        }
                        size="sm"
                        shape="pill"
                        onClick={() => setActiveCaseStudy(currentProject)}
                      >
                        {t("Case Study", "Studi Kasus")}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>

                      <Button variant="outline" size="sm" shape="pill" asChild>
                        <a
                          href={currentProject.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <GitBranch className="h-3.5 w-3.5" />
                          Repo
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                    {currentProject.outcomes.slice(0, 3).map((outcome) => (
                      <div key={outcome.label}>
                        <div
                          className={cn(
                            "text-xl font-bold tracking-tight tabular-nums sm:text-2xl",
                            currentProject.accent === "cyan"
                              ? "text-[#4ED5F0]"
                              : "text-[#EF8263]",
                          )}
                        >
                          <NumberFlow
                            value={outcome.value}
                            suffix={outcome.suffix}
                          />
                        </div>
                        <p className="mt-0.5 text-xs text-[#8E98A8]">
                          {outcome.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop Right: Editorial Project Playlist Rail */}
                <div className="hidden min-w-0 lg:col-span-4 lg:block">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#7D8798]">
                      {t("Project Index", "Daftar Proyek")} (
                      {String(visibleProjects.length).padStart(2, "0")})
                    </span>
                    <Link
                      to="/projects"
                      className="text-xs font-semibold text-[#4ED5F0] transition hover:underline"
                    >
                      {t("View all", "Lihat semua")}
                    </Link>
                  </div>

                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {visibleProjects.map((project, idx) => {
                      const active = project.id === currentProject.id;
                      const isLive = Boolean(project.demoUrl);

                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          aria-pressed={active}
                          className="group relative flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                        >
                          {active && (
                            <motion.span
                              layoutId="demo-rail-indicator"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className={cn(
                                "absolute inset-y-2.5 -left-3 w-[2px] rounded-full",
                                project.accent === "cyan"
                                  ? "bg-[#4ED5F0]"
                                  : "bg-[#EF8263]",
                              )}
                            />
                          )}

                          <div className="flex min-w-0 items-baseline gap-3">
                            <span
                              className={cn(
                                "shrink-0 font-mono text-[11px] tabular-nums transition-colors",
                                active
                                  ? project.accent === "cyan"
                                    ? "text-[#4ED5F0]"
                                    : "text-[#EF8263]"
                                  : "text-[#7D8798]",
                              )}
                            >
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0">
                              <p
                                className={cn(
                                  "truncate text-sm font-semibold transition-colors",
                                  active
                                    ? "text-[#F1F3F5]"
                                    : "text-[#9BA4B5] group-hover:text-[#F1F3F5]",
                                )}
                              >
                                {project.title}
                              </p>
                              <p className="mt-0.5 truncate text-xs text-[#7D8798]">
                                {project.category} • {project.year}
                              </p>
                            </div>
                          </div>

                          {isLive ? (
                            <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#4ED5F0]/30 bg-[#4ED5F0]/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#4ED5F0]">
                              <span className="h-1 w-1 bg-[#4ED5F0]" />
                              Live
                            </span>
                          ) : (
                            <ArrowUpRight
                              className={cn(
                                "mt-1 h-3.5 w-3.5 shrink-0 transition-colors",
                                active
                                  ? "text-[#EF8263]"
                                  : "text-[#7D8798]/40 group-hover:text-[#CFCFCF]",
                              )}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Subtle Shipped Logos / Archive Index */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8 sm:mt-16">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6D7787]">
                  {t("Builds & Partners", "Karya & Mitra")}
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6">
                  {CLIENT_LOGOS.map((logo) => (
                    <span
                      key={logo}
                      className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#7D8798] transition-colors hover:text-[#CFCFCF]"
                    >
                      {logo}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIALS — HORIZONTAL SCROLLABLE STRIP ON MOBILE */}
        {activeTestimonial && (
          <section
            onMouseEnter={() => setTestimonialPaused(true)}
            onMouseLeave={() => setTestimonialPaused(false)}
            className="border-t border-white/10 py-14 sm:py-20 lg:py-28"
          >
            <div className="container mx-auto max-w-5xl px-4 sm:px-6">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t(
                      "Trusted by builders & founders.",
                      "Dipercaya bisnis dan tim pengembang.",
                    )}
                  </h2>
                </div>
                <Button variant="outline" size="sm" shape="pill" asChild>
                  <Link to="/testimonials">
                    {t("More Reviews", "Semua Testimoni")}
                  </Link>
                </Button>
              </div>

              <div className="py-2">
                <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5 sm:gap-4">
                  <RatingStars rating={activeTestimonial.rating} />
                  <span className="inline-flex items-baseline gap-1.5 font-mono text-[11px] tracking-wide">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#7D8798]">
                      Result
                    </span>
                    <span className="font-semibold text-[#4ED5F0]">
                      {activeTestimonial.outcome}
                    </span>
                  </span>
                </div>

                <div className="min-h-[110px] sm:min-h-[140px] lg:min-h-[160px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.blockquote
                      key={activeTestimonial.id}
                      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="max-w-4xl text-lg font-medium leading-relaxed tracking-tight text-[#F1F3F5] sm:text-2xl lg:text-3xl lg:leading-[1.32]"
                    >
                      “{t(activeTestimonial.quoteEn, activeTestimonial.quoteId)}
                      ”
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm sm:mt-6 sm:gap-3">
                  <span className="font-bold text-[#F1F3F5]">
                    {activeTestimonial.name}
                  </span>
                  <span className="text-[#7D8798]">
                    {activeTestimonial.role} • {activeTestimonial.company}
                  </span>
                </div>
              </div>

              {/* Client Selector Strip — horizontal scroll on mobile, 6-col grid on desktop */}
              <div className="mt-8 flex snap-x gap-4 overflow-x-auto border-t border-white/10 pt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 lg:grid lg:grid-cols-6 lg:overflow-visible">
                {WRITTEN_TESTIMONIALS.map((item, idx) => {
                  const active = idx === activeTestimonialIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTestimonialIdx(idx)}
                      aria-pressed={active}
                      className="relative min-w-[140px] shrink-0 snap-start pb-1 pt-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] lg:min-w-0"
                    >
                      {active && (
                        <motion.span
                          layoutId="testimonial-selector-line"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-x-0 top-0 h-[2px] bg-[#EF8263] lg:-top-5"
                        />
                      )}
                      <p
                        className={cn(
                          "truncate text-xs font-bold transition-colors",
                          active
                            ? "text-[#F1F3F5]"
                            : "text-[#8E98A8] hover:text-[#CFCFCF]",
                        )}
                      >
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#7D8798]">
                        {item.projectTag}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* SELECTED INSIGHTS */}
        {featuredPosts.length > 0 && (
          <section className="border-t border-white/10 py-14 sm:py-20">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t(
                      "Practical writing on web trust, SEO & engineering.",
                      "Tulisan praktis seputar kepercayaan web, SEO, dan engineering.",
                    )}
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED5F0] transition hover:underline"
                >
                  {t("All Articles", "Semua Artikel")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {featuredPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col justify-between gap-2.5 py-4 transition-colors sm:flex-row sm:items-center sm:gap-6 sm:py-5"
                  >
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                      <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-wider text-[#EF8263] sm:w-28 sm:text-[11px]">
                        {post.category}
                      </span>
                      <h3 className="text-[15px] font-semibold text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0] sm:text-lg">
                        {post.title}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-4 text-xs text-[#7D8798] sm:justify-start">
                      <span className="font-mono tabular-nums">
                        {post.readTime}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4ED5F0]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FINAL VANTA.JS CTA BANNER */}
        <section className="border-t border-white/10">
          <VantaBackdrop className="py-16 sm:py-24 lg:py-28">
            <div className="container mx-auto max-w-4xl px-4 text-center sm:px-6">
              <h2 className="text-2xl font-bold tracking-tight text-[#F1F3F5] sm:text-4xl lg:text-5xl">
                {t(
                  "Let’s turn your next system into a live product.",
                  "Wujudkan sistem digital Anda menjadi produk nyata.",
                )}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-[#CFCFCF] sm:mt-5 sm:text-base">
                {t(
                  "Share your goals, references, or target timeline, get an honest scope proposal without pressure.",
                  "Ceritakan kebutuhan, referensi desain, atau target rilis Anda—dapatkan saran ruang lingkup yang jujur.",
                )}
              </p>
              <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Button variant="cyan" size="lg" shape="pill" asChild>
                  <Link to="/contact">
                    {t("Start a Project Brief", "Isi Brief Proyek")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="default" size="lg" shape="pill" asChild>
                  <a
                    href={buildWhatsAppUrl(ctaWaMsg)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {COMPANY.whatsappDisplay}
                  </a>
                </Button>
              </div>
            </div>
          </VantaBackdrop>
        </section>
      </div>

      {/* Theater Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent size="lg" className="w-[calc(100%-1.5rem)] p-4 sm:p-6">
          {currentProject && (
            <>
              <div className="pr-8 sm:pr-10">
                <DialogTitle className="text-base sm:text-lg">
                  {currentProject.title}
                </DialogTitle>
                <DialogDescription className="mt-1 text-xs sm:text-sm">
                  {currentProject.category} • {currentProject.year} •{" "}
                  {currentProject.client}
                </DialogDescription>
              </div>

              {currentProject.demoUrl ? (
                <div className="mt-4 overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
                  <iframe
                    src={currentProject.demoUrl}
                    title={`${currentProject.title} fullscreen demo`}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    className="h-[55vh] w-full border-0 sm:h-[68vh]"
                  />
                </div>
              ) : showScreenshot && currentImageSrc ? (
                <div className="mt-4 overflow-hidden rounded-xl bg-[#0D1117] ring-1 ring-white/10">
                  <img
                    src={currentImageSrc}
                    alt={currentProject.title}
                    className="max-h-[55vh] w-full object-contain sm:max-h-[68vh]"
                  />
                </div>
              ) : (
                <div
                  className="mt-4 rounded-xl p-5 ring-1 ring-white/10 sm:p-8"
                  style={{ backgroundColor: currentProject.previewTheme.bg }}
                >
                  <p className="font-mono text-base font-bold text-[#F1F3F5] sm:text-lg">
                    {currentProject.codeTag ?? currentProject.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CFCFCF]">
                    {currentProject.solutionEn}
                  </p>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
                {currentProject.demoUrl && (
                  <Button variant="outline" size="sm" shape="pill" asChild>
                    <a
                      href={currentProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t("Open in New Tab", "Buka di Tab Baru")}
                    </a>
                  </Button>
                )}
                <Button
                  variant="cyan"
                  size="sm"
                  shape="pill"
                  onClick={() => {
                    setLightboxOpen(false);
                    setActiveCaseStudy(currentProject);
                  }}
                >
                  {t("Open Before/After Case Study", "Lihat Studi Kasus")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ProjectCaseStudyModal
        project={activeCaseStudy}
        open={Boolean(activeCaseStudy)}
        onOpenChange={(open) => !open && setActiveCaseStudy(null)}
      />
    </div>
  );
};
